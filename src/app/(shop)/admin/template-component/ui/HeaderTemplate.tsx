"use client";
import { Settings, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useThemeCT } from "../hooks/useThemeCT";
import { useComponentTemplate } from "../hooks/useComponentTemplate";
import { useTheme } from "@/context/ThemeContext";

export const HeaderTemplate = () => {
  const { theme } = useTheme();
  const { toggleTheme } = useComponentTemplate();
  const { headerBgClass } = useThemeCT({ theme });

  return (
    <header
      className={`border-b ${headerBgClass} backdrop-blur-sm sticky top-0 z-50`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10  from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
            <Settings className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1
              className={`text-xl font-bold ${
                theme === "dark" ? "text-white" : "text-slate-900"
              }`}
            >
              Configuración de Componentes
            </h1>
            <p
              className={theme === "dark" ? "text-slate-400" : "text-slate-500"}
            >
              Módulo de Administración
            </p>
          </div>
        </div>
        <div className="flex gap-3 items-center">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleTheme}
            className={
              theme === "dark"
                ? "border-slate-600 hover:bg-slate-700"
                : "border-slate-300 hover:bg-slate-100"
            }
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 mr-2" />
            ) : (
              <Moon className="w-4 h-4 mr-2" />
            )}
            {theme === "dark" ? "Light" : "Dark"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className={
              theme === "dark"
                ? "border-slate-600 hover:bg-slate-700"
                : "border-slate-300 hover:bg-slate-100"
            }
          >
            Cancelar
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            Guardar Componente
          </Button>
        </div>
      </div>
    </header>
  );
};
