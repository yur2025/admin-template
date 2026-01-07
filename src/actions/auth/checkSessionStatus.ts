"use server";

import { FormState } from "@/schemas/auth/login.schema";
import { cookies } from "next/headers";

import * as jwt from "jsonwebtoken";

export async function checkSessionStatus(): Promise<FormState> {
  try {
    const cookieStore = await cookies(); // Obtienes el objeto de cookies

    const sessionCookie = cookieStore.get("session-token");

    if (!sessionCookie) {
      return {
        success: false,
        message: "No hay sesión activa (token no encontrado).",
      };
    }

    const jwtToken = sessionCookie.value;

    try {
      const decoded = jwt.verify(
        jwtToken,
        process.env.JWT_SECRET || "default-secret"
      );

      return {
        success: true,
        message: `Sesión activa. Usuario: ${
          (decoded as any).username || "desconocido"
        }`,
      };
    } catch (jwtError) {
      console.error("Error al verificar JWT:", jwtError);
      return {
        success: false,
        message: "Token inválido o expirado.",
      };
    }
  } catch (error) {
    console.error("Error al leer la cookie:", error);
    return {
      success: false,
      message: "Error de servidor al verificar la sesión.",
    };
  }
}
