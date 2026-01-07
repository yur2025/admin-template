import { getTemplatesAction } from "@/actions/template/get-templates.action";
import { HomeTemplateComponent } from "./ui/TemplateComponent";
import { TemplateWrapper } from "./ui/TemplateWrapper";

export default async function NamePage() {
  const templates = await getTemplatesAction();

  return (
    <div>
      {/* <HomeTemplateComponent templateData={templates} /> */}
      <TemplateWrapper templateData={templates} />
    </div>
  );
}
