import { IStorage } from "@/lib/CookieStorage";
import { isValidJWTFormat } from "@/lib/security";

export class MessageMediator {
  private readonly boundMessageHandler = (event: MessageEvent) =>
    this.onMessageReceived(event);

  constructor(
    private readonly storage: IStorage,
    private readonly shellOrigin: string
  ) {}

  /**
   * Configura el escucha de eventos global
   */
  public listen(): void {
    console.log("[MFE] MessageMediator inicializado y escuchando mensajes", {
      window,
    });
    if (typeof window === "undefined") return;

    window.addEventListener("message", this.boundMessageHandler);

    this.send("MICROFRONTEND_READY", {
      source: "template-admin",
      timestamp: Date.now(),
    });
    console.log("[MFE] Notificado al Shell que el MFE está listo");
  }

  /**
   * Procesa los mensajes entrantes del Shell
   */
  private onMessageReceived(event: MessageEvent): void {
    if (event.origin !== this.shellOrigin) return;

    const { type, config, token: directToken } = event.data;

    const token = config?.authToken || directToken;

    switch (type) {
      case "SHELL_CONFIG":
      case "TOKEN_REFRESHED":
        console.log(`[MFE] Mensaje recibido del Shell: ${type}`);
        if (isValidJWTFormat(token)) {
          this.handleTokenUpdate(token);
        } else {
          console.error(
            `[MFE] Se esperaba un token en ${type} pero el formato es inválido.`
          );
        }
        break;

      case "SHELL_LOGOUT":
        // El logout no necesita token, así que no debe ser bloqueado por el Regex
        this.handleLogout();
        break;

      default:
        console.log(`[MFE] Mensaje no procesado o informativo: ${type}`);
    }
  }

  /**
   * Envía mensajes hacia el Shell
   */
  public send(type: string, payload: object = {}): void {
    window.parent.postMessage({ type, ...payload }, this.shellOrigin);
  }

  private async handleTokenUpdate(token?: string) {
    if (token) {
      console.log("[MFE] cookeiando token recibido del Shell mfe_token");
      await this.storage.set("mfe_token", token);
      // Notificamos al sistema operativo del navegador
      window.dispatchEvent(
        new CustomEvent("tokenReceived", {
          detail: { timestamp: Date.now() },
        })
      );

      console.log("[MFE] Token guardado y evento notificado");
    }
  }

  private handleLogout(): void {
    this.storage.remove("mfe_token");

    // 2. Limpieza de estado en memoria (opcional si usas Redux/Zustand)
    // dispatch({ type: 'LOGOUT' });

    // 3. Redirección al "punto de entrada"
    window.location.href = "/";
  }

  public destroy(): void {
    if (typeof window === "undefined") return;

    // Removemos exactamente el mismo listener
    window.removeEventListener("message", this.boundMessageHandler);
    console.log("[MFE] MessageMediator destruido y listener removido");
  }
}
