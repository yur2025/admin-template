import { PropertyType } from "@/types/component-config";

export const PROPERTY_TYPES: {
  value: PropertyType;
  label: string;
  icon: string;
}[] = [
  { value: "text", label: "Texto", icon: "T" },
  { value: "number", label: "Número", icon: "y#" },
  { value: "boolean", label: "Booleano", icon: "B" },
  { value: "color", label: "Color", icon: "C" },
  { value: "upload", label: "Upload", icon: "C" },
  { value: "object", label: "Objeto", icon: "{}" },
  { value: "array", label: "Array", icon: "[]" },
];
