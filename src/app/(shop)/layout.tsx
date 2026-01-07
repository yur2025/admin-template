import type React from "react";
import type { Metadata } from "next";
import { HeaderWrapper } from "@/components/header/HeaderWrapper";
import "../globals.css";
import AppHeader from "@/layout/AppHeader";

export const metadata: Metadata = {
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main>
      {/* <HeaderWrapper /> */}

      {children}
    </main>
  );
}
