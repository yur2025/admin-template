import React, { useState } from "react";
import {
  Controller,
  Control,
  UseFormReturn,
  FieldErrors,
  useFormContext,
} from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { PropertyType } from "@/types/component-config";
import { ColorSelectorWidget } from "@/components/color/color-selector-widget";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface PropertyInputRendererProps {
  name: string;
  type: PropertyType;
  inputBgClass?: string;
  control?: Control<any>;
  errorMessage?: string;
}

export const PropertyInputRender: React.FC<PropertyInputRendererProps> = ({
  name,
  type,
  inputBgClass = "",
  errorMessage,
}) => {
  const { control, setValue } = useFormContext();
  const [colorPopoverOpen, setColorPopoverOpen] = useState(false);

  const handleColorChange = (newColor: string) => {
    console.log("Selected color:", newColor);
    setValue(name, newColor);
    setColorPopoverOpen(false);
  };

  const handleHexInputChange = (hexValue: string) => {
    // For hex input, don't close the popover - let user finish typing
    setValue(name, hexValue);
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const hasError = !!fieldState.error;

        const renderInput = () => {
          switch (type) {
            case "boolean":
              return (
                <div className="flex items-center gap-2">
                  <Switch
                    checked={Boolean(field.value)}
                    onCheckedChange={field.onChange}
                    onBlur={field.onBlur}
                    ref={field.ref} // Conectar la referencia si el Switch la acepta
                  />
                  <span className="text-sm text-muted-foreground">
                    {field.value ? "Activado" : "Desactivado"}
                  </span>
                </div>
              );

            case "number":
              return (
                <Input
                  {...field}
                  type="number"
                  placeholder="0"
                  className={`text-sm ${inputBgClass} ${
                    hasError ? "border-red-500" : ""
                  }`}
                  value={field.value ?? ""}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  onBlur={field.onBlur}
                />
              );

            case "upload":
              const { value, ...fieldRest } = field;
              return (
                <Input
                  {...fieldRest}
                  type="file"
                  accept="image/*"
                  placeholder=""
                  className={`text-sm ${inputBgClass} ${
                    hasError ? "border-red-500" : ""
                  }`}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    if (file.size > 2 * 1024 * 1024) {
                      alert("El archivo es demasiado grande (máx 2MB)");
                      return;
                    }
                    const reader = new FileReader();
                    reader.readAsDataURL(file);
                    reader.onload = () => {
                      const base64String = reader.result as string;

                      field.onChange(base64String || "");
                    };
                  }}
                />
              );

            case "color":
              return (
                <Popover
                  open={colorPopoverOpen}
                  onOpenChange={setColorPopoverOpen}
                >
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="justify-start text-left font-normal"
                      onClick={() => setColorPopoverOpen(true)}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-4 h-4 rounded border ${
                            field.value || "bg-gray-200"
                          }`}
                        />
                        <span className="truncate">
                          {field.value || "Select color"}
                        </span>
                      </div>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-0">
                    <div
                      className="p-4 space-y-4 max-h-[380px] overflow-y-auto scrollbar-thin"
                      role="dialog"
                      aria-label="Selector de color"
                    >
                      <ColorSelectorWidget
                        onColorChange={handleColorChange}
                        // onHexInputChange={handleHexInputChange}
                      />
                    </div>
                  </PopoverContent>
                </Popover>
              );

            case "text":
            default: // Incluye "text" por defecto
              return (
                <Input
                  {...field}
                  type="text"
                  placeholder="Valor para la clave"
                  className={`text-sm ${inputBgClass} ${
                    hasError ? "border-red-500" : ""
                  }`}
                  value={field.value ?? ""}
                />
              );
          }
        };

        return (
          <div className="flex flex-col gap-1 w-full">
            {renderInput()}
            {/* Mostrar el error de RHF si existe */}
            {fieldState.error && (
              <p className="text-xs text-red-500 mt-1">
                {fieldState.error.message}
              </p>
            )}
            {/* Mostrar el error pasado manualmente si existe */}
            {errorMessage && !fieldState.error && (
              <p className="text-xs text-red-500 mt-1">{errorMessage}</p>
            )}
          </div>
        );
      }}
    />
  );
};
