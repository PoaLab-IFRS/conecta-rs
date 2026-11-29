import type { FastifyPluginAsync } from "fastify";
import { z } from "zod";
import { auth } from "../lib/auth.js";
import { AppError } from "../lib/errors.js";
import { parseWithSchema } from "../lib/validate.js";
import { prisma } from "../lib/prisma.js";

const setupLockName = "conecta-rs-initial-admin";
const setupLockTimeoutSeconds = 10;

const initialAdminSchema = z
  .object({
    email: z.email("E-mail inválido"),
    name: z
      .string()
      .trim()
      .min(1, "Nome é obrigatório")
      .max(191, "Nome deve ter no máximo 191 caracteres"),
    password: z
      .string()
      .min(8, "A senha deve ter pelo menos 8 caracteres")
      .max(128, "A senha deve ter no máximo 128 caracteres"),
  })
  .strict();

export const setupRoutes: FastifyPluginAsync = async (app) => {
  app.get("/status", async () => ({
    setupRequired: (await prisma.user.count()) === 0,
  }));

  app.post("/admin", async (request, reply) => {
    const body = parseWithSchema(reply, initialAdminSchema, request.body);
    if (!body) {
      return;
    }

    const allowedOrigin = new URL(
      process.env.FRONTEND_URL ?? "http://localhost:5173",
    ).origin;
    if (request.headers.origin !== allowedOrigin) {
      return reply.status(403).send({
        error: "Origem não autorizada",
      });
    }

    try {
      const user = await prisma.$transaction(
        async (tx) => {
          const lockRows = await tx.$queryRaw<
            { acquired: number | bigint | null }[]
          >`SELECT GET_LOCK(${setupLockName}, ${setupLockTimeoutSeconds}) AS acquired`;

          if (Number(lockRows[0]?.acquired) !== 1) {
            throw new AppError(
              "A configuração inicial está ocupada. Tente novamente.",
              409,
            );
          }

          try {
            if ((await tx.user.count()) > 0) {
              throw new AppError(
                "A configuração inicial já foi concluída.",
                409,
              );
            }

            const result = await auth.api.createUser({
              body: {
                email: body.email,
                name: body.name,
                password: body.password,
                role: "admin",
                data: {
                  tipoUser: "ADMIN",
                },
              },
            });

            return result.user;
          } finally {
            const releaseRows = await tx.$queryRaw<
              { released: number | bigint | null }[]
            >`SELECT RELEASE_LOCK(${setupLockName}) AS released`;

            if (Number(releaseRows[0]?.released) !== 1) {
              throw new Error("Não foi possível liberar o bloqueio inicial");
            }
          }
        },
        {
          maxWait: 15_000,
          timeout: 30_000,
        },
      );

      return reply.status(201).send({
        id: user.id,
        email: user.email,
        name: user.name,
      });
    } catch (error) {
      if (error instanceof AppError) {
        return reply.status(error.statusCode).send({
          error: error.message,
        });
      }

      console.error(error);
      return reply.status(500).send({
        error: "Falha ao criar o administrador inicial",
      });
    }
  });
};
