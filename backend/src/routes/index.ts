import type { FastifyPluginAsync } from "fastify";
import { atributosRoutes } from "./atributos.js";
import { consumosRoutes } from "./consumos.js";
import { usersRoutes } from "./users.js";
import { capitalRoutes } from "./capital.js";
import { authRoutes } from "./auth.js";
import { setupRoutes } from "./setup.js";

export const routes: FastifyPluginAsync = async (app) => {
  app.get("/health", async () => ({ status: "ok" }));

  await app.register(setupRoutes, { prefix: "/setup" });
  await app.register(usersRoutes, { prefix: "/users" });
  await app.register(authRoutes, { prefix: "/auth" });
  await app.register(consumosRoutes, { prefix: "/consumos" });
  await app.register(capitalRoutes, { prefix: "/capital" })
  await app.register(atributosRoutes, { prefix: "/atributos" });
  await app.register(capitalRoutes, { prefix: "/capitais" });
};
