import { z } from "zod";
import { jsonPropertySchema } from "./template-component/template-component.schema";

export const TemplateSchema = z.object({
  name: z.string().min(3, "El nombre es obligatorio"),
  description: z.string().optional(),
  status: z.boolean().default(true),
  typeId: z.string().min(1, "ID de tipo inválido"),
  component_order: z.any().optional(),
  template_settings: z
    .array(jsonPropertySchema, {
      invalid_type_error:
        "El campo de configuración debe ser una lista válida.",
    })
    .min(1, {
      message:
        "Debe añadir al menos una propiedad de configuración al template.", // Mensaje personalizado si el array está vacío
    }),
});
