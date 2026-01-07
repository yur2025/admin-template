import { JsonValue } from "@prisma/client/runtime/client";

export interface ComponentType {
  id: string;
  status: boolean;
  created_at: Date | null;
  updated_at: Date | null;
  id_template: string;
  component: string;
  component_settings: JsonValue | null;
}

export interface TemplateWithComponents {
  id: string;
  name: string;
  description: string | null;
  status: boolean;
  created_at: Date | null;
  updated_at: Date | null;
  template_settings: JsonValue | null; // o el tipo específico
  component_order: JsonValue | null; // o el tipo específico (ej: string[] | null)
  typeId: string;

  components: ComponentType[];
}

export type TemplateResponse = TemplateWithComponents | null;
