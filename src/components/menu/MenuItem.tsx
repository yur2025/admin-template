"use client";
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu";
import { ListItem } from "./ListItem";
import { CategoryMenu } from "@/interfaces";

import Link from "next/link";
interface Props {
  item: CategoryMenu;
}
export const MenuItem = ({ item }: Props) => {
  return (
    <NavigationMenuItem>
      {item.children && item.children.length > 0 ? (
        <>
          <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid gap-4 sm:w-[400px] md:w-[480px] md:grid-cols-2 lg:w-[520px] p-4">
              {item.children.map((child) => (
                <ListItem
                  href={child.href}
                  title={child.title}
                  key={child.id}
                  className="rounded-md hover:bg-violet-100 transition-colors"
                >
                  {child.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </>
      ) : (
        <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
          <Link href={item.href}>{item.title}</Link>
        </NavigationMenuLink>
      )}
    </NavigationMenuItem>
  );
};
