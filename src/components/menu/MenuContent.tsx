import { NavigationMenuContent } from "@/components/ui/navigation-menu";
import { ListItem } from "./ListItem";
interface MenuContent {
  title: string;
  href: string;
  description: string;
}
interface MenuContentProps {
  components: MenuContent[];
}
export const MenuContent = ({ components }: MenuContentProps) => {
  return (
    <NavigationMenuContent>
      <ul className="grid gap-2 sm:w-[400px] md:w-[500px] md:grid-cols-2 lg:w-[600px]">
        {components.map((component) => (
          <ListItem
            key={component.title}
            title={component.title}
            href={component.href}
          >
            {component.description}
          </ListItem>
        ))}
      </ul>
    </NavigationMenuContent>
  );
};
