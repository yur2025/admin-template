import crypto from "crypto";
import { Buffer } from "node:buffer";

const FALLBACK_KEY = process.env.COOKIE_KEY ?? process.env.KEYCLOAK_COOKIE_KEY;

const resolveEncryptionKey = (): string => {
  const fromEnv = process.env.KEYCLOAK_SECRET_ENCRYPTION_KEY;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv.trim();
  }
  if (FALLBACK_KEY && FALLBACK_KEY.trim().length > 0) {
    return FALLBACK_KEY.trim();
  }
  throw new Error("No se encontró una clave de desencriptación válida.");
};

const deriveKeyMaterial = (rawKey: string): { aesKey: Buffer; iv: Buffer } => {
  const aesKey = Buffer.alloc(32);
  const rawBuffer = Buffer.from(rawKey, "utf8");
  aesKey.set(rawBuffer.subarray(0, Math.min(rawBuffer.length, 32)));

  const ivString = crypto
    .createHash("sha256")
    .update(rawKey, "utf8")
    .digest("hex")
    .slice(0, 32);
  const iv = Buffer.from(ivString, "hex");

  return { aesKey, iv };
};

const extractEncryptedBuffer = (encrypted: string): Buffer => {
  let current = encrypted.trim();

  const decodeBase64 = (value: string): Buffer => {
    try {
      return Buffer.from(value, "base64");
    } catch (error) {
      throw new Error("Invalid Base64 string");
    }
  };

  let decoded = decodeBase64(current);
  if (!decoded) {
    throw new Error("El blob de Keycloak no es una cadena Base64 válida.");
  }

  // Si el resultado parece JSON, intentar extraer el campo cifrado interno
  const asText = decoded.toString("utf8");
  if (asText.trim().startsWith("{") || asText.trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(asText);
      const realmArray = parsed?.keycloak_realm;
      if (Array.isArray(realmArray) && realmArray.length > 0) {
        const first = realmArray[0];
        if (typeof first === "string") {
          current = first;
        } else if (
          first &&
          typeof first === "object" &&
          typeof first.client === "string"
        ) {
          current = first.client;
        }
        decoded = decodeBase64(current);
        if (!decoded) {
          throw new Error(
            'El valor "client" dentro del blob no es Base64 válido.'
          );
        }
      }
    } catch (error) {
      // Si falla el parseo, asumimos que no era JSON sino datos binarios reales
    }
  }

  return decoded;
};

export type KeycloakClientPayload = {
  realm: string;
  client_id: string;
  client_secret: string;
  username: string;
  password: string;
  grant_type: string;
  message: string;
};

export const decryptKeycloakBlob = (
  encrypted: string
): KeycloakClientPayload => {
  const rawKey = resolveEncryptionKey();
  const attempts = [rawKey];
  if (
    FALLBACK_KEY &&
    FALLBACK_KEY.trim().length > 0 &&
    FALLBACK_KEY.trim() !== rawKey
  ) {
    attempts.push(FALLBACK_KEY.trim());
  }

  for (const keyCandidate of attempts) {
    try {
      const { aesKey, iv } = deriveKeyMaterial(keyCandidate);
      const cipherBuffer = extractEncryptedBuffer(encrypted);
      const decipher = crypto.createDecipheriv(
        "aes-256-cbc",
        aesKey as unknown as crypto.CipherKey,
        iv as unknown as crypto.BinaryLike
      );
      const cipherBytes = new Uint8Array(cipherBuffer);
      const decrypted =
        decipher.update(cipherBytes).toString("utf8") + decipher.final("utf8");
      return JSON.parse(decrypted) as KeycloakClientPayload;
    } catch (error) {
      continue;
    }
  }

  throw new Error(
    "No se pudo desencriptar el blob de Keycloak con las claves disponibles."
  );
};
