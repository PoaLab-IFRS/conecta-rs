import { AppError } from "../../lib/errors.js";
import { prisma } from "../../lib/prisma.js";

export async function updateConsumoEstoque(consumoId: number, quantidade: number) {
  return prisma.$transaction(async (tx) => {
    const consumo = await tx.consumo.findUnique({
      where: { id: consumoId },
      include: {
        variantes: {
          include: { estoque: true },
          orderBy: { id: "asc" },
        },
      },
    });

    if (!consumo) {
      throw new AppError("Consumo não encontrado", 404);
    }

    let variante = consumo.variantes[0];

    if (!variante) {
      variante = await tx.varianteConsumo.create({
        data: { consumoId },
        include: { estoque: true },
      });
    }

    const quantidadeOutrasVariantes = consumo.variantes
      .slice(1)
      .reduce((total, item) => total + (item.estoque?.quantidade ?? 0), 0);
    const quantidadeVariante = quantidade - quantidadeOutrasVariantes;
    if (quantidadeVariante < 0) {
      throw new AppError(
        "A quantidade total não pode ser menor que o estoque das outras variantes",
      );
    }

    if (variante.estoque) {
      const estoque = await tx.estoque.update({
        where: { id: variante.estoque.id },
        data: { quantidade: quantidadeVariante },
      });

      return {
        consumoId,
        quantidade: estoque.quantidade + quantidadeOutrasVariantes,
      };
    }

    const estoque = await tx.estoque.create({
      data: {
        varianteConsumoId: variante.id,
        quantidade: quantidadeVariante,
      },
    });

    return {
      consumoId,
      quantidade: estoque.quantidade + quantidadeOutrasVariantes,
    };
  });
}
