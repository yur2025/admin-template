import type React from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SidebarProvider } from "@/context/SidebarContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { QueryProvider } from "@/providers/QueryProvider";
import { ToasterProvider } from "@/providers/ToasterProvider";
import { ShellProvider } from "@/context/ShellContext";

export const metadata: Metadata = {
  title: "GitPoint - Iniciar Sesión",
  description:
    "Sistema de gestión de repositorios Git - Inicia sesión para acceder a tus proyectos",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};
const _geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const _geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#7c3aed" },
    { media: "(prefers-color-scheme: dark)", color: "#9d5cff" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${_geist.variable} ${_geistMono.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground`}
      >
        <QueryProvider>
          <ShellProvider>
            <ThemeProvider>
              <SidebarProvider>
                {children}
                <ToasterProvider />
              </SidebarProvider>
            </ThemeProvider>
          </ShellProvider>
        </QueryProvider>

        <Analytics />
      </body>
    </html>
  );
}
