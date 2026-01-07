"use client";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useEffect, useState } from "react";
import { DraggableItem } from "./DraggableItem";
import { useTemplateStore, useComponents } from "@/store/template.store";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Template, TemplateComponent } from "@/generated/prisma/client";
import {
  ComponentType,
  TemplateResponse,
} from "@/interfaces/template.prisma.interface";

interface Props {
  template: TemplateResponse;
}

export const DraggableList = ({ template }: Props) => {
  const reorderComponents = useTemplateStore(
    (state) => state.reorderComponentsList
  );

  const components = useComponents();

  const [activeItem, setActiveItem] = useState<ComponentType | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const item = components.find((c) => c.id === active.id);
    setActiveItem(item || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveItem(null);

    if (over && active.id !== over.id) {
      const oldIndex = components.findIndex((c) => c.id === active.id);
      const newIndex = components.findIndex((c) => c.id === over.id);

      reorderComponents(oldIndex, newIndex);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <ScrollArea className="h-[500px] pr-4">
        <SortableContext
          items={components.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3 pb-2">
            {components.map((component, index) => (
              <DraggableItem
                key={component.id}
                component={component}
                index={index}
              />
            ))}
          </div>
        </SortableContext>
      </ScrollArea>

      <DragOverlay>
        {activeItem && (
          <div className="p-4 bg-card rounded-lg border border-primary/30 drag-shadow">
            <div className="flex items-center gap-3">
              <span className="font-medium text-foreground">
                {activeItem.component}
              </span>
            </div>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
};
