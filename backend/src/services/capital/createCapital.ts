import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma.js";
import type { CreateCapitalInput } from "../../schemas/capital.js";
import { AppError } from "../../lib/errors.js";

export async function createCapital(input: CreateCapitalInput) {
  const assetNumExists = await prisma.capital.findFirst({
    where: { assetNum: input.assetNum },
  });
  if (assetNumExists) {
    throw new AppError("Já existe um capital com o mesmo número patrimonial", 409);
  }

  let capital;
  try {
    capital = await prisma.capital.create({
      data: {
        name: input.nome,
        assetNum: input.assetNum,
        description: input.descricao?.trim() || null,
        invoiceNumber: input.notaFiscal,
        value: input.valor,
        schoolName: input.nomeEscola,
        serialNumber: input.numeroSerie,
        observation: input.observacao?.trim() || null,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(
        "Número patrimonial já cadastrado",
        409,
      );
    }
    throw error;
  }

  return {
    id: capital.id,
    nome: capital.name,
    assetNum: capital.assetNum,
    descricao: capital.description,
    observacao: capital.observation,
    notaFiscal: capital.invoiceNumber,
    valor: capital.value.toString(),
    nomeEscola: capital.schoolName,
    numeroSerie: capital.serialNumber,
  };
}