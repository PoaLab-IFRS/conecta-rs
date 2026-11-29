import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { api } from "../api/client";

type SetupStatus = {
  setupRequired: boolean;
};

type StatusState =
  | { kind: "loading" }
  | { kind: "ready"; setupRequired: boolean }
  | { kind: "error" };

export function InitialSetupGuard() {
  const location = useLocation();
  const [retryCount, setRetryCount] = useState(0);
  const [status, setStatus] = useState<StatusState>({ kind: "loading" });

  useEffect(() => {
    let active = true;
    setStatus({ kind: "loading" });

    api
      .get<SetupStatus>("/setup/status")
      .then(({ data }) => {
        if (typeof data.setupRequired !== "boolean") {
          throw new Error("Resposta inválida ao consultar a configuração");
        }

        if (active) {
          setStatus({ kind: "ready", setupRequired: data.setupRequired });
        }
      })
      .catch(() => {
        if (active) {
          setStatus({ kind: "error" });
        }
      });

    return () => {
      active = false;
    };
  }, [retryCount]);

  if (status.kind === "loading") {
    return (
      <main className="login-page">
        <div className="container py-5 text-center text-muted" role="status">
          <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
          Verificando a configuração inicial...
        </div>
      </main>
    );
  }

  if (status.kind === "error") {
    return (
      <main className="login-page">
        <div className="container reset-password-container">
          <div className="reset-password-card">
            <div className="alert alert-danger" role="alert">
              Não foi possível verificar a configuração inicial. Confira se o
              backend está disponível e tente novamente.
            </div>
            <button
              type="button"
              className="btn login-submit w-100"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Tentar novamente
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (status.setupRequired && location.pathname !== "/setup") {
    return <Navigate to="/setup" replace />;
  }

  if (!status.setupRequired && location.pathname === "/setup") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
