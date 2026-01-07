"use server";

import { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateTemplateOrder(
  templateId: string,
  newOrder: string[]
) {
  try {
    // ⚠️ Validación: Asegúrate de que el newOrder sea un array de strings si es crítico.
    const updatedTemplate = await prisma.template.update({
      where: {
        id: templateId,
      },
      data: {
        component_order: newOrder as Prisma.JsonArray,
      },

      select: {
        id: true,
        name: true,
        component_order: true,
      },
    });
    revalidatePath(`/admin/template/${templateId}`);
    return updatedTemplate;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        console.error("Error: Template no encontrado con ID:", templateId);
      } else {
        console.error("Error de Prisma desconocido:", error.message);
      }
    } else {
      console.error("Error desconocido al actualizar el orden:", error);
    }
    return null;
  }
}
