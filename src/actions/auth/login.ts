"use server";
import { cookies } from "next/headers";
import { FormState, LoginSchema } from "@/schemas/auth/login.schema";
import { post } from "@/api/apiClient";

const JWT_EXPIRATION_SECONDS = 3600; // 1 hora

export async function autenticate(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const username = formData.get("username");
  const password = formData.get("password");
  const data = {
    username,
    password,
  };
  const parsedCredentials = LoginSchema.safeParse(data);

  if (!parsedCredentials.success) {
    return {
      success: false,
      message: "Errores en el formulario",
      errors: parsedCredentials.error.flatten().fieldErrors,
    };
  }

  // Lógica de autenticación real...
  try {
    const response = await post("/auth/login", null, data);
    console.log("Respuesta de la API de autenticación:", response);

    const jwtToken = "tu-jwt-token-generado-por-api-externa-12345";
    const cookieStore = await cookies();
    cookieStore.set("session-token", jwtToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: JWT_EXPIRATION_SECONDS, // 1 hora
      path: "/",
      sameSite: "lax",
    });

    return { success: true, message: "Inicio de sesión exitoso!" };
  } catch (error) {
    if (error instanceof Error) {
      console.log("error.message:", error?.message || error);
    }
    return {
      success: false,
      message: "Errores en la autenticación.",
      errors: {
        err: "Credenciales inválidas. Por favor, valide los datos e intente nuevamente.",
      },
    };
  }
}
