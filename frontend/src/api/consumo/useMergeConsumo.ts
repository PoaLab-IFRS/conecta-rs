import { useState } from "react";
import type { CreateConsumoInput, CreateConsumoResponse } from "../../models/consumo";
import { getErrorMessage } from "../parse";
import { mergeConsumo } from "./mergeConsumo";

type UseMergeConsumoResult = {
  merge: (
    id: number,
    input: CreateConsumoInput,
  ) => Promise<{ status: "merged"; data: CreateConsumoResponse } | { status: "error" }>;
  loading: boolean;
  error: string | null;
};

export function useMergeConsumo(): UseMergeConsumoResult {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function merge(id: number, input: CreateConsumoInput) {
    setLoading(true);
    setError(null);

    try {
      const data = await mergeConsumo(id, input);
      return { status: "merged", data } as const;
    } catch (err) {
      setError(getErrorMessage(err, "Falha ao mesclar atributos no consumo"));
      return { status: "error" } as const;
    } finally {
      setLoading(false);
    }
  }

  return { merge, loading, error };
}
