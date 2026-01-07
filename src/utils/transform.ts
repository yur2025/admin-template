import { PropertyItemForm } from "@/schemas/template-component/template-component.schema";
import { JsonValue } from "@prisma/client/runtime/client";

// Asegúrate de que los datos de la DB son válidos antes de pasarlos a RHF
export function safeJsonToPropertyItems(
  json: JsonValue | undefined
): PropertyItemForm[] {
  if (!json || !Array.isArray(json)) {
    return [];
  }

  return json.filter((item) => {
    return (
      typeof item === "object" &&
      item !== null &&
      "id" in item &&
      "name" in item
    );
  }) as unknown as PropertyItemForm[];
}
