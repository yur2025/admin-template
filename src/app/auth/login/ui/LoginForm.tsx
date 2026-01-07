"use client";
import { useFormStatus } from "react-dom";
import { LoaderIcon } from "lucide-react";
import { autenticate } from "@/actions";
import { AuthCard } from "@/components";
import { Button } from "@/components/ui/button";
import { FormState } from "@/schemas/auth/login.schema";
import { useLoginForm } from "@/hooks/useLoginForm";
import { LoginFields } from "@/components/auth/LoginFields";
import { LoginErrors } from "@/components/auth/LoginErrors";

const initialState: FormState = {
  success: false,
  message: "",
};

const footerLink = (
  <p className="text-center text-sm text-muted-foreground">
    {"¿No tienes una cuenta? "}
    <a
      href="/register"
      className="font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm transition-colors"
      style={{ color: "var(--gp-color-primary)" }}
    >
      Regístrate Aquí
    </a>
  </p>
);

interface LoginFormProps {
  action?: (state: FormState, formData: FormData) => Promise<FormState>;
}

export const LoginForm = ({ action = autenticate }: LoginFormProps) => {
  const { state, dispatch } = useLoginForm({ action, initialState });

  return (
    <AuthCard
      title="Iniciar Sesión en GitPoint"
      description="Ingresa tus credenciales para continuar"
      footerLink={footerLink}
    >
      <form action={dispatch} noValidate className="space-y-5">
        <LoginErrors error={state.errors?.err} />
        <LoginFields errors={state.errors} />
        <SubmitButton />
      </form>
    </AuthCard>
  );
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      className="w-full font-medium transition-all"
      size="lg"
      style={{
        backgroundColor: "var(--gp-color-primary)",
        borderRadius: "var(--gp-radius-default)",
      }}
    >
      {pending ? (
        <>
          <LoaderIcon
            className="mr-2 h-4 w-4 animate-spin"
            aria-hidden="true"
          />
          Iniciando sesión...
        </>
      ) : (
        "Iniciar Sesión"
      )}
    </Button>
  );
}
