"use client";
import { Loader2 } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm transition-opacity duration-500">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner animado con gradiente sutil */}
        <div className="relative flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary opacity-20" />
          <Loader2 className="absolute h-12 w-12 animate-spin text-primary [animation-duration:1.5s]" />
        </div>

        {/* Texto con estilo Shadcn */}
        <div className="space-y-1 text-center">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Verificando acceso
          </h2>
          <p className="text-sm text-muted-foreground animate-pulse">
            Preparando tu espacio de trabajo...
          </p>
        </div>
      </div>
    </div>
  );
}
