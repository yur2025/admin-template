import { PropertyItem } from "@/types/component-config";

export interface Template {
  id: string;
  name: string;
  description: string | null;
  created_at: Date | null;
  updated_at: Date | null;
  template_settings: PropertyItem[];
  status: boolean;
  typeId: string;
}

export interface TemplateSelect {
  id: string;
  name: string;
}
