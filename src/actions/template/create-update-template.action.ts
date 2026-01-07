"use server";
import { Template } from "@/interfaces/template.interface";
import prisma from "@/lib/prisma";
import { TemplateSchema } from "@/schemas/template-schema";
import { revalidatePath } from "next/cache";
export const createUpdateTemplate = async (formData: Template) => {
  const validatedFields = TemplateSchema.safeParse(formData);
  if (!validatedFields.success) {
    return {
      error: "Validación fallida",
      details: validatedFields.error.flatten().fieldErrors,
    };
  }
  try {
    // 3. Insertar en la base de datos
    const newTemplate = await prisma.template.create({
      data: {
        ...validatedFields.data,
        template_settings: JSON.parse(
          JSON.stringify(validatedFields.data.template_settings)
        ),
      },
    });

    // 4. Revalidar la caché para mostrar los nuevos datos
    revalidatePath("/template");

    return { success: true, data: newTemplate };
  } catch (error: any) {
    if (error.code === "P2002") {
      throw new Error("El nombre ya está registrado. Por favor elige otro.");
    }

    const serverMessage = error.response?.data?.message;
    throw new Error(serverMessage || "Error al procesar la solicitud");
  }
};
