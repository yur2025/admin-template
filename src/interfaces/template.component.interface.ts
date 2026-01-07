import { PropertyItem } from "@/types/component-config";

export interface TemplateComponent {
  id: string;
  id_template: string;
  component: string;
  component_settings: PropertyItem[];
  component_order_home: number;
  status: boolean;
}
