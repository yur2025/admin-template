import { jwtVerify, createRemoteJWKSet } from "jose";
import { TokenPayload, ITokenValidator } from "./IAuthValidator";

export class CryptoValidator implements ITokenValidator {
  private jwks: ReturnType<typeof createRemoteJWKSet>;

  constructor(
    private readonly issuerUrl: string,
    private readonly clientId: string
  ) {
    // Se construye el endpoint JWKS a partir del issuer
    const jwksUrl = new URL(`${issuerUrl}/protocol/openid-connect/certs`);
    console.log({ jwksUrl: jwksUrl.toString() });
    this.jwks = createRemoteJWKSet(jwksUrl);
  }

  async validate(token: string): Promise<TokenPayload> {
    try {
      console.log("[CryptoValidator] Validando token JWT...", this.jwks);
      if (token) {
        const payload = JSON.parse(atob(token.split(".")[1]));
        console.log("Audiencia actual del token:", { payload });
        console.log(
          "Audiencia esperada (Client ID):",
          process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID
        );
        const expDate = new Date(payload.exp * 1000);
        console.log("🕒 Fecha de Expiración:", expDate.toLocaleString());
        console.log(
          "⏳ Faltan:",
          Math.round((payload.exp - Date.now() / 1000) / 60),
          "minutos"
        );
      }
      const { payload } = await jwtVerify(token, this.jwks, {
        issuer: this.issuerUrl,
        audience: [this.clientId, "account"],
      });
      return payload as TokenPayload;
    } catch (error) {
      throw new Error(
        `Token invalid: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }
}
