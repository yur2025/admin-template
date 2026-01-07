import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface SelectComponentProps<TFormValues extends FieldValues> {
  control: Control<TFormValues>;
  templates: { id: string; name: string }[];
  theme: "light" | "dark";
  inputBgClass: string;
  name: FieldPath<TFormValues>;
}

export function SelectComponent<TFormValues extends FieldValues>({
  name,
  control,
  templates,
  theme,
  inputBgClass,
}: SelectComponentProps<TFormValues>) {
  return (
    // 💡 USANDO EL COMPONENTE CONTROLLER
    <Controller
      name={name} // ⬅️ EL NOMBRE DEL CAMPO EN TU FORMULARIO
      control={control} // ⬅️ LA INSTANCIA DE CONTROL DE RHF
      rules={{ required: "Por favor, selecciona." }} // Opcional: reglas de validación
      render={({ field, fieldState: { error } }) => (
        <div className="flex flex-col">
          <Select
            // ⬅️ RHF MANEJA EL ESTADO Y EL CAMBIO
            value={field.value || ""} // Usar field.value. Si es null/undefined, usa ''
            onValueChange={field.onChange} // ⬅️ field.onChange actualiza RHF con el nuevo valor
          >
            <SelectTrigger
              onBlur={field.onBlur} // Opcional: Notifica a RHF cuando se pierde el foco (para touched/dirty)
              className={`${inputBgClass} w-full ${
                error ? "border-red-500" : ""
              }`}
            >
              <SelectValue placeholder="Selecciona" />
            </SelectTrigger>
            <SelectContent
              className={
                theme === "dark"
                  ? "bg-slate-900 border-slate-600"
                  : "bg-white border-slate-200"
              }
            >
              {templates.map((option) => (
                <SelectItem
                  key={option.id}
                  value={option.id}
                  className="text-foreground"
                >
                  {option.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {/* Muestra el error de validación de RHF */}
          {error && (
            <p className="text-red-500 text-sm mt-1">{error.message}</p>
          )}
        </div>
      )}
    />
  );
}
