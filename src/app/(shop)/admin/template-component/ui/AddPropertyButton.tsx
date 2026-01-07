import { useState } from "react";
import { Plus } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/context/ThemeContext";
import { useThemeCT } from "../hooks/useThemeCT";
import { PropertyType } from "@/types/component-config";
import { PROPERTY_TYPES } from "@/data-base/types-input";
import { useTemplateComponentSetting } from "../context/TemplateComponentContext";

interface Props {
  isParent?: boolean;
  parentId?: string;
  compact?: boolean;
  namePath?: string;
}
export const AddPropertyButton = ({ parentId, compact, namePath }: Props) => {
  const { theme } = useTheme();
  const { inputBgClass } = useThemeCT({ theme });
  const [isAdding, setIsAdding] = useState(false);
  const [localName, setLocalName] = useState("");
  const [localType, setLocalType] = useState<PropertyType>("text");

  const { handleAddProperty, errors } = useTemplateComponentSetting();

  if (compact) {
    if (isAdding) {
      return (
        <div className="flex items-center gap-2">
          <Input
            placeholder="nombre-propiedad"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // Opcional: Evita el comportamiento por defecto (ej. envío de formulario)
                handleAddProperty(parentId, localName, localType, namePath);
              }
            }}
            className={`${inputBgClass} text-xs h-8 w-24`}
          />

          <Select
            value={localType}
            onValueChange={(value: any) => setLocalType(value)}
          >
            <SelectTrigger className={`${inputBgClass} h-8 w-20 text-xs`}>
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
            variant="ghost"
            size="sm"
            onClick={() =>
              handleAddProperty(parentId, localName, localType, namePath)
            }
            className="h-8 w-8 p-0 text-green-500"
          >
            <Plus className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsAdding(false)}
            className="h-8 w-8 p-0"
          >
            ✕
          </Button>
        </div>
      );
    }
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsAdding(true)}
        className="h-8 w-8 p-0"
      >
        <Plus className="w-4 h-4" />
      </Button>
    );
  }

  return null;
};
