import { z } from "zod";

export const LoginSchema = z.object({
  username: z
    .string()
    .min(3, { message: "El usuario debe tener al menos 3 caracteres." })
    .max(50, { message: "El usuario no puede exceder los 50 caracteres." }),

  password: z
    .string()
    .min(6, { message: "La contraseña debe tener al menos 6 caracteres." })
    .max(100, {
      message: "La contraseña no puede exceder los 100 caracteres.",
    }),
});

/**
 * Define el tipo de dato para el estado de la respuesta del formulario.
 * Esto es necesario para 'useActionState'.
 */
export type FormState = {
  success: boolean;
  message: string;
  errors?: {
    username?: string[];
    password?: string[];
    err?: string;
    // Otros errores de campo como email, etc.
  };
};
