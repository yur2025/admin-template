"use client";

// 1. React y Next.js
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

// 2. Librerías Externas (TanStack, React Hook Form, Zod, Icons)
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Save, Settings, Trash2 } from "lucide-react";
import { toast } from "sonner";

// 3. Tipos, Interfaces y Esquemas
import { Template } from "@/interfaces/template.interface";
import { TemplateType } from "@/generated/prisma/client";
import { PropertyType } from "@/types/component-config";
import { TemplateSchema } from "@/schemas/template-schema";

// 4. Componentes de UI (Atomic Design / Shadcn UI)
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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// 5. Componentes Compartidos y de Dominio
import { HeaderComponent } from "@/components/common/HeaderComponent";
import { SelectComponent } from "@/components/SelectComponent";
import { SwitchComponent } from "@/components/SwitchComponent";
import { ColorSelectorWidget } from "@/components/color/color-selector-widget";
import { PropertyInputRender } from "../../template-component/ui/PropertyInputRender";

// 6. Hooks y Contexto
import { useTheme } from "@/context/ThemeContext";
import { useThemeCT } from "../../template-component/hooks/useThemeCT";

// 7. Acciones de Servidor y Utilidades
import { createUpdateTemplate } from "@/actions/template/create-update-template.action";
import { PROPERTY_TYPES } from "@/data-base/types-input";

interface Props {
  typesTemplate: TemplateType[];
}
export const TemplateForm = ({ typesTemplate }: Props) => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [newPropertyName, setNewPropertyName] = useState("");
  const [newPropertyType, setNewPropertyType] = useState<PropertyType>("text");
  const [color, setColor] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const { inputBgClass, textColorClass } = useThemeCT({ theme });

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Template>({
    resolver: zodResolver(TemplateSchema),
    defaultValues: {
      name: "",
      description: "",
      typeId: "",

      template_settings: [],
      status: false,
    },
  });
  const { fields, append, remove } = useFieldArray({
    control,
    name: "template_settings",
  });

  const mutation = useMutation({
    mutationFn: createUpdateTemplate,
    onSuccess: (data) => {
      console.log("resp-mutation", { data });
      const templateId = data.data;
      queryClient.invalidateQueries({ queryKey: ["templates"] });
      reset();

      toast.success("✅ ¡Template creado con éxito!");
      router.push(`/admin/template-component`);
    },
    onError: (error) => {
      console.log("error-mutation", { error });
      // alert(error.message);
      const errorMessage = error.message || "Hubo un problema con el servidor";
      toast.error("Error al guardar", {
        description: errorMessage,
      });
    },
  });

  const onSubmit: SubmitHandler<Template> = async (data) => {
    mutation.mutate(data);
  };

  const handleAddProperty = () => {
    if (newPropertyName && newPropertyType) {
      const isDuplicate = fields.some(
        (field) => field.name === newPropertyName
      );
      if (isDuplicate) {
        alert("Esa propiedad ya existe.");
        return;
      }

      append({
        id: crypto.randomUUID(), // Generar un ID temporal
        name: newPropertyName,
        type: newPropertyType,
        value: "",
      });
      newPropertyType === "color" && setColor(true);
      setNewPropertyName("");
      setNewPropertyType("text");
    }
  };
  const handlerColor = (color: string) => {
    if (editingIndex !== null) {
      setValue(`template_settings.${editingIndex}.value`, color, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      });
      setEditingIndex(null);
    } else {
      const lastColorIndex = fields.findLastIndex(
        (field) => field.type === "color"
      );
      if (lastColorIndex !== -1) {
        setValue(`template_settings.${lastColorIndex}.value`, color, {
          shouldValidate: true,
          shouldDirty: true,
          shouldTouch: true,
        });
      }
    }
    setColor(false);
  };
  const handleSave = () => {
    console.log("guardar");
    handleSubmit(onSubmit)();
  };
  return (
    <>
      <HeaderComponent
        title="Configuración de Template"
        subTitle="Módulo de Administración"
      >
        <Button
          onClick={handleSave}
          size="lg"
          className="gap-2 shadow-sm"
          disabled={isSubmitting || mutation.isPending}
        >
          <Save className="w-4 h-4" />
          <span className="hidden sm:inline">Guardar</span>
        </Button>
      </HeaderComponent>

      <main className="  py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="dark:bg-gray-900">
              <CardHeader
                className={`border-b ${
                  theme === "dark" ? "border-slate-700" : "border-slate-200"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8  bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <Settings className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <CardTitle>Campos Estáticos</CardTitle>
                    <CardDescription>
                      Configuración base del template
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* Component Name Field */}

                <div className="space-y-2">
                  <Label htmlFor="name">
                    Nombre del Template <span className="text-red-400">*</span>
                  </Label>
                  <Input id="name" placeholder="" {...register("name")} />
                  {errors?.name && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="template-id" className={textColorClass}>
                    Plantilla
                  </Label>
                  <div>
                    <SelectComponent<Template>
                      name="typeId"
                      control={control}
                      templates={typesTemplate}
                      theme={theme}
                      inputBgClass="bg-white"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="descripcion">
                    Descripción del Template{" "}
                    <span className="text-red-400">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    placeholder=""
                    {...register("description")}
                  />
                  {errors?.description && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.description.message}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Show in Home Toggle */}
                  <div
                    className={`flex items-center justify-between p-4 rounded-lg ${
                      theme === "dark"
                        ? "bg-slate-900/50 border-slate-700"
                        : "bg-slate-100 border-slate-200"
                    } border`}
                  >
                    <SwitchComponent<Template>
                      name="status" // ⬅️ Nombre del campo
                      control={control}
                      label="Estatus del template"
                      description="Estado activo o inactivo del template"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
            {/* Dynamic Properties Section */}
            <Card className="dark:bg-gray-900">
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
                <div
                  className={`p-4 rounded-lg border-2 border-dashed border-blue-500/30 ${
                    theme === "dark" ? "bg-blue-500/5" : "bg-blue-50"
                  }`}
                >
                  <p
                    className={`text-sm font-semibold ${
                      theme === "dark" ? "text-blue-400" : "text-blue-600"
                    } mb-4`}
                  >
                    Agregar nueva propiedad
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Input
                      placeholder="nombre-propiedad"
                      value={newPropertyName}
                      onChange={(e) => setNewPropertyName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault(); // Opcional: Evita el comportamiento por defecto (ej. envío de formulario)
                          handleAddProperty();
                        }
                      }}
                      className={inputBgClass}
                    />

                    <Select
                      value={newPropertyType}
                      onValueChange={(value: any) => setNewPropertyType(value)}
                    >
                      <SelectTrigger
                        className={`${inputBgClass} w-full sm:w-32`}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent
                        className={
                          theme === "dark"
                            ? "bg-slate-900 border-slate-600"
                            : "bg-white border-slate-200"
                        }
                      >
                        {PROPERTY_TYPES.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Button
                      onClick={handleAddProperty}
                      className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Agregar
                    </Button>
                  </div>
                  {errors?.template_settings && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.template_settings.message}
                    </p>
                  )}
                </div>

                {/* Properties List */}
                {fields.length === 0 ? (
                  <div className="text-center py-8">
                    <p
                      className={
                        theme === "dark" ? "text-slate-400" : "text-slate-600"
                      }
                    >
                      No hay propiedades configuradas
                    </p>
                    <p
                      className={`text-sm ${
                        theme === "dark" ? "text-slate-500" : "text-slate-500"
                      }`}
                    >
                      Agrega la primera propiedad arriba
                    </p>
                  </div>
                ) : (
                  <div
                    ref={scrollRef}
                    className="space-y-2 max-h-[300px] overflow-y-auto pr-2"
                  >
                    {fields.map((prop, index) => (
                      <div
                        key={prop.id}
                        className={`flex items-center justify-between p-3 rounded-lg ${
                          theme === "dark"
                            ? "bg-slate-900/50 border-slate-700 hover:border-slate-600"
                            : "bg-slate-50 border-slate-300 hover:border-slate-400"
                        } border transition-colors`}
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div
                            className={`w-8 h-8 ${
                              theme === "dark" ? "bg-slate-700" : "bg-slate-300"
                            } rounded flex items-center justify-center`}
                          >
                            <span
                              className={`text-xs font-semibold ${
                                theme === "dark"
                                  ? "text-slate-300"
                                  : "text-slate-700"
                              }`}
                            >
                              {prop.type.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p
                              className={`font-mono text-sm ${
                                theme === "dark"
                                  ? "text-slate-100"
                                  : "text-slate-900"
                              }`}
                            >
                              {prop.name}
                            </p>
                            <p
                              className={`text-xs ${
                                theme === "dark"
                                  ? "text-slate-500"
                                  : "text-slate-500"
                              }`}
                            >
                              {prop.type}
                            </p>
                          </div>
                          <PropertyInputRender
                            name={`template_settings.${index}.value`}
                            type={prop.type}
                            inputBgClass={""}
                            control={control}
                          />
                        </div>
                        <div className="flex gap-1">
                          {prop.type === "color" && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setEditingIndex(index);
                                setColor(true);
                              }}
                              className="hover:bg-blue-500/10 hover:text-blue-400"
                            >
                              <Settings className="w-4 h-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => remove(index)}
                            className="hover:bg-red-500/10 hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            {color && (
              <ColorSelectorWidget onColorChange={(c) => handlerColor(c)} />
            )}
          </div>
        </div>
      </main>
    </>
  );
};
