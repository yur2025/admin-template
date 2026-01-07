import { Control, Controller, FieldValues, FieldPath } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface ReusableSwitchProps<TFormValues extends FieldValues> {
  name: FieldPath<TFormValues>;
  control: Control<TFormValues>;
  label: string;
  description?: string;
}

export function SwitchComponent<TFormValues extends FieldValues>({
  name,
  control,
  label,
  description,
}: ReusableSwitchProps<TFormValues>) {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={false as any}
      render={({ field, fieldState: { error } }) => (
        <div className="flex items-center space-x-2">
          <div>
            <p className={`font-medium `}>{label}</p>

            {description && (
              <p className="text-xs text-gray-500 ">{description}</p>
            )}
          </div>

          <Switch
            id={name as string}
            checked={field.value}
            onCheckedChange={field.onChange}
            onBlur={field.onBlur}
            disabled={field.disabled}
          />

          {error && (
            <p className="text-red-500 text-xs mt-1 absolute bottom-[-20px]">
              {error.message}
            </p>
          )}
        </div>
      )}
    />
  );
}
