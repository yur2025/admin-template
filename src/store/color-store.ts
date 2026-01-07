import { create } from "zustand";

interface ColorStore {
  selectedColorClass: string;
  setColorClass: (newClass: string) => void;
}

export const useColorStore = create<ColorStore>((set) => ({
  selectedColorClass: "bg-blue-500",
  setColorClass: (newClass: string) => set({ selectedColorClass: newClass }),
}));
