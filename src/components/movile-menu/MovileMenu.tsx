import { siteConfig } from "@/config/side-data";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/sheet/Sheet";
import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

export const MovileMenu = () => {
  return (
    <div className="flex flex-row justify-center items-center">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="mr-2">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Menú</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[300px] sm:w-[400px] p-0">
          <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
          <div className="flex flex-col h-full bg-background">
            <div className="p-6 border-b">
              <Link href="/" className="flex items-center gap-2">
                <span className="font-serif text-2xl font-bold tracking-tighter">
                  GiftPoints
                </span>
              </Link>
            </div>
            <div className="flex-1 overflow-auto py-6 px-4">
              <nav className="flex flex-col gap-4">
                {siteConfig.navItems.map((item, index) => (
                  <div key={index} className="flex flex-col gap-2">
                    {item.items ? (
                      <>
                        <h4 className="font-medium text-muted-foreground mb-2 px-2">
                          {item.title}
                        </h4>
                        {item.items.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            href={subItem.href}
                            className="block px-2 py-1 text-lg hover:text-primary transition-colors"
                          >
                            {subItem.title}
                          </Link>
                        ))}
                      </>
                    ) : (
                      <Link
                        href={item.href || "#"}
                        className="block px-2 py-1 text-lg font-medium hover:text-primary transition-colors"
                      >
                        {item.title}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </SheetContent>
      </Sheet>
      <span>Categorias</span>
    </div>
  );
};
