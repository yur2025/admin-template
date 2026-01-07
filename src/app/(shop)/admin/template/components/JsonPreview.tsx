"use client";
import { useTheme } from "@/store/template.store";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

export const JsonPreview = () => {
  const theme = useTheme();
  const [copied, setCopied] = useState(false);

  const jsonOutput = {
    componentOrderHome: theme.componentOrderHome,
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(JSON.stringify(jsonOutput, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/30">
        <span className="text-sm font-medium text-foreground">
          Configuración JSON
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-sm
                     text-muted-foreground hover:text-foreground hover:bg-muted
                     transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-green-500">Copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-sm font-mono text-muted-foreground overflow-x-auto">
        <code>{JSON.stringify(jsonOutput, null, 2)}</code>
      </pre>
    </div>
  );
};
