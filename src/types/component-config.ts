export type PropertyType =
  | "text"
  | "number"
  | "boolean"
  | "color"
  | "upload"
  | "object"
  | "array";

export type PropertyValue = string | number | boolean;

export interface PropertyDefinition {
  key: string;
  type: PropertyType;
  value: PropertyValue;
}
export interface PropertyItem {
  id: string;
  name: string;
  type: PropertyType;
  value: PropertyValue;
  children?: PropertyItem[];
  expanded?: boolean;
}

export const getDefaultValueForType = (type: PropertyType): PropertyValue => {
  switch (type) {
    case "boolean":
      return false;
    case "number":
      return 0;
    default:
      return "";
  }
};
