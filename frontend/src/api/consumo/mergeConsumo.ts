import {
  createConsumoResponseSchema,
  createConsumoSchema,
  type CreateConsumoInput,
  type CreateConsumoResponse,
} from "../../models/consumo";
import { api } from "../client";
import { parseWithSchema } from "../parse";

export async function mergeConsumo(
  id: number,
  input: CreateConsumoInput,
): Promise<CreateConsumoResponse> {
  const body = parseWithSchema(createConsumoSchema, input);
  const response = await api.post(`/consumos/${id}/merge`, body);
  return parseWithSchema(createConsumoResponseSchema, response.data);
}
