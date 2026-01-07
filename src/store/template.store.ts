"use client";
import { arrayMove } from "@dnd-kit/sortable";
import {
  ComponentType,
  TemplateResponse,
} from "@/interfaces/template.prisma.interface";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { PropertyItem } from "@/types/component-config";
import { JsonValue } from "@prisma/client/runtime/client";

export interface ComponentConfig {
  id: string;
  label: string;
  icon: string;
  description: string;
}

export interface ThemeConfig {
  id: string;
  fontFamily: string;
  primaryColor: string;
  componentOrderHome: string[];
  templateSettings?: PropertyItem[];
}

interface TemplateState {
  theme: ThemeConfig;
  components: ComponentType[];
  selectedComponent: ComponentType | null;
  hasChanges: boolean;
}

interface TemplateActions {
  setThema: (thema: ThemeConfig) => void;
  setOrder: (orderComponents: string[]) => void;
  setComponents: (components: ComponentType[]) => void;
  reorderComponents: (newOrder: string[]) => void;
  moveComponent: (fromIndex: number, toIndex: number) => void;
  resetOrder: () => void;
  selectComponent: (component: ComponentType | null) => void;
  updateComponentSettings: (
    componentId: string,
    newSettings: PropertyItem[]
  ) => void;
  saveChanges: () => void;
  initializeTemplateData: (templateData: TemplateResponse) => void;
  reorderComponentsList: (oldIndex: number, newIndex: number) => void;
}

type TemplateStore = TemplateState & TemplateActions;

const COMPONENT_METADATA: Record<string, Omit<ComponentConfig, "id">> = {
  hero: {
    label: "Hero Banner",
    icon: "Image",
    description: "Carrusel principal con imágenes destacadas",
  },
  "quick-access-menu": {
    label: "Acceso Rápido",
    icon: "Grid3X3",
    description: "Menú de accesos directos",
  },
  categories: {
    label: "Categorías",
    icon: "LayoutGrid",
    description: "Grid de categorías de productos",
  },
  bestseller: {
    label: "Más Vendidos",
    icon: "TrendingUp",
    description: "Productos más populares",
  },
  banner: {
    label: "Banners Promo",
    icon: "Megaphone",
    description: "Banners promocionales",
  },
  products: {
    label: "Productos",
    icon: "ShoppingBag",
    description: "Listado de productos",
  },
  "banner-bottom": {
    label: "Banner Inferior",
    icon: "PanelBottom",
    description: "Banner de cierre de página",
  },
};

const initialOrder = [""];

const buildComponents = (order: string[]): ComponentConfig[] => {
  return order.map((id) => ({
    id,
    ...COMPONENT_METADATA[id],
  }));
};

export const useTemplateStore = create<TemplateStore>()(
  devtools(
    (set, get) => ({
      // State
      theme: {
        fontFamily: "Arial",
        primaryColor: "#3B82F6",
        componentOrderHome: [],
      },
      components: [],
      selectedComponent: null,
      hasChanges: false,

      reorderComponents: (newOrder: string[]) => {
        const componentMap = get().components.reduce((acc, comp) => {
          acc[comp.id] = comp;
          return acc;
        }, {} as Record<string, ComponentType>);

        const componentsReorder = newOrder
          .map((orderId) => componentMap[orderId])
          .filter((component) => component !== undefined);

        set({
          theme: { ...get().theme, componentOrderHome: newOrder },
          components: componentsReorder,
          hasChanges: true,
        });
      },

      moveComponent: (fromIndex: number, toIndex: number) => {
        const currentOrder = [...get().theme.componentOrderHome];
        const [removed] = currentOrder.splice(fromIndex, 1);
        currentOrder.splice(toIndex, 0, removed);
        get().reorderComponents(currentOrder);
      },

      resetOrder: () => {
        set({
          theme: { ...get().theme, componentOrderHome: initialOrder },
          // components: buildComponents(initialOrder),
          hasChanges: false,
          selectedComponent: null,
        });
      },

      selectComponent: (component: ComponentType | null) => {
        set({ selectedComponent: component });
      },

      updateComponentSettings: (
        componentId: string,
        newSettings: PropertyItem[]
      ) => {
        set((state) => {
          const updatedComponents = state.components.map((component) =>
            component.id === componentId
              ? {
                  ...component,
                  component_settings: newSettings as unknown as JsonValue,
                }
              : component
          );

          const updatedSelectedComponent =
            state.selectedComponent?.id === componentId
              ? {
                  ...state.selectedComponent,
                  component_settings: newSettings as unknown as JsonValue,
                }
              : state.selectedComponent;

          return {
            components: updatedComponents,
            selectedComponent: updatedSelectedComponent,
            hasChanges: true,
          };
        });
      },

      saveChanges: () => {
        set({ hasChanges: false });
      },
      setOrder: (orderComponents: string[]) => {
        set({
          theme: {
            ...get().theme,
            componentOrderHome: orderComponents,
          },
        });
      },
      setTheme: (theme: ThemeConfig) => {
        set({ theme: { ...theme } });
      },
      setComponents: (listComponents: ComponentType[]) => {
        const { componentOrderHome } = get().theme;

        const componentMap = listComponents.reduce((acc, comp) => {
          acc[comp.component] = comp;
          return acc;
        }, {} as Record<string, ComponentType>);

        const orderedAndFilteredList = componentOrderHome
          .map((orderName) => componentMap[orderName])
          .filter((component) => component !== undefined);

        set({ components: orderedAndFilteredList });
      },
      reorderComponentsList: (oldIndex, newIndex) => {
        set((state) => {
          const newComponents = arrayMove(state.components, oldIndex, newIndex);

          const newOrder = newComponents.map((c) => c.id);

          return {
            components: newComponents,
            theme: {
              ...state.theme,
              componentOrderHome: newOrder,
            },
            hasChanges: true,
          };
        });
      },
      initializeTemplateData: (templateData: TemplateResponse) => {
        if (!templateData) {
          return;
        }
        const initialTemplateConfig = Array.isArray(
          templateData.template_settings
        )
          ? (templateData.template_settings as any[]).map((item) => ({
              id: String(item.id),
              name: String(item.name),
              type: item.type, // Aquí deberías asegurar que coincida con PropertyType
              value: item.value,
            }))
          : [];
        const initialComponents = templateData.components || [];
        const initialOrder: string[] = Array.isArray(
          templateData.component_order
        )
          ? (templateData.component_order as string[])
          : initialComponents.map((c) => c.id);
        const componentMap = initialComponents.reduce((map, component) => {
          map[component.id] = component;
          return map;
        }, {} as Record<string, ComponentType>);

        const orderedComponents = initialOrder
          .map((componentId) => componentMap[componentId])
          .filter(
            (component): component is ComponentType => component !== undefined
          );

        set((state) => ({
          components: orderedComponents,
          theme: {
            ...state.theme,
            id: templateData.id,
            componentOrderHome: orderedComponents.map((c) => c.id),
            templateSettings: initialTemplateConfig,
          },
        }));
      },
    }),
    { name: "template-store" }
  )
);

// Selector hooks
export const useComponentOrder = () =>
  useTemplateStore((state) => state.theme.componentOrderHome);
export const useComponents = () =>
  useTemplateStore((state) => state.components);
export const useTheme = () => useTemplateStore((state) => state.theme);
export const useSelectedComponent = () =>
  useTemplateStore((state) => state.selectedComponent);
export const useHasChanges = () =>
  useTemplateStore((state) => state.hasChanges);
