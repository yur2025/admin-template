import { useTheme } from "@/context/ThemeContext";
import { ComponentPropertyItem } from "./ComponentPropertyItem";
import { useTemplateComponentSetting } from "../context/TemplateComponentContext";
import { PropertyItem } from "@/types/component-config";

export const PropertyList = () => {
  const { theme } = useTheme();
  const { fields, scrollRef, errors } = useTemplateComponentSetting();
  errors.component_settings;
  return (
    <>
      {fields.length === 0 ? (
        <div className="text-center py-8">
          <p className={theme === "dark" ? "text-slate-400" : "text-slate-600"}>
            No hay propiedades configuradas
          </p>
          <p
            className={`text-sm ${
              theme === "dark" ? "text-slate-500" : "text-slate-500"
            }`}
          >
            Agrega la primera propiedad arriba
          </p>
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="space-y-2 max-h-[300px] overflow-y-auto pr-2"
        >
          <div className="space-y-2">
            {fields.map((prop: PropertyItem, index: number) => (
              <ComponentPropertyItem
                key={prop.id}
                property={prop}
                level={0}
                index={index}
              />
            ))}
            {}
          </div>
        </div>
      )}
    </>
  );
};
