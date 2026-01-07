import { AlertCircleIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface LoginErrorsProps {
  error?: string;
}

export function LoginErrors({ error }: LoginErrorsProps) {
  if (!error) return null;

  return (
    <Alert
      variant="destructive"
      className="animate-in fade-in slide-in-from-top-2"
    >
      <AlertCircleIcon className="h-4 w-4" />
      <AlertDescription>{error}</AlertDescription>
    </Alert>
  );
}
