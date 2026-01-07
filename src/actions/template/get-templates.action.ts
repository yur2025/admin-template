"use server";
import prisma from "@/lib/prisma";

export const getTemplatesAction = async () => {
  try {
    const templates = await prisma.template.findMany({
      orderBy: {
        name: "asc",
      },
    });
    return templates;
  } catch (error) {
    console.error("Error fetching templates:", error);
    throw new Error("Failed to fetch templates");
  }
};
