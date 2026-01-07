"use client";
import { TemplateResponse } from "@/interfaces/template.prisma.interface";
import { useTemplateStore } from "@/store/template.store";
import { useEffect } from "react";
interface Props {
  template: TemplateResponse;
}
export const TemplateDataInitializer = ({ template }: Props) => {
  const initializeTemplateData = useTemplateStore(
    (state) => state.initializeTemplateData
  );

  useEffect(() => {
    initializeTemplateData(template);
  }, [template, initializeTemplateData]);

  return null;
};
