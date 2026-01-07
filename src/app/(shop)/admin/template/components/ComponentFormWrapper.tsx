import { zodResolver } from "@hookform/resolvers/zod";
import {
  useForm,
  useFieldArray,
  FormProvider,
  type SubmitHandler,
} from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  ComponentSettingsSchema,
  type ComponentSettingsForm,
} from "@/schemas/template-component/template-component.schema";
import { type PropertyItem } from "@/types/component-config";
import { useTemplateStore } from "@/store/template.store";
import { createUpdateTemplateComponent } from "@/actions/template-component/create-update-componente.action";
import { PropertyFieldRenderer } from "./PropertyFieldRenderer";

interface ComponentFormWrapperProps {
  initialProperties: PropertyItem[];
  componentName: string;
}

export const ComponentFormWrapper = ({
  initialProperties,
  componentName,
}: ComponentFormWrapperProps) => {
  const updateComponentSettings = useTemplateStore(
    (state) => state.updateComponentSettings
  );
  const selectedComponent = useTemplateStore(
    (state) => state.selectedComponent
  );
  const componentOrder = useTemplateStore(
    (state) => state.theme.componentOrderHome
  );

  const methods = useForm<ComponentSettingsForm>({
    resolver: zodResolver(ComponentSettingsSchema),
    defaultValues: {
      component_settings: initialProperties,
    },
    mode: "onChange",
  });

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
  } = methods;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "component_settings",
    keyName: "id",
  });

  const onSubmit: SubmitHandler<ComponentSettingsForm> = async (data) => {
    if (!selectedComponent) return;
    console.log("Datos a guardar:", data);
    try {
      // Calcular el orden del componente basado en la posición actual
      const componentOrderIndex = componentOrder.indexOf(selectedComponent.id);
      const componentOrderHome =
        componentOrderIndex >= 0 ? componentOrderIndex : 0;

      // Guardar en la base de datos
      await createUpdateTemplateComponent(
        {
          id: selectedComponent.id,
          component_settings: data.component_settings,
          id_template: selectedComponent.id_template,
          component: selectedComponent.component,
          component_order_home: componentOrderHome,
          status: selectedComponent.status,
        },
        null
      );

      // Actualizar el estado local
      updateComponentSettings(selectedComponent.id, data.component_settings);

      alert("¡Cambios guardados exitosamente en la base de datos!");
    } catch (error) {
      console.error("Error al guardar los cambios:", error);
      alert("Error al guardar los cambios. Ver consola para más detalles.");
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="h-full flex flex-col">
        <div className="flex-1 overflow-y-auto">
          <h4 className="text-sm font-medium text-foreground mb-3">
            Propiedades
          </h4>
          <div className="flex flex-col gap-3">
            {fields.map((field, index) => {
              const propMetadata = initialProperties[index];

              if (!propMetadata) return null;

              return (
                <PropertyFieldRenderer
                  key={field.id}
                  property={propMetadata}
                  path={`component_settings.${index}`}
                  onRemove={() => remove(index)}
                />
              );
            })}
          </div>
        </div>

        {/* Footer y Botón de Guardar */}
        <div className="mt-auto pt-4 border-t border-border sticky bottom-0 dark:bg-gray-900 backdrop-blur-sm">
          <Button
            type="submit" // Usar type="submit" para que handleSubmit lo capture
            disabled={!isDirty || isSubmitting}
            className="w-full"
          >
            {isSubmitting ? "Guardando..." : "Guardar Cambios"}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
