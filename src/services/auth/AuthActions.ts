"use server";

import { cookies } from "next/headers";
import CookiesJs from "js-cookie";
export async function setAuthCookieAction(key: string, value: string) {
  const cookieStore = await cookies();

  cookieStore.set(key, value, {
    path: "/",
    httpOnly: false, // Seguridad contra XSS
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax", // Vital para comunicación entre puertos localhost
  });

  return { success: true };
}

export async function removeAuthCookieAction(key: string) {
  try {
    const cookieStore = await cookies();

    if (cookieStore.has(key)) {
      cookieStore.delete(key);
      return { success: true, message: `Cookie ${key} eliminada.` };
    }

    return { success: true, message: "La cookie no existía." };
  } catch (error) {
    console.error("Error eliminando cookie en el servidor:", error);
    throw new Error("No se pudo procesar la eliminación de la sesión.");
  }
}

export async function getAuthToken(
  key: string
): Promise<string | null | undefined> {
  console.log(`[AuthActions] getAuthToken para key: ${key}`);
  if (typeof window === "undefined") {
    // Estamos en el servidor (Server Action)
    const cookieStore = await cookies();
    console.log(
      `[Server Action] Obteniendo cookie: ${key}`,
      cookieStore.getAll()
    );
    return cookieStore.get(key)?.value;
  } else {
    console.log(`[Client] Obteniendo cookie: ${key}`);
    // Estamos en el cliente
    return CookiesJs.get(key);
  }
}
