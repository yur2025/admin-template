"use client";

// 1. React y Next.js
import { useRouter } from "next/navigation";

// 2. Librerías Externas (TanStack, React Hook Form, Sonner)
import { FormProvider, SubmitHandler } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Trash2, Settings, Save } from "lucide-react";

// 3. Tipos e Interfaces (incluyendo Prisma)
import { Template } from "@/generated/prisma/client";
import { TemplateComponent } from "@/interfaces/template.component.interface";

// 4. Componentes de UI (Base/Design System)
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// 5. Componentes Comunes y Custom
import { HeaderComponent } from "@/components/common/HeaderComponent";
import { SelectComponent } from "@/components/SelectComponent";
import { SwitchComponent } from "@/components/SwitchComponent";
import { ColorSelectorWidget } from "@/components/color/color-selector-widget";
import { DynamicJsonEditor } from "./DynamicJson";
import { AddProperty } from "./AddProperty";
import { PropertyList } from "./PropertyList";

// 6. Hooks y Contextos
import { useTheme } from "@/context/ThemeContext";
import { useShell } from "@/context/ShellContext";
import { useTemplateComponentSetting } from "../context/TemplateComponentContext";
import { useThemeCT } from "../hooks/useThemeCT";

// 7. Acciones de Servidor y Utilidades
import { createUpdateTemplateComponent } from "@/actions/template-component/create-update-componente.action";
import { CookieStorage } from "@/lib/CookieStorage";

interface Props {
  templateData: Template[];
}
export const HomeTemplateComponent = ({ templateData }: Props) => {
  const router = useRouter();
  const { theme } = useTheme();
  const {
    methods,
    fields,
    toggleTheme,
    errors,
    color,
    setColor,
    editingIndex,
    setEditingIndex,
    trigger,
  } = useTemplateComponentSetting();
  const { cardBgClass, inputBgClass, textColorClass } = useThemeCT({ theme });
  const { mediator } = useShell();

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (formData: TemplateComponent) => {
      // Obtenemos el token justo antes de enviar
      const storage = new CookieStorage();
      const token_ = await storage.get("mfe_token");
      const token =
        "eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICJGQ1RlXzlCeHhKRm12NkxDd1RRSEk2LS1MLWhzQmJpNjdlMTM1LVdSaDJrIn0.eyJleHAiOjE3Njc3MTM5NzIsImlhdCI6MTc2NzcxMDM3MiwianRpIjoib25ydHJvOjUxOTM5MDJmLTY3MjMtZmMyZi0yN2UxLWI4NzE0OWFlYmJmMSIsImlzcyI6Imh0dHA6Ly8xMzYuMjQ4LjI0MS4xNDk6ODExOC9yZWFsbXMvYWRtaW4tc3lzdGVtIiwiYXVkIjoiYWNjb3VudCIsInN1YiI6ImI0MWUxM2M4LTVhMDYtNGY2ZC1iZDViLTQ5YzIwNTljODc5NyIsInR5cCI6IkJlYXJlciIsImF6cCI6ImFkbWluLXNlcnZpY2VzIiwic2lkIjoiNTYyMjcwZDEtOTZhOS0wYjZkLTNjYmItNzQxYmJiYjc2ZTc2IiwiYWNyIjoiMSIsImFsbG93ZWQtb3JpZ2lucyI6WyJodHRwOi8vb3JhY2xlbGludXgtZnJvbnQtbGFiLTM6MzAwMCJdLCJyZWFsbV9hY2Nlc3MiOnsicm9sZXMiOlsibWFuYWdlciIsImRlZmF1bHQtcm9sZXMtYWRtaW4tc3lzdGVtIiwib2ZmbGluZV9hY2Nlc3MiLCJhZG1pbiIsInVtYV9hdXRob3JpemF0aW9uIl19LCJyZXNvdXJjZV9hY2Nlc3MiOnsiYWNjb3VudCI6eyJyb2xlcyI6WyJtYW5hZ2UtYWNjb3VudCIsIm1hbmFnZS1hY2NvdW50LWxpbmtzIiwidmlldy1wcm9maWxlIl19LCJhZG1pbi1zZXJ2aWNlcyI6eyJyb2xlcyI6WyJ1c3Vhcmlvczp3cml0ZSIsInVzdWFyaW9zOnJlYWQiXX19LCJzY29wZSI6ImVtYWlsIHByb2ZpbGUiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwibmFtZSI6Ik1hbmFnZXIgUGxhdGFmb3JtIiwicHJlZmVycmVkX3VzZXJuYW1lIjoibWFuYWdlciIsImdpdmVuX25hbWUiOiJNYW5hZ2VyIiwiZmFtaWx5X25hbWUiOiJQbGF0YWZvcm0iLCJlbWFpbCI6Im1hbmFnZXJAZXhhbXBsZS5jb20ifQ.QSHAGaWh2vjfiiYz5j3TcmvaCVSuZ3NN0-cI0bM1yiflu6UXj-DXhHgIuEd5jiVf3y65NqeiUSxApLK0FewjctC9RWKMYP9hyM7TLSJtPpbavShIp1Wb7VMx5CpiRHr0e4sio5jo4JdmSkyEsH2a0o9IhNYNSWDIJIFpAG7EGqkQWjUf2xcs6vDG409VEhI3GeHZtQfprkbu3qdU0wgfBRBVRXIXp9-5fsfIqxLJlUDrQg9nq4DuGkeHqjpModM0RuMBKWg0e4P4VRSyQEpDvAGyBhWNs_aq-9yfTyRn8DpPdxwDp42-Tt3cPNenifgvOEMeZZcl1zTDPUGssGdTTA";
      return createUpdateTemplateComponent(formData, token);
    },
    onSuccess: (data) => {
      const templateId = data.data;
      queryClient.invalidateQueries({ queryKey: ["templateComponents"] });
      methods.reset();
      console.log("guardando detalle3", { form: methods.formState });
      toast.success("✅ ¡Template creado con éxito!");
      router.push(`/admin/template/${templateId}`);
    },
    onError: (error) => {
      console.error("🚫 Error al crear componente:", error);
      if (error.message === "UNAUTHORIZED_SERVER_SIDE") {
        console.warn(
          "Sesión expirada en el servidor. Solicitando token al Padre..."
        );

        // 2. Disparamos el Mediator (Aquí SI existe window)
        mediator.send("REQUEST_TOKEN", { source: "template-admin" });

        // 3. Informamos al usuario
        toast.info(
          "Tu sesión ha expirado. Estamos actualizándola, por favor intenta guardar de nuevo."
        );
        return;
      }
      const errorMessage =
        error.message || "🚫 Error desconocido al crear el template.";
      toast.error(errorMessage);
    },
  });
  const onSubmit: SubmitHandler<TemplateComponent> = async (data) => {
    mutation.mutate(data);
  };
  const onError = () => {
    console.log({ errors });
  };
  const handleSave = async () => {
    methods.handleSubmit(onSubmit, onError)();
  };
  const handlerColor = async (color: string) => {
    if (editingIndex !== null) {
      methods.setValue(editingIndex as any, color);
      setEditingIndex(null);
    } else {
      const lastColorIndex = fields.findLastIndex(
        (field) => field.type === "color"
      );
      if (lastColorIndex !== -1) {
        methods.setValue(`component_settings.${lastColorIndex}.value`, color);
      }
    }
    if (editingIndex) {
      await trigger(editingIndex as any); // Aquí ya no debería dar error
    }
    setColor(false);
  };
  return (
    <div className={` `}>
      {/* Header */}
      <HeaderComponent
        title="Configuración de Componentes"
        subTitle="Módulo de Administración"
      >
        <div className="flex gap-3 items-center">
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
          <Button
            type="button"
            onClick={handleSave}
            disabled={methods.formState.isSubmitting || mutation.isPending}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700"
          >
            {mutation.isPending ? (
              <>
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                <span className="hidden sm:inline">Guardando...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span className="hidden sm:inline">Guardar</span>
              </>
            )}
          </Button>
        </div>
      </HeaderComponent>

      {/* Main Content */}
      <FormProvider {...methods}>
        <main className=" px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Configuration Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Static Fields Section */}
              <Card className={cardBgClass}>
                <CardHeader
                  className={`border-b ${
                    theme === "dark" ? "border-slate-700" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <Settings className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <CardTitle
                        className={
                          theme === "dark" ? "text-white" : "text-slate-900"
                        }
                      >
                        Campos Estáticos
                      </CardTitle>
                      <CardDescription
                        className={
                          theme === "dark" ? "text-slate-400" : "text-slate-600"
                        }
                      >
                        Configuración base del componente
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="template-id" className={textColorClass}>
                      Plantilla
                    </Label>
                    <div>
                      <SelectComponent<TemplateComponent>
                        name="id_template"
                        control={methods.control}
                        templates={templateData}
                        theme="light"
                        inputBgClass="bg-white"
                      />
                    </div>
                  </div>

                  {/* Component Name Field */}
                  <div className="space-y-2">
                    <Label htmlFor="component-name" className={textColorClass}>
                      Nombre del Componente{" "}
                      <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="component-name"
                      placeholder="ej: banner-bottom, hero-section"
                      {...methods.register("component")}
                      className={inputBgClass}
                    />
                    {errors?.component && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.component.message}
                      </p>
                    )}
                  </div>

                  {/* Toggle Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Show in Home Toggle */}
                    <div
                      className={`flex items-center justify-between p-4 rounded-lg ${
                        theme === "dark"
                          ? "bg-slate-900/50 border-slate-700"
                          : "bg-slate-100 border-slate-200"
                      } border`}
                    >
                      <SwitchComponent<TemplateComponent>
                        name="status" // ⬅️ Nombre del campo
                        control={methods.control}
                        label="Mostrar en Home"
                        description="Control la visibilidad en la página principal"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Dynamic Properties Section */}
              <Card className={cardBgClass}>
                <CardHeader
                  className={`border-b ${
                    theme === "dark" ? "border-slate-700" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <Plus className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <CardTitle
                        className={
                          theme === "dark" ? "text-white" : "text-slate-900"
                        }
                      >
                        Configuración de Propiedades
                      </CardTitle>
                      <CardDescription
                        className={
                          theme === "dark" ? "text-slate-400" : "text-slate-600"
                        }
                      >
                        JSON Dinámico
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  {/* Add Property Form */}
                  <AddProperty />

                  {/* Properties List */}
                  <PropertyList />
                </CardContent>
              </Card>
            </div>

            {/* Right Column - JSON Preview */}

            <div className="space-y-6">
              {color && (
                <ColorSelectorWidget onColorChange={(c) => handlerColor(c)} />
              )}

              <Card className={`${cardBgClass} sticky top-24 h-fit`}>
                <CardHeader
                  className={`border-b ${
                    theme === "dark" ? "border-slate-700" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle
                        className={`${
                          theme === "dark" ? "text-white" : "text-slate-900"
                        } flex items-center gap-2`}
                      >
                        <span className="text-blue-400">&lt;/&gt;</span>
                        JSON en tiempo real
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <DynamicJsonEditor
                    inputBgClass={"text-xs font-mono overflow-auto max-h-96"}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </FormProvider>
    </div>
  );
};
