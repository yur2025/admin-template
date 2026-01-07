import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTheme } from "@/context/ThemeContext";
import { useThemeCT } from "../hooks/useThemeCT";
import { useTemplateComponentSetting } from "../context/TemplateComponentContext";
import { PropertyType } from "@/types/component-config";
import { PROPERTY_TYPES } from "@/data-base/types-input";

interface Props {
  isParent?: boolean;
  parentId?: string;
}
export const AddProperty = ({ isParent, parentId }: Props) => {
  const { theme } = useTheme();
  const { handleAddProperty, errors } = useTemplateComponentSetting();
  const { inputBgClass } = useThemeCT({ theme });
  const [localName, setLocalName] = useState("");
  const [localType, setLocalType] = useState<PropertyType>("text");
  const onAdd = () => {
    if (!localName.trim()) return;
    handleAddProperty(isParent ? parentId : undefined, localName, localType);
    setLocalName("");
    setLocalType("text");
  };
  return (
    <>
      <div
        className={`p-4 rounded-lg border-2 border-dashed border-blue-500/30 ${
          theme === "dark" ? "bg-blue-500/5" : "bg-blue-50"
        }`}
      >
        <p
          className={`text-sm font-semibold ${
            theme === "dark" ? "text-blue-400" : "text-blue-600"
          } mb-4`}
        >
          Agregar nueva propiedad
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Input
            placeholder="nombre-propiedad"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // Opcional: Evita el comportamiento por defecto (ej. envío de formulario)
                onAdd();
              }
            }}
            className={inputBgClass}
          />

          <Select
            value={localType}
            onValueChange={(value: any) => setLocalType(value)}
          >
            <SelectTrigger className={`${inputBgClass} w-full sm:w-32`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              className={
                theme === "dark"
                  ? "bg-slate-900 border-slate-600"
                  : "bg-white border-slate-200"
              }
            >
              {PROPERTY_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            onClick={() => onAdd()}
            className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap"
          >
            <Plus className="w-4 h-4 mr-2" />
            Agregar
          </Button>
        </div>
        {errors?.component_settings && (
          <p className="text-xs text-red-500 mt-1">
            {errors.component_settings.message}
          </p>
        )}
      </div>
    </>
  );
};
