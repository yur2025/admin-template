import { getTemplateTypes } from "@/actions/template/get-template-types.action";
import { TemplateForm } from "./form/TemplateForm";

export default async function ConfigTemplatePage() {
  const typesTemplate = await getTemplateTypes();
  return (
    <div>
      <TemplateForm typesTemplate={typesTemplate} />
    </div>
  );
}
