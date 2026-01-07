import { IAuthValidator } from "./IAuthValidator";

export class IntrospectionValidator implements IAuthValidator {
  async validate(token: string) {
    const params = new URLSearchParams({
      token: token,
      client_id: process.env.KEYCLOAK_CLIENT_ID!,
      client_secret: process.env.KEYCLOAK_CLIENT_SECRET!,
    });

    const response = await fetch(
      `${process.env.KEYCLOAK_URL}/protocol/openid-connect/token/introspect`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params,
      }
    );

    const data = await response.json();
    return data.active === true;
  }
}
