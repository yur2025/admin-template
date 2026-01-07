import { create } from "zustand";

type ViewMode = "list" | "create" | "edit";

interface TemplateStoreState {
  viewMode: ViewMode;
  selectedTemplateId: string | null;
  setViewMode: (mode: ViewMode) => void;
  setSelectedTemplateId: (id: string | null) => void;
  navigateToList: () => void;
  navigateToCreate: () => void;
  navigateToEdit: (id: string) => void;
}

export const useTemplateConfigStore = create<TemplateStoreState>((set) => ({
  viewMode: "list",
  selectedTemplateId: null,
  setViewMode: (mode) => set({ viewMode: mode }),
  setSelectedTemplateId: (id) => set({ selectedTemplateId: id }),
  navigateToList: () => set({ viewMode: "list", selectedTemplateId: null }),
  navigateToCreate: () => set({ viewMode: "create", selectedTemplateId: null }),
  navigateToEdit: (id) => set({ viewMode: "edit", selectedTemplateId: id }),
}));
