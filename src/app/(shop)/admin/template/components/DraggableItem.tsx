"use client";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  Image,
  Grid3X3,
  LayoutGrid,
  TrendingUp,
  Megaphone,
  ShoppingBag,
  PanelBottom,
  Eye,
} from "lucide-react";

import { useTemplateStore } from "@/store/template.store";
import { ComponentType } from "@/interfaces/template.prisma.interface";

interface DraggableItemProps {
  component: ComponentType;
  index: number;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Image,
  Grid3X3,
  LayoutGrid,
  TrendingUp,
  Megaphone,
  ShoppingBag,
  PanelBottom,
};

export const DraggableItem = ({ component, index }: DraggableItemProps) => {
  const selectComponent = useTemplateStore((state) => state.selectComponent);
  const selectedComponent = useTemplateStore(
    (state) => state.selectedComponent
  );
  const isSelected = selectedComponent?.id === component.id;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: component.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const IconComponent = iconMap[0] || Image;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        group flex items-center gap-4 p-4 dark:bg-gray-900 rounded-lg border
        transition-all duration-200 ease-out cursor-grab active:cursor-grabbing touch-none
        ${
          isDragging
            ? "drag-shadow scale-[1.02] border-primary/30 z-50"
            : isSelected
            ? "border-primary/50 bg-primary/5 card-shadow-hover"
            : "border-border card-shadow hover:card-shadow-hover hover:border-muted-foreground/20"
        }
      `}
    >
      {/* Drag Handle Icon */}
      <div className="flex-shrink-0 text-muted-foreground/40 group-hover:text-muted-foreground/70 transition-colors">
        <GripVertical className="w-5 h-5" />
      </div>

      {/* Index Badge */}
      <span
        className="flex-shrink-0 w-7 h-7 flex items-center justify-center 
                       rounded-full bg-primary/20 text-primary text-sm font-medium"
      >
        {index + 1}
      </span>

      {/* Icon */}
      <div
        className="flex-shrink-0 w-10 h-10 flex items-center justify-center 
                      rounded-lg bg-primary/10 text-primary"
      >
        <IconComponent className="w-5 h-5" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-foreground truncate">
          {component.component}
        </h3>
        <p className="text-sm text-muted-foreground truncate">
          {component.status}
        </p>
      </div>

      {/* View Details Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          selectComponent(isSelected ? null : component);
        }}
        className={`flex-shrink-0 p-2 rounded-lg transition-all duration-200
          ${
            isSelected
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-primary hover:bg-primary/10"
          }`}
        aria-label="Ver detalles"
      >
        <Eye className="w-4 h-4" />
      </button>
    </div>
  );
};
