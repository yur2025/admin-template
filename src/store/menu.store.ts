import { create } from "zustand";
export interface OpenSubmenu {
  index: number;
  type: string;
}
interface MenuState {
  isExpanded: boolean;
  isHovered: boolean;
  isMobileOpen: boolean;
  openSubmenu?: OpenSubmenu | null;

  toggleExpansion: () => void;
  setIsHovered: (hovering: boolean) => void;
  toggleMobileMenu: () => void;
  handleSubmenuToggle: (index: number, menuType: string) => void;
}
export const useMenuStore = create<MenuState>()((set) => ({
  // 1. Estado de la barra lateral (Desktop)
  isExpanded: true, // O false, según tu estado inicial preferido
  isHovered: false,

  // 2. Estado de la barra lateral (Mobile)
  isMobileOpen: false,

  // 3. Estado de submenú activo (Opcional, si afecta a otros componentes)
  openSubmenu: null, // { index: number, type: string } | null

  // --- ACCIONES ---

  // Toggle de expansión (principalmente para el botón de la hamburguesa/flecha)
  toggleExpansion: () => set((state) => ({ isExpanded: !state.isExpanded })),

  // Hover (manejo de mouse enter/leave)
  setIsHovered: (hovering) => set({ isHovered: hovering }),

  // Toggle de menú móvil
  toggleMobileMenu: () =>
    set((state) => ({ isMobileOpen: !state.isMobileOpen })),

  // Toggle del submenú
  handleSubmenuToggle: (index, menuType) =>
    set((state) => {
      const isCurrentlyOpen =
        state.openSubmenu?.index === index &&
        state.openSubmenu?.type === menuType;

      return {
        openSubmenu: isCurrentlyOpen ? null : { index, type: menuType },
      };
    }),
}));
