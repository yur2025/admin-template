"use client";
import React, { useState } from "react";
import { PropertyInputRender } from "../../template-component/ui/PropertyInputRender";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, Settings, Trash2 } from "lucide-react";
import { PropertyItem } from "@/types/component-config";
import { useTheme } from "@/context/ThemeContext";
import { useTemplateComponentSetting } from "../../template-component/context/TemplateComponentContext";

interface PropertyFieldRendererProps {
  property: PropertyItem;
  path: string;
  onRemove?: () => void;
  level?: number;
}

export const PropertyFieldRenderer: React.FC<PropertyFieldRendererProps> = ({
  property,
  path,
  onRemove,
  level = 0,
}) => {
  const { theme } = useTheme();
  const [isExpanded, setIsExpanded] = useState(property.expanded ?? true);
  const hasChildren = property.children && property.children.length > 0;
  const paddingLeft = level * 20;

  return (
    <div className="space-y-2">
      {/* Main Property Row */}
      <div
        className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
          theme === "dark"
            ? "bg-slate-900/50 border-slate-700 hover:border-slate-600"
            : "bg-slate-50 border-slate-300 hover:border-slate-400"
        }`}
        style={{ paddingLeft: `${paddingLeft + 12}px` }}
      >
        <div className="flex items-center gap-3 flex-1">
          {/* Expand/Collapse Button for properties with children */}
          {hasChildren && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 h-6 w-6"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </Button>
          )}

          {/* Property Info */}
          <div className="flex-1">
            <div className="grid grid-cols-[1fr_2fr] items-center gap-4">
              <div>
                <p
                  className={`font-mono text-sm ${
                    theme === "dark" ? "text-slate-100" : "text-slate-900"
                  }`}
                >
                  {property.name}
                </p>
                <p
                  className={`text-xs ${
                    theme === "dark" ? "text-slate-500" : "text-slate-500"
                  }`}
                >
                  {property.type}
                </p>
              </div>
              {property.type !== "object" && property.type !== "array" && (
                <PropertyInputRender
                  name={`${path}.value`}
                  type={property.type}
                  control={undefined as any}
                />
              )}
            </div>
          </div>
        </div>

        {/* Remove Button */}
        {onRemove && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onRemove}
            className="hover:bg-red-500/10 hover:text-red-400 ml-2"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Children Properties */}
      {hasChildren && isExpanded && (
        <div className="space-y-2">
          {property.children!.map((child, childIndex) => (
            <PropertyFieldRenderer
              key={child.id}
              property={child}
              path={`${path}.children.${childIndex}`}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};
