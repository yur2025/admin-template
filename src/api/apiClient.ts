import { CookieStorage } from "@/lib/CookieStorage";
import { MessageMediator } from "@/services/auth/MessageMediator";

const BASE_API_URL =
  process.env.NEXT_PUBLIC_BASE_API_URL || "https://api.example.com";
const storage = new CookieStorage();
// Instanciamos el mediador para enviar mensajes al Shell
const mediator = new MessageMediator(
  storage,
  process.env.NEXT_PUBLIC_SHELL_URL!
);

async function request(
  method: string,
  endpoint: string,
  token: string | null | undefined,
  data?: any,

  isRetry = false
): Promise<any> {
  const url = `${BASE_API_URL}${endpoint}`;
  console.log(`[API CLIENT] ${method} Request to: ${url}`);

  const headers: any = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  // NOTA: Si envías FormData (imágenes), NO pongas Content-Type.
  // Fetch lo pondrá automáticamente con el boundary correcto.
  // if (!(data instanceof FormData)) {
  //   headers["Content-Type"] = "application/json";
  // }

  const options: RequestInit = {
    method,
    headers,
    body: data instanceof FormData ? data : JSON.stringify(data),
  };

  const response = await fetch(url, options);
  console.log(`[API CLIENT] Response status: ${response}`);
  // 2. Manejo del 401
  if (response.status === 401) {
    throw new Error("UNAUTHORIZED_SERVER_SIDE");
  }

  return handleResponse(response);
}

async function handleResponse(response: Response) {
  if (response.status === 204) return null;

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`[${response.status}] Fallo en la API: ${errorText}`);
  }

  return response.json();
}

export const get = (e: string, token: string | null | undefined) =>
  request("GET", e, token);
export const post = (e: string, token: string | null | undefined, d: any) =>
  request("POST", e, token, d);
export const put = (e: string, d: any, token: string | null | undefined) =>
  request("PUT", e, token, d);
export const del = (e: string, token: string | null | undefined) =>
  request("DELETE", e, token);
