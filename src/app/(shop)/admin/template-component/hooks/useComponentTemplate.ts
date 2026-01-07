import { TemplateComponent } from "@/interfaces/template.component.interface";
import { TemplateComponentInputSchema } from "@/schemas/template-component/template-component.schema";
import { PropertyItem, PropertyType } from "@/types/component-config";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useRef, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
type HandleAddPropertyFn = (
  id?: string,
  overrideName?: string,
  overrideType?: PropertyType,
  namePath?: string
) => void;
export const useComponentTemplate = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [newPropertyName, setNewPropertyName] = useState("");
  const [newPropertyType, setNewPropertyType] = useState<PropertyType>("text");
  const [color, setColor] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null | string>(
    null
  );
  const scrollRef = useRef<HTMLDivElement>(null);

  const methods = useForm<TemplateComponent>({
    resolver: zodResolver(TemplateComponentInputSchema),
    defaultValues: {
      id: "",
      id_template: "",
      component: "",
      component_order_home: 0,
      component_settings: [],
      status: false,
    },
  });

  const {
    control,
    register,
    getValues,
    setValue,
    trigger,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = methods;
  const { fields, append, remove, update, replace } = useFieldArray({
    control,
    name: "component_settings",
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    console.log("Fields updated: ", fields);
  }, [fields]);

  const handleAddProperty: HandleAddPropertyFn = async (
    parentId?: string,
    overrideName?: string,
    overrideType?: PropertyType,
    namePath?: string
  ) => {
    const nameToAdd = overrideName || newPropertyName;
    const typeToAdd = overrideType || newPropertyType;
    const allValues = fields;
    if (nameToAdd.trim() && typeToAdd) {
      const isDuplicate = fields.some((field) => field.name === nameToAdd);
      if (isDuplicate && !parentId) {
        alert("Esa propiedad ya existe.");
        return;
      }
      const newProp: PropertyItem = {
        id: crypto.randomUUID(),
        name: nameToAdd,
        type: typeToAdd,
        value: "",
        children: ["object", "array"].includes(typeToAdd) ? [] : undefined,
        expanded: false,
      };

      if (parentId) {
        const addToChild = (list: any[]): PropertyItem[] => {
          return list.map((item) => {
            if (item.id === parentId) {
              return {
                ...item,
                children: [...(item.children || []), newProp],
              };
            }
            if (item.children) {
              return { ...item, children: addToChild(item.children) };
            }
            return item;
          });
        };
        const updatedTree = addToChild(allValues);

        replace(updatedTree);
        if (namePath) {
          // Un pequeño timeout asegura que el renderizado de 'replace' haya comenzado
          setTimeout(() => trigger(namePath as any), 0);
        }
      } else {
        // Agregar a la raíz
        append(newProp);
      }

      typeToAdd === "color" && setColor(true);
      setNewPropertyName("");
      setNewPropertyType("text");
    }
  };
  const handleRemoveProperty = (
    id: string,
    parentId?: string,
    parentPath?: string
  ) => {
    const allValues = fields;
    if (parentId) {
      const updatedTree = removeNestedProperty(allValues, id, parentId);
      replace(updatedTree);
      if (parentPath) setTimeout(() => trigger(parentPath as any), 0);
    } else {
      remove(fields.findIndex((f) => f.id === id));
    }
  };

  const removeNestedProperty = (
    props: PropertyItem[],
    id: string,
    parentId: string
  ): PropertyItem[] => {
    return props.map((prop) => {
      if (prop.id === parentId) {
        return {
          ...prop,
          children: prop.children?.filter((c) => c.id !== id),
        };
      }
      if (prop.children) {
        return {
          ...prop,
          children: removeNestedProperty(prop.children, id, parentId),
        };
      }
      return prop;
    });
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    if (typeof document !== "undefined") {
      if (newTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };
  return {
    theme,
    newPropertyName,
    setNewPropertyName,
    newPropertyType,
    setNewPropertyType,
    scrollRef,
    methods,
    fields,
    control,
    register,
    remove,
    handleAddProperty,
    toggleTheme,
    errors,
    color,
    setColor,
    editingIndex,
    setEditingIndex,
    isSubmitting,
    isSubmitSuccessful,
    update,
    replace,
    handleRemoveProperty,
    trigger,
  };
};
