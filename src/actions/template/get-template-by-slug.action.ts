import prisma from "@/lib/prisma";

export const getTemplateBySlug = async (slug: string) => {
  const template = await prisma.template.findUnique({
    where: { id: slug },
    include: {
      components: true,
    },
  });

  return template;
};
