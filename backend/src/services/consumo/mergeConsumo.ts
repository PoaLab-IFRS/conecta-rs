import { readAtributoValor, writeAtributoValor } from "../../lib/atributoValor.js";
import { AppError } from "../../lib/errors.js";
import { prisma } from "../../lib/prisma.js";
import type { CreateConsumoInput } from "../../schemas/consumo.js";
import { resolveAtributos } from "./atributosHelper.js";

export async function mergeConsumo(id: number, input: CreateConsumoInput) {
  return prisma.$transaction(async (tx) => {
    const existing = await tx.consumo.findUnique({
      where: { id },
      include: {
        variantes: {
          include: {
            estoque: true,
            atributos: {
              include: { atributo: true },
            },
          },
          orderBy: { id: "asc" },
        },
      },
    });

    if (!existing) {
      throw new AppError("Consumo não encontrado", 404);
    }

    const incomingAttributes = await resolveAtributos(tx, input.atributos);
    const primaryVariant =
      existing.variantes[0] ??
      (await tx.varianteConsumo.create({
        data: { consumoId: id },
        include: {
          estoque: true,
          atributos: {
            include: { atributo: true },
          },
        },
      }));

    const mergedAttributes = new Map(
      primaryVariant.atributos.map((item) => [
        item.atributoId,
        {
          atributoId: item.atributoId,
          tipoValor: item.atributo.tipoValor,
          valor: readAtributoValor(item),
        },
      ]),
    );

    for (const item of incomingAttributes) {
      mergedAttributes.set(item.atributoId, item);
    }

    const consumoAttributeIds = new Set(
      existing.variantes.flatMap((variant) => variant.atributos.map((item) => item.atributoId)),
    );
    for (const item of incomingAttributes) {
      consumoAttributeIds.add(item.atributoId);
    }

    const consumo = await tx.consumo.update({
      where: { id },
      data: {
        nome: input.nome,
        descricao: input.descricao?.trim() || existing.descricao,
      },
    });

    await tx.consumoAtributo.deleteMany({ where: { consumoId: id } });
    if (consumoAttributeIds.size > 0) {
      await tx.consumoAtributo.createMany({
        data: [...consumoAttributeIds].map((atributoId) => ({
          consumoId: id,
          atributoId,
        })),
      });
    }

    await tx.varianteAtributo.deleteMany({
      where: { varianteConsumoId: primaryVariant.id },
    });
    for (const item of mergedAttributes.values()) {
      await tx.varianteAtributo.create({
        data: {
          varianteConsumoId: primaryVariant.id,
          atributoId: item.atributoId,
          ...writeAtributoValor(item.tipoValor, item.valor),
        },
      });
    }

    const otherVariantStock = existing.variantes
      .slice(1)
      .reduce((total, variant) => total + (variant.estoque?.quantidade ?? 0), 0);
    const nextTotalStock = input.quantidade;
    const primaryVariantStock = nextTotalStock - otherVariantStock;
    if (primaryVariantStock < 0) {
      throw new AppError("Quantidade de estoque inválida");
    }

    if (primaryVariant.estoque) {
      await tx.estoque.update({
        where: { id: primaryVariant.estoque.id },
        data: { quantidade: primaryVariantStock },
      });
    } else {
      await tx.estoque.create({
        data: {
          varianteConsumoId: primaryVariant.id,
          quantidade: primaryVariantStock,
        },
      });
    }

    return {
      id: consumo.id,
      nome: consumo.nome,
      descricao: consumo.descricao,
    };
  });
}
