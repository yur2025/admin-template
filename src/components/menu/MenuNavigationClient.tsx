"use client";

import * as React from "react";

import {
  NavigationMenu,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { CategoryMenu } from "@/interfaces";
import { MenuItem } from "./MenuItem";

interface Props {
  components: CategoryMenu[];
}

export function MenuNavigationClient({ components }: Props) {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const handler = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    setIsMobile(mediaQuery.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handler);
    } else {
      // For older browsers
      mediaQuery.addListener(handler);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handler);
      } else {
        mediaQuery.removeListener(handler);
      }
    };
  }, []);

  return (
    <NavigationMenu viewport={isMobile}>
      <NavigationMenuList className="justify-center gap-2 flex-wrap md:flex-nowrap">
        {components.map((item) => {
          if (item.children && item.children.length > 0) {
            return <MenuItem item={item} key={item.id} />;
          }
          return null;
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
