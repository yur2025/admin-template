import { PropertyItem } from "@/types/component-config";
import { z } from "zod";
// Definición Zod de los tipos PropertyType
const PropertyTypeSchema = z.enum([
  "text",
  "number",
  "boolean",
  "color",
  "upload",
  "array",
  "object",
]);

const PropertyValueSchema = z.union([
  z.string().min(1, { message: "Debe existir un valor para la propiedad" }),
  z.number(),
  z.boolean(),
]);
export const jsonPropertySchema: z.ZodType<PropertyItem> = z.lazy(() =>
  z
    .object({
      id: z.string().uuid(),
      name: z.string().min(1, "El nombre es obligatorio"),
      type: PropertyTypeSchema,
      value: z.union([z.string(), z.number(), z.boolean()]),
      expanded: z.boolean().optional().default(false),
      children: z.array(jsonPropertySchema).optional(),
    })
    .superRefine((data, ctx) => {
      // CASO A: Es un contenedor (array u object)
      if (data.type === "array" || data.type === "object") {
        // Validar que tenga hijos y que el arreglo no esté vacío
        if (!data.children || data.children.length === 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Una propiedad de tipo ${data.type} debe tener al menos un hijo.`,
            path: ["children"], // El error aparecerá en los hijos
          });
        }
      }
      // CASO B: Es un tipo de dato simple (text, color, etc.)
      else {
        if (typeof data.value === "string" && data.value.trim().length === 0) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Este valor es obligatorio.",
            path: ["value"],
          });
        }
      }
    })
);

export const TemplateComponentInputSchema = z.object({
  id_template: z
    .string({
      required_error: "El ID de la plantilla es obligatorio.",
      invalid_type_error: "El ID de la plantilla debe ser un texto.",
    })
    .uuid({
      message: "La plantilla debe ser seleccionada.", // Mensaje para el validador .uuid()
    })
    .max(36, {
      message: "El ID no puede exceder los 36 caracteres.", // Mensaje para el validador .max(36)
    }),
  component: z
    .string({
      required_error: "El nombre del componente es obligatorio.",
    })
    .min(1, {
      message: "El nombre del componente es obligatorio (mínimo 1 carácter).", // Mensaje para .min(1)
    })
    .max(255, {
      message: "El nombre del componente no puede exceder los 255 caracteres.", // Mensaje para .max(255)
    }),

  status: z.boolean({
    required_error: "El estado es obligatorio (debe ser verdadero o falso).",
    invalid_type_error: "El estado debe ser un valor booleano (true/false).", // Mensaje si se recibe un string o number
  }),

  component_settings: z
    .array(jsonPropertySchema, {
      invalid_type_error:
        "El campo de configuración debe ser una lista válida.",
    })
    .min(1, {
      message:
        "Debe añadir al menos una propiedad de configuración al componente.", // Mensaje personalizado si el array está vacío
    }),
});

export const ComponentSettingsSchema = z.object({
  component_settings: z.array(jsonPropertySchema),
});

export type ComponentSettingsForm = z.infer<typeof ComponentSettingsSchema>;
export type PropertyItemForm = z.infer<typeof jsonPropertySchema>;
