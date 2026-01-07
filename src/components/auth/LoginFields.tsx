import { UserIcon, LockIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LoginFieldsProps {
  errors?: {
    username?: string[];
    password?: string[];
  };
}

export function LoginFields({ errors }: LoginFieldsProps) {
  return (
    <>
      <div className="space-y-2">
        <Label
          htmlFor="username"
          className="text-sm font-medium"
          style={{ color: "var(--gp-color-text-default)" }}
        >
          Nombre de Usuario o Email
        </Label>
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
            <UserIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <Input
            name="username"
            type="text"
            placeholder="usuario o email@ejemplo.com"
            autoComplete="username"
            required
            className="pl-10"
          />
        </div>
        {errors?.username && (
          <p
            id="username-error"
            className="text-sm text-destructive animate-in fade-in slide-in-from-top-1"
            role="alert"
          >
            {Array.isArray(errors.username)
              ? errors.username.join(", ")
              : errors.username}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label
            htmlFor="password"
            className="text-sm font-medium"
            style={{ color: "var(--gp-color-text-default)" }}
          >
            Contraseña
          </Label>
          <a
            href="#"
            className="text-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm transition-colors"
            style={{ color: "var(--gp-color-primary)" }}
            tabIndex={0}
          >
            Olvidé mi Contraseña
          </a>
        </div>
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
            <LockIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <Input
            name="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            required
            className="pl-10 pr-10"
          />
        </div>
        {errors?.password && (
          <p
            id="password-error"
            className="text-sm text-destructive animate-in fade-in slide-in-from-top-1"
            role="alert"
          >
            {Array.isArray(errors.password)
              ? errors.password.join(", ")
              : errors.password}
          </p>
        )}
      </div>
    </>
  );
}
