"use client";
import { X, Image, Info } from "lucide-react";
import { useSelectedComponent, useTemplateStore } from "@/store/template.store";
import { safeJsonToPropertyItems } from "@/utils/transform";
import { ComponentFormWrapper } from "./ComponentFormWrapper"; // Importamos el nuevo componente

export const ComponentDetails = () => {
  const selectedComponent = useSelectedComponent();
  const selectComponent = useTemplateStore((state) => state.selectComponent);

  if (!selectedComponent) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-6">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <Info className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">
          Selecciona un componente
        </h3>
        <p className="text-sm text-muted-foreground max-w-[200px]">
          Haz clic en el ícono de ojo de cualquier componente para ver sus
          detalles
        </p>
      </div>
    );
  }

  const initialProperties = safeJsonToPropertyItems(
    selectedComponent.component_settings
  );

  const IconComponent = Image;

  return (
    <div className="h-full flex flex-col animate-fade-in">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <IconComponent className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {selectedComponent.component}
            </h3>
          </div>
        </div>
        <button
          onClick={() => selectComponent(null)}
          className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          aria-label="Cerrar detalles"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <ComponentFormWrapper
        key={selectedComponent.id}
        initialProperties={initialProperties}
        componentName={selectedComponent.component}
      />
    </div>
  );
};
