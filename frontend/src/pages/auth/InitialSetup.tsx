import { useState, type FormEvent } from "react";
import axios from "axios";
import poalabSymbol from "../../assets/poalab-symbol.svg";
import { api } from "../../api/client";

export function InitialSetup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("As senhas não conferem.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/setup/admin", {
        name: name.trim(),
        email: email.trim(),
        password,
      });
      setCreated(true);
      setPassword("");
      setConfirmPassword("");
    } catch (requestError) {
      const responseMessage = axios.isAxiosError<{ error?: unknown }>(
        requestError,
      )
        ? requestError.response?.data?.error
        : undefined;

      setError(
        typeof responseMessage === "string"
          ? responseMessage
          : "Não foi possível criar o administrador inicial.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <div className="container-fluid login-container">
        <div className="login-card row g-0">
          <section className="login-brand col-lg-5 d-none d-lg-flex">
            <div className="login-brand-content">
              <img
                src={poalabSymbol}
                alt=""
                width="96"
                height="96"
                aria-hidden="true"
                className="login-brand-symbol"
              />
              <h2>Seu espaço para começar</h2>
              <p>
                Crie a conta de administrador para configurar e gerenciar o
                Conecta RS.
              </p>
            </div>
          </section>

          <section className="login-form-panel col-12 col-lg-7">
            <div className="login-form-wrapper">
              <div className="text-center text-lg-start mb-4">
                <img
                  src={poalabSymbol}
                  alt="POALab"
                  width="72"
                  height="72"
                  className="d-lg-none login-mobile-symbol"
                />
                <span className="login-eyebrow">Primeiro acesso</span>
                <h1 className="h2 login-title mt-2 mb-2">
                  Configurar administrador
                </h1>
                <p className="text-muted mb-0">
                  Defina os dados da conta que administrará esta instalação.
                </p>
              </div>

              {error && (
                <div className="alert alert-danger login-alert" role="alert">
                  {error}
                </div>
              )}

              {created ? (
                <>
                  <div className="alert alert-success login-alert" role="status">
                    Administrador criado com sucesso. Agora você já pode entrar
                    com o e-mail e a senha definidos.
                  </div>
                  <a href="/login" className="btn btn-primary login-submit w-100">
                    <i className="bi bi-box-arrow-in-right me-2" aria-hidden="true" />
                    Ir para o login
                  </a>
                </>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="setup-name" className="form-label fw-semibold">
                      Nome
                    </label>
                    <div className="login-input-group">
                      <i className="bi bi-person login-input-icon" aria-hidden="true" />
                      <input
                        id="setup-name"
                        name="name"
                        type="text"
                        className="form-control login-input"
                        placeholder="Nome do administrador"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        disabled={loading}
                        autoComplete="name"
                        maxLength={191}
                        autoFocus
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="setup-email" className="form-label fw-semibold">
                      E-mail
                    </label>
                    <div className="login-input-group">
                      <i className="bi bi-envelope login-input-icon" aria-hidden="true" />
                      <input
                        id="setup-email"
                        name="email"
                        type="email"
                        className="form-control login-input"
                        placeholder="usuario@email.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        disabled={loading}
                        autoComplete="email"
                        maxLength={191}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="setup-password" className="form-label fw-semibold">
                      Senha
                    </label>
                    <div className="login-input-group">
                      <i className="bi bi-lock login-input-icon" aria-hidden="true" />
                      <input
                        id="setup-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        className="form-control login-input login-password-input"
                        placeholder="Mínimo de 8 caracteres"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        disabled={loading}
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={128}
                        required
                      />
                      <button
                        type="button"
                        className="login-password-toggle"
                        onClick={() => setShowPassword((visible) => !visible)}
                        disabled={loading}
                        aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                        aria-pressed={showPassword}
                      >
                        <i
                          className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label
                      htmlFor="setup-confirm-password"
                      className="form-label fw-semibold"
                    >
                      Confirmar senha
                    </label>
                    <div className="login-input-group">
                      <i
                        className="bi bi-shield-lock login-input-icon"
                        aria-hidden="true"
                      />
                      <input
                        id="setup-confirm-password"
                        name="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        className="form-control login-input"
                        placeholder="Digite a senha novamente"
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        disabled={loading}
                        autoComplete="new-password"
                        minLength={8}
                        maxLength={128}
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary login-submit w-100"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          aria-hidden="true"
                        />
                        Criando conta...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-person-check me-2" aria-hidden="true" />
                        Criar administrador
                      </>
                    )}
                  </button>
                </form>
              )}

              <p className="login-security-note">
                <i className="bi bi-shield-check" aria-hidden="true" />
                Esta configuração inicial só pode ser concluída uma vez.
              </p>
            </div>

            <footer className="login-footer">
              © {new Date().getFullYear()} POALab
            </footer>
          </section>
        </div>
      </div>
    </main>
  );
}
