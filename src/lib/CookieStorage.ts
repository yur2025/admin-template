export interface IStorage {
  get(key: string): Promise<string | undefined | null>;
  set(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
}

export class CookieStorage implements IStorage {
  /**
   * Obtiene el token directamente de localStorage.
   */
  async get(key: string): Promise<string | null | undefined> {
    if (typeof window === "undefined") return null;

    const token = localStorage.getItem(key);

    console.log(
      `[Storage] Leyendo ${key} de LocalStorage:`,
      token ? "Encontrado ✅" : "No encontrado ❌"
    );

    return token;
  }

  /**
   * Guarda el token en localStorage.
   */
  async set(key: string, value: string): Promise<void> {
    if (typeof window === "undefined") return;

    console.log(`[Storage] Guardando en LocalStorage: ${key}`);
    localStorage.setItem(key, value);
  }

  /**
   * Elimina el token de localStorage.
   */
  async remove(key: string): Promise<void> {
    if (typeof window === "undefined") return;

    console.log(`[Storage] Eliminando de LocalStorage: ${key}`);
    localStorage.removeItem(key);
  }
}
