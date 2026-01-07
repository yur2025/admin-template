"use client";
import { updateTemplateOrder } from "@/actions/template/update-template-Order.action";
import {
  useTemplateStore,
  useHasChanges,
  useTheme,
} from "@/store/template.store";
import { RotateCcw, Settings, Save, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const TemplateHeader = () => {
  const resetOrder = useTemplateStore((state) => state.resetOrder);
  const hasChanges = useHasChanges();
  const theme = useTheme();
  const [isSaving, setIsSaving] = useState(false);
  const { id, componentOrderHome } = theme;

  const handleSave = async () => {
    setIsSaving(true);
    console.log({ theme });
    const resp = await updateTemplateOrder(id, componentOrderHome);
    console.log({ resp });

    setIsSaving(false);
    toast.success("Configuración guardada correctamente", {
      description: `${theme.componentOrderHome.length} componentes ordenados`,
    });
  };

  const handleReset = () => {
    resetOrder();
    toast.info("Orden restablecido", {
      description: "Se ha restaurado el orden original",
    });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border  backdrop-blur-sm dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <Settings className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">
                Editar Template
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                Configuración de componentes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
                         text-muted-foreground hover:text-foreground hover:bg-muted
                         transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">Restablecer</span>
            </button>

            <button
              onClick={handleSave}
              disabled={!hasChanges || isSaving}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                         transition-all duration-200
                         ${
                           hasChanges
                             ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                             : "bg-muted text-muted-foreground cursor-not-allowed"
                         }`}
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  <span className="hidden sm:inline">Guardando...</span>
                </>
              ) : hasChanges ? (
                <>
                  <Save className="w-4 h-4" />
                  <span className="hidden sm:inline">Guardar</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span className="hidden sm:inline">Guardado</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
