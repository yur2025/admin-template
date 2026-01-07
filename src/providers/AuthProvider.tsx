"use client";
import { useEffect, useState } from "react";
import keycloak from "@/lib/keycload";
import { LoadingScreen } from "@/components/common/loading-screen";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    keycloak
      .init({
        onLoad: "login-required", // Obliga a loguearse para ver la app
        checkLoginIframe: false,
      })
      .then((auth) => {
        setAuthenticated(auth);
        if (auth) {
          // Guarda el token en memoria o cookies si lo necesitas para tu API
          console.log("Token de acceso:", keycloak.token);
        }
      });
  }, []);

  if (!authenticated) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}
