"use client";
import { User, ShoppingBag } from "lucide-react";
import { Button } from "../ui/button";
import { CartButton } from "./CartButton";
import Link from "next/link";

export const HeaderActios = () => {
  return (
    <div className="flex items-center gap-1 sm:gap-2">
      <Link href="/auth/login" className="mx-2">
        <Button variant="ghost" size="icon">
          <User className="h-5 w-5" />
          <span className="sr-only">Cuenta</span>
        </Button>
      </Link>

      <CartButton />
      <Button variant="ghost" size="icon" className="relative">
        <ShoppingBag className="h-5 w-5" />
        <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-primary rounded-full ring-2 ring-background" />
        <span className="sr-only">Carrito</span>
      </Button>
    </div>
  );
};
