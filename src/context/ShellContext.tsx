"use client";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { CookieStorage } from "@/lib/CookieStorage";
import { MessageMediator } from "@/services/auth/MessageMediator";
import { ShellState } from "@/types/shell";
import { navItems } from "@/data-base/menu-items";

const ShellContext = createContext<
  | {
      state: ShellState;
      sendMenu: (menu: any) => void;
      mediator: MessageMediator;
    }
  | undefined
>(undefined);

export function ShellProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ShellState>({
    user: null,
    theme: "light",
    isReady: false,
  });

  // Instanciamos nuestras clases SOLID
  const storage = useMemo(() => new CookieStorage(), []);
  const mediator = useMemo(
    () => new MessageMediator(storage, process.env.NEXT_PUBLIC_SHELL_URL!),
    [storage]
  );
  const sendMenu = useCallback(
    (menuItems: any[]) => {
      // El documento pide el tipo 'MICROFRONTEND_MENU' y una fuente 'source'
      mediator.send("MICROFRONTEND_MENU", {
        source: "admin-user", // Identificador que pide el documento
        items: menuItems,
      });
    },
    [mediator]
  );

  useEffect(() => {
    console.log("[MFE] ShellProvider montado");
    // 1. Iniciamos el mediador (él se encarga de los eventListeners)
    mediator.listen();

    // 2. Reaccionamos al evento personalizado que lanza el mediador
    const onTokenReceived = (event: any) => {
      const { user, theme } = event.detail;
      console.log("[MFE] Token procesado, datos de usuario recibidos:", {
        event,
      });
      setState({
        user: user,
        theme: theme || "light",
        isReady: true,
      });

      // 3. Notificar al padre (vía mediador) que ya procesamos todo
      sendMenu(navItems[0].subItems); // Enviamos el menú
      mediator.send("MFE_AUTH_SUCCESSFUL", { source: "template-admin" });
    };

    window.addEventListener("tokenReceived", onTokenReceived);

    return () => {
      mediator.destroy();
      window.removeEventListener("tokenReceived", onTokenReceived);
    };
  }, [mediator, sendMenu]);

  return (
    <ShellContext.Provider
      value={{
        state,
        sendMenu,
        mediator,
      }}
    >
      <div className={`theme-${state.theme}`}>{children}</div>
    </ShellContext.Provider>
  );
}

export const useShell = () => {
  const context = useContext(ShellContext);
  if (!context) throw new Error("useShell debe usarse dentro de ShellProvider");
  return context;
};
