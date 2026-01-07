import React from "react";
import { ChevronDownIcon } from "../../icons/index";
import { useMenuStore } from "@/store/menu.store";
import { NavItem } from "@/interfaces/ui.interface";

interface MenuItemProps {
  nav: NavItem;
  index: number;
  menuType: string;
}

export const ButtonMenu: React.FC<MenuItemProps> = ({
  nav,
  index,
  menuType,
}) => {
  const {
    isExpanded,
    isHovered,
    isMobileOpen,
    openSubmenu,
    handleSubmenuToggle,
  } = useMenuStore();

  const isActive =
    openSubmenu?.type === menuType && openSubmenu?.index === index;

  const buttonClasses = [
    "menu-item",
    "group",
    "cursor-pointer",
    isActive ? "menu-item-active" : "menu-item-inactive",
    !isExpanded && !isHovered ? "lg:justify-center" : "lg:justify-start",
  ].join(" ");

  const iconClasses = isActive
    ? "menu-item-icon-active"
    : "menu-item-icon-inactive";
  const chevronClasses = [
    "ml-auto w-5 h-5 transition-transform duration-200",
    isActive ? "rotate-180 text-brand-500" : "",
  ].join(" ");

  const showTextAndChevron = isExpanded || isHovered || isMobileOpen;

  return (
    <button
      onClick={() => handleSubmenuToggle(index, menuType)}
      className={buttonClasses}
    >
      {/* Icono */}
      <span className={iconClasses}>{nav.icon}</span>

      {/* Texto del Menú */}
      {showTextAndChevron && (
        <span className={`menu-item-text`}>{nav.name}</span>
      )}

      {/* Flecha Indicadora de Submenú */}
      {showTextAndChevron && <ChevronDownIcon className={chevronClasses} />}
    </button>
  );
};
