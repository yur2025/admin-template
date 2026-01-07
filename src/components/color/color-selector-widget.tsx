"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useColorStore } from "@/store/color-store";
import { PREDEFINED_COLORS } from "@/data-base/types-color";

// --- Utilities ---
const ColorUtils = {
  isValidHex: (hex: string): boolean => {
    return /^[0-9A-F]{3}$|^[0-9A-F]{6}$/.test(hex);
  },

  expandHex: (hex: string): string => {
    if (hex.length !== 3) return hex;
    return hex
      .split("")
      .map((char) => char + char)
      .join("");
  },

  getCurrentHexColor: (selectedColorClass: string): string => {
    if (selectedColorClass.includes("bg-[#")) {
      return selectedColorClass.match(/#[0-9A-Fa-f]{3,6}/)?.[0] || "#000000";
    }
    const predefined = PREDEFINED_COLORS.find(
      (c) => c.class === selectedColorClass
    );
    return predefined?.color || "#3b82f6";
  },

  createColorClass: (hex: string): string => {
    return `bg-[#${hex.toUpperCase()}]`;
  },
};

// --- Hook de Sincronización corregido ---
function useHexColorSync(selectedColorClass: string) {
  const [hexInput, setHexInput] = useState("");
  const [colorPickerValue, setColorPickerValue] = useState("#000000");

  useEffect(() => {
    const currentColor = ColorUtils.getCurrentHexColor(selectedColorClass);
    const newHexValue = currentColor.replace("#", "").toUpperCase();

    // 1. Sincronizar el Color Picker siempre
    setColorPickerValue(
      currentColor.length === 4
        ? `#${ColorUtils.expandHex(newHexValue)}`
        : currentColor
    );

    // 2. Sincronizar el Input de texto SOLO si el color es realmente distinto
    setHexInput((current) => {
      if (current === newHexValue) return current;

      // Si el usuario tiene "F00" y el store llega como "FF0000", NO sobrescribir
      const isShortHandEquivalent =
        current.length === 3 && ColorUtils.expandHex(current) === newHexValue;

      if (isShortHandEquivalent) return current;

      return newHexValue;
    });
  }, [selectedColorClass]);

  return { hexInput, setHexInput, colorPickerValue, setColorPickerValue };
}

interface ColorSelectorWidgetProps {
  onColorChange: (newClass: string) => void;
  onHexInputChange?: (hexValue: string) => void;
}

export function ColorSelectorWidget({
  onColorChange,
  onHexInputChange,
}: ColorSelectorWidgetProps) {
  const { selectedColorClass, setColorClass } = useColorStore();
  const { hexInput, setHexInput, colorPickerValue, setColorPickerValue } =
    useHexColorSync(selectedColorClass);

  const handlePredefinedColor = (colorClass: string) => {
    setColorClass(colorClass);
    onColorChange(colorClass);
  };

  const handleHexInputChange = (value: string) => {
    // Limpieza: Solo caracteres HEX y máximo 6 caracteres
    const cleanValue = value
      .replace(/[^0-9A-Fa-f]/g, "")
      .toUpperCase()
      .slice(0, 6);

    // Actualizamos el estado local inmediatamente para que el usuario vea qué escribe
    setHexInput(cleanValue);
    // setColorPickerValue(value);
  };

  const handleColorPickerChange = (value: string) => {
    setColorPickerValue(value);
    const hex = value.replace("#", "").toUpperCase();
    setHexInput(hex);
  };

  const handleApplyCustomColor = () => {
    // Validamos si es un color completo (3 o 6 chars)
    if (ColorUtils.isValidHex(hexInput)) {
      const colorClass = ColorUtils.createColorClass(hexInput);
      const fullHex = ColorUtils.expandHex(hexInput);

      // Actualizamos estados globales y visuales
      setColorClass(colorClass);
      setColorPickerValue(`#${fullHex}`);

      // Use onHexInputChange if available to avoid closing popover, otherwise use onColorChange
      if (onHexInputChange) {
        onHexInputChange(colorClass);
      } else {
        onColorChange(colorClass);
      }
    } else if (onHexInputChange) {
      // For invalid hex, still update the form but don't change the color class
      onHexInputChange("");
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Selector de Color</CardTitle>
        <CardDescription>
          Seleccione un color predefinido o personalice el código HEX.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Grid de Colores Predefinidos */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">
            Colores predefinidos
          </Label>
          <ScrollArea className="h-48 border rounded-md p-2">
            <div className="grid grid-cols-2 gap-2">
              {PREDEFINED_COLORS.map((color) => (
                <Button
                  key={color.class}
                  onClick={() => handlePredefinedColor(color.class)}
                  variant={
                    selectedColorClass === color.class ? "default" : "outline"
                  }
                  className="justify-start"
                >
                  <span
                    className={`w-4 h-4 rounded-full mr-2 ${color.class} border`}
                  />
                  {color.name}
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Inputs Personalizados en Grid de 2 columnas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          {/* Input de Texto HEX */}
          <div className="space-y-2">
            <Label htmlFor="hex-input" className="text-sm font-medium">
              Código HEX (3 o 6 caracteres)
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                #
              </span>
              <Input
                id="hex-input"
                value={hexInput}
                onChange={(e) => handleHexInputChange(e.target.value)}
                className="pl-7 uppercase font-mono"
                placeholder="FFFFFF"
                maxLength={6}
                autoComplete="off"
              />
            </div>
          </div>

          {/* Color Picker Visual */}
          <div className="space-y-2">
            <Label htmlFor="color-picker" className="text-sm font-medium">
              Picker visual
            </Label>
            <div className="flex gap-2">
              <Input
                id="color-picker"
                type="color"
                value={colorPickerValue}
                onChange={(e) => handleColorPickerChange(e.target.value)}
                className="w-16 h-10 p-1 cursor-pointer"
              />
              <Input
                value={colorPickerValue.toUpperCase()}
                readOnly
                className="font-mono bg-muted"
              />
            </div>
          </div>
        </div>

        {/* Botón de Aplicar Color Personalizado */}
        <div className="flex justify-center">
          <Button
            onClick={handleApplyCustomColor}
            className="w-full sm:w-auto"
            disabled={!ColorUtils.isValidHex(hexInput)}
          >
            Aplicar Color Personalizado
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
