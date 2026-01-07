"use client";

import { get } from "react-hook-form";
import { ChevronDown, ChevronRight, Settings, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/ThemeContext";
import { useThemeCT } from "../hooks/useThemeCT";
import { useTemplateComponentSetting } from "../context/TemplateComponentContext";
import { PROPERTY_TYPES } from "@/data-base/types-input";
import { type PropertyItem } from "@/types/component-config";
import { PropertyInputRender } from "./PropertyInputRender";
import { AddPropertyButton } from "./AddPropertyButton";

interface Props {
  property: PropertyItem;
  level?: number;
  parentId?: string;
  index: number;
  parentPath?: string;
}
export const ComponentPropertyItem = ({
  property,
  level = 0,
  parentId,
  index,
  parentPath = "component_settings",
}: Props) => {
  const currentPath = `${parentPath}.${index}`;
  const valuePath = `${currentPath}.value`;

  const { theme } = useTheme();
  const { inputBgClass } = useThemeCT({ theme });

  const {
    fields,
    replace,
    handleRemoveProperty,
    errors,
    setEditingIndex,
    setColor,
    color,
  } = useTemplateComponentSetting();
  const itemError = get(errors, currentPath);

  const handleToggle = (id: string) => {
    const updatedData = togglePropertyExpanded(fields as any, id);
    replace(updatedData);
  };
  const togglePropertyExpanded = (
    props: PropertyItem[],
    id: string
  ): PropertyItem[] => {
    return props.map((prop) => {
      if (prop.id === id) {
        return { ...prop, expanded: !prop.expanded };
      }
      if (prop.children) {
        return {
          ...prop,
          children: togglePropertyExpanded(prop.children, id),
        };
      }
      return prop;
    });
  };
  const hasChildren = property.type === "object" || property.type === "array";
  const typeInfo = PROPERTY_TYPES.find((t) => t.value === property.type);

  return (
    <div className="space-y-2">
      <div
        style={{ marginLeft: `${level * 1.5}rem` }}
        className={`flex items-center gap-2 p-3 rounded-lg ${
          theme === "dark"
            ? "bg-slate-900/50 border-slate-700 hover:border-slate-600"
            : "bg-slate-50 border-slate-300 hover:border-slate-400"
        } border transition-colors`}
      >
        {hasChildren && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleToggle(property.id)}
            className="p-0 h-6 w-6"
          >
            {property.expanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </Button>
        )}

        <div
          className={`w-8 h-8 ${
            theme === "dark" ? "bg-slate-700" : "bg-slate-300"
          } rounded flex items-center justify-center `}
        >
          <span
            className={`text-xs font-semibold ${
              theme === "dark" ? "text-slate-300" : "text-slate-700"
            }`}
          >
            {property.type.charAt(0).toUpperCase()}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <p
            className={`font-mono text-sm ${
              theme === "dark" ? "text-slate-100" : "text-slate-900"
            } truncate`}
          >
            {property.name}
          </p>
          <Badge variant="outline" className="text-xs mt-1">
            {typeInfo?.label}
          </Badge>
        </div>

        {!hasChildren && (
          <div className="flex-1 max-w-xs">
            <PropertyInputRender
              name={valuePath}
              type={property.type}
              inputBgClass={inputBgClass}
            />
          </div>
        )}

        {hasChildren && (
          <Badge variant="secondary" className="text-xs">
            {property.children?.length || 0} items
          </Badge>
        )}

        <div className="flex gap-1">
          {hasChildren && (
            <AddPropertyButton
              parentId={property.id}
              compact
              namePath={currentPath}
            />
          )}

          {property.type === "color" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setEditingIndex(valuePath);
                setColor(!color);
              }}
              className="hover:bg-blue-500/10 hover:text-blue-400"
            >
              <Settings className="w-4 h-4" />
            </Button>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleRemoveProperty(property.id, parentId)}
            className="hover:bg-red-500/10 hover:text-red-400 h-8 w-8 p-0"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <div>
        {itemError?.children && (
          <div style={{ marginLeft: `${level * 1.5 + 2}rem` }}>
            <p className="text-red-500 text-[10px] font-bold animate-pulse">
              ⚠ {itemError.children.message}
            </p>
          </div>
        )}
      </div>
      {/* RECURSIÓN DE HIJOS */}
      {hasChildren && property.expanded && property.children && (
        <div className="space-y-2">
          {property.children.map((child, i) => (
            <ComponentPropertyItem
              key={child.id}
              property={child}
              level={level + 1}
              parentId={property.id}
              index={i}
              parentPath={`${currentPath}.children`}
            />
          ))}
          {property.children.length === 0 && (
            <div
              style={{ marginLeft: `${(level + 1) * 1.5}rem` }}
              className={`text-center py-4 rounded-lg border-2 border-dashed ${
                theme === "dark"
                  ? "border-slate-700 text-slate-500"
                  : "border-slate-300 text-slate-500"
              }`}
            >
              <p className="text-sm">Sin elementos</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
