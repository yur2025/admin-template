import { useFormContext } from "react-hook-form";
import { useMemo } from "react";
import { Template } from "@/interfaces/template.interface";
import {
  PropertyItem,
  PropertyType,
  PropertyValue,
} from "@/types/component-config";
import { TemplateComponent } from "@/interfaces/template.component.interface";

export function DynamicJsonEditor({ inputBgClass }: { inputBgClass: string }) {
  const { watch } = useFormContext<TemplateComponent>();

  const formValues = watch();
  const buildJSON = (props: PropertyItem[]): any => {
    const result: any = {};

    props.forEach((prop) => {
      if (prop.type === "array") {
        result[prop.name] = prop.children
          ? prop.children.map((child) => {
              if (child.type === "object") {
                return buildJSON(child.children || []);
              }
              return child.value;
            })
          : [];
      } else if (prop.type === "object") {
        result[prop.name] = buildJSON(prop.children || []);
      } else {
        result[prop.name] = prop.value ?? getDefaultValue(prop.type);
      }
    });

    return result;
  };

  const jsonOutput = useMemo(() => {
    const { component_settings, ...dataForDisplay } = formValues;

    const finalTemplateSettings = component_settings.reduce((acc, current) => {
      const result: any = {};
      if (current.type === "array") {
      }
      if (current.name) {
        acc[current.name] = current.value;
      }
      return acc;
    }, {} as Record<string, PropertyValue>);

    const finalDisplayData = {
      ...dataForDisplay,
      component_settings: buildJSON(component_settings),
    };

    return JSON.stringify(finalDisplayData, null, 2);
  }, [formValues]);

  const getDefaultValue = (type: PropertyType) => {
    switch (type) {
      case "boolean":
        return false;
      case "number":
        return 0;
      case "color":
        return "#000000";

      default:
        return "";
    }
  };
  return (
    <pre
      className={` border rounded-lg p-4 text-xs font-mono overflow-auto max-h-96`}
    >
      {jsonOutput}
    </pre>
  );
}
