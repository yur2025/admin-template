import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardDescription,
} from "@/components/ui/card";
import { GitBranchIcon } from "lucide-react";

interface AuthCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  footerLink: React.ReactNode;
}

export function AuthCard({
  title,
  description,
  children,
  footerLink,
}: AuthCardProps) {
  return (
    <Card
      className="w-full max-w-md border-border/50 shadow-lg"
      style={{
        backgroundColor: "var(--gp-color-background)",
        borderRadius: "var(--gp-radius-default)",
        borderColor: "var(--gp-color-border)",
      }}
    >
      {/* 1. CABECERA (Fija para todos los Auth Forms) */}
      <CardHeader className="space-y-3 text-center">
        <div
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl"
          style={{
            backgroundColor:
              "color-mix(in oklch, var(--gp-color-primary) 10%, transparent)",
            borderRadius: "var(--gp-radius-default)",
          }}
          aria-hidden="true"
        >
          <GitBranchIcon
            className="h-8 w-8"
            style={{ color: "var(--gp-color-primary)" }}
          />
        </div>
        <CardTitle
          className="text-2xl font-semibold tracking-tight text-balance"
          style={{ color: "var(--gp-color-text-default)" }}
        >
          {title}
        </CardTitle>
        <CardDescription className="text-base text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>

      {/* 2. CONTENIDO DINÁMICO (SRP / OCP) */}
      <CardContent>{children}</CardContent>

      {/* 3. PIE DE PÁGINA */}
      <CardFooter
        className="flex flex-col space-y-4 pt-6"
        style={{
          borderTopWidth: "1px",
          borderTopColor: "var(--gp-color-border)",
        }}
      >
        {footerLink}
      </CardFooter>
    </Card>
  );
}
