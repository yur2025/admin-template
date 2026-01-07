import { cookies } from "next/headers";
import { TemplateComponent } from "@/interfaces/template.component.interface";
import { uploadImage } from "@/services/bucket/uploadImagesServices";
import { PropertyItem } from "@/types/component-config";

export const uploadImagen = async (component_settings: PropertyItem[]) => {
  const cookieStore = await cookies();
  const token = cookieStore.get("session-token")?.value || null;
  const updatedSettings = await Promise.all(
    component_settings.map(async (prop) => {
      if (prop.type === "upload" && typeof prop.value === "string") {
        const uploadedUrl = await uploadImage(prop.value, token);
        return { ...prop, value: uploadedUrl };
      }
      return prop;
    })
  );
  return updatedSettings;
};
