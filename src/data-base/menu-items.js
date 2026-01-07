
import {
  GridIcon,
  ListIcon,
} from "../icons/index";

export const navItems = [

  {
    name: "Mantenedores",
    icon: <ListIcon />,
    subItems: [
      { name: "Templates", path: "/admin/templates", pro: false },
      { name: "Compoenetes", path: "/admin/template-component", pro: false }
    ],
  },

];
