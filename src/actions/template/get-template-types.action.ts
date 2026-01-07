import prisma from "@/lib/prisma";
interface TemplateType {
  id: string;
  name: string;
}
export const getTemplateTypes = async (): Promise<TemplateType[]> => {
  const templateTypes = await prisma.templateType.findMany();
  return templateTypes;
};
