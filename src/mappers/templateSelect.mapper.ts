import { Template } from "@/generated/prisma/client";
import { TemplateSelect } from "@/interfaces/template.interface";

export const mapperTemplateSelect = (
  templates: Template[]
): TemplateSelect[] => {
  const data = templates.map((template) => {
    return {
      id: template.id,
      name: template.name,
    };
  });
  return data;
};
