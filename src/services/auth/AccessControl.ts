import { TokenPayload } from "./IAuthValidator";

export class AccessControl {
  /**
   * @param requiredRole El rol mínimo necesario para acceder a este MFE
   */
  constructor(private readonly requiredRole: string) {}

  public hasAccess(payload: TokenPayload): boolean {
    const realmRoles = payload.realm_access?.roles || [];
    if (realmRoles.includes("admin-global")) return true;

    // 2. Verificación de Roles de Cliente (Segregación por MFE)
    // Keycloak organiza los roles por cliente en 'resource_access'
    const clientRoles = this.extractClientRoles(payload);

    return (
      realmRoles.includes(this.requiredRole) ||
      clientRoles.includes(this.requiredRole)
    );
  }

  private extractClientRoles(payload: TokenPayload): string[] {
    if (!payload.resource_access) return [];

    return Object.values(payload.resource_access).flatMap(
      (client: any) => client.roles || []
    );
  }
}
