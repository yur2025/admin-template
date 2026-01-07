"use server";

import { TemplateComponent } from "@/interfaces/template.component.interface";
import prisma from "@/lib/prisma";
import { TemplateComponentInputSchema } from "@/schemas/template-component/template-component.schema";
import { uploadImage } from "@/services/bucket/uploadImagesServices";
import { revalidatePath } from "next/cache";

export const createUpdateTemplateComponent = async (
  formData: TemplateComponent,
  token: string | null | undefined
) => {
  try {
    console.log("Datos recibidos en la acción:", formData, token);
    const templateParsed = TemplateComponentInputSchema.safeParse(formData);
    console.log("Datos validados:", templateParsed);
    if (!templateParsed.success) {
      console.log(templateParsed.error);
      return {
        ok: false,
        errors: templateParsed.error.flatten().fieldErrors,
        message: "Error de validación de datos.",
      };
    }
    const data = templateParsed.data;
    const { component_settings, ...restData } = templateParsed.data;

    const updatedSettings = await Promise.all(
      component_settings.map(async (prop) => {
        if (prop.type === "upload" && typeof prop.value === "string") {
          const uploadedUrl = await uploadImage(prop.value, token);
          return { ...prop, value: uploadedUrl };
        }
        return prop;
      })
    );
    const component_settings_with_urls_images = {
      ...component_settings,
      ...updatedSettings,
    };
    console.log(
      "component_settings_with_urls_images",

      { ...updatedSettings }
    );
    const finalData = {
      ...restData,
      component_settings: updatedSettings as any, // Cast para Prisma JSON
    };
    const existingComponent = await prisma.templateComponent.findFirst({
      where: {
        id_template: finalData.id_template,
        component: finalData.component,
      },
    });

    if (existingComponent) {
      // Opción A: Actualizar (si ya existe, no hay que tocar el orden)
      await prisma.templateComponent.update({
        where: { id: existingComponent.id },
        data: finalData,
      });
    } else {
      // Opción B: Crear
      const component_template = await prisma.templateComponent.create({
        data: finalData,
      });
      console.log("Componente de plantilla creado:", component_template);
      // Insertar el nombre del nuevo componente al final del orden
      const template = await prisma.template.findUnique({
        where: { id: data.id_template },
        select: { component_order: true },
      });
      if (!template) {
        throw new Error(`Template with ID ${data.id_template} not found.`);
      }
      const currentOrder = (template.component_order as string[] | null) || [];

      const newOrder = [...currentOrder, component_template.id];

      await prisma.template.update({
        where: { id: data.id_template },
        data: {
          component_order: newOrder,
        },
      });
    }

    revalidatePath("/admin/template-components");

    return {
      ok: true,
      data: data.id_template,
      message: "Componente de plantilla creado correctamente.",
    };
  } catch (error: any) {
    console.log("Error capturado en la acción:", error.message);
    throw error;

    // 2. SI EL ERROR ES DE AUTORIZACIÓN, LO LANZAMOS (THROW)
    // Esto es lo que hace que React Query detecte el fallo y entre al onError
    if (error.message === "UNAUTHORIZED_SERVER_SIDE") {
      throw error;
    }

    // Para otros errores (base de datos, etc), puedes elegir si retornar ok:false
    // o lanzar error para que todo caiga en el onError
    return {
      ok: false,
      message: "Error de servidor al intentar crear el componente.",
    };
  }
};
