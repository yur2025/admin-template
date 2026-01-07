"use client";

import { useEffect, useState, useCallback } from "react";
import { isValidJWTFormat } from "@/lib/security";
import { LoadingScreen } from "@/components/common/loading-screen";
import { CryptoValidator } from "@/services/auth/CryptoValidator";

const validator = new CryptoValidator(
  process.env.NEXT_PUBLIC_KEYCLOAK_ISSUER!,
  process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID!
);

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem("mfe_token");

    if (!token || !isValidJWTFormat(token)) {
      handleAuthFailure();
      return;
    }

    try {
      // Validación robusta contra Keycloak/Jose
      await validator.validate(token);
      setIsAuthenticated(true);
    } catch (error) {
      console.error("[AuthGuard] Validación fallida:", error);
      handleAuthFailure();
    }
  }, []);

  // Encapsulamiento de la lógica de error y comunicación con el shell
  const handleAuthFailure = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("mfe_token");

    if (window.self !== window.top) {
      window.parent.postMessage(
        { type: "REQUEST_TOKEN", source: "admin-user" },
        "*"
      );
    }
  };

  useEffect(() => {
    checkAuth();

    // Suscripción a eventos del flujo de tokens
    window.addEventListener("tokenReceived", checkAuth);
    window.addEventListener("tokenInvalid", handleAuthFailure);

    return () => {
      window.removeEventListener("tokenReceived", checkAuth);
      window.removeEventListener("tokenInvalid", handleAuthFailure);
    };
  }, [checkAuth]);

  // UI: Gestión de estados de renderizado
  if (isAuthenticated === null) return <LoadingScreen />;

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 text-center">
        <h1 className="text-xl font-bold text-red-600">Sesión no válida</h1>
        <p className="mt-2 text-gray-600">
          Por favor, inicia sesión a través del panel principal.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
