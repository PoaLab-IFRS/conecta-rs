import { randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

function isNodeError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && "code" in error;
}

function readSecret(filePath: string): string {
  const secret = readFileSync(filePath, "utf8").trim();

  if (!secret) {
    throw new Error(`O arquivo de segredo está vazio: ${filePath}`);
  }

  return secret;
}

export function loadOrCreateAuthSecret(): string {
  const configuredSecret = process.env.BETTER_AUTH_SECRET?.trim();
  if (configuredSecret) {
    return configuredSecret;
  }

  const filePath =
    process.env.BETTER_AUTH_SECRET_FILE ||
    path.resolve(process.cwd(), ".local", "better-auth-secret");

  mkdirSync(path.dirname(filePath), { recursive: true, mode: 0o700 });

  try {
    return readSecret(filePath);
  } catch (error) {
    if (!isNodeError(error) || error.code !== "ENOENT") {
      throw error;
    }
  }

  const generatedSecret = randomBytes(32).toString("hex");

  try {
    writeFileSync(filePath, `${generatedSecret}\n`, {
      encoding: "utf8",
      flag: "wx",
      mode: 0o600,
    });
    return generatedSecret;
  } catch (error) {
    if (isNodeError(error) && error.code === "EEXIST") {
      return readSecret(filePath);
    }

    throw error;
  }
}
