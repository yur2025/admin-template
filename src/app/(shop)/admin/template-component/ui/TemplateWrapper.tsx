"use client";
import { TemplateComponentProvider } from "../context/TemplateComponentContext";
import { HomeTemplateComponent } from "./TemplateComponent";
import { Template } from "@/generated/prisma/client";
interface Props {
  templateData: Template[];
}
export const TemplateWrapper = ({ templateData }: Props) => {
  return (
    <>
      <TemplateComponentProvider>
        <HomeTemplateComponent templateData={templateData} />
      </TemplateComponentProvider>
    </>
  );
};
