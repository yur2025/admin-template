"use client";
import { useTheme } from "@/store/template.store";
import { Palette } from "lucide-react";
import { DetailTemplateItem } from "./DetailTemplateItem";

export const DetailTemplate = () => {
  const template = useTheme();
  return (
    <div className="mb-8 p-4 rounded-xl border border-border bg-card dark:bg-gray-900">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Palette className="w-4 h-4 text-primary" />
        </div>
        <h2 className="text-base font-semibold text-foreground">
          Detalles del Template
        </h2>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <DetailTemplateItem />

        <div className="p-3 rounded-lg bg-muted/50">
          <p className="text-xs text-muted-foreground mb-1">Componentes</p>
          <p className="text-sm font-medium text-foreground">
            {template.componentOrderHome.length} activos
          </p>
        </div>
      </div>
    </div>
  );
};
