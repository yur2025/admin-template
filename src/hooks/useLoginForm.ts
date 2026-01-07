import { useActionState } from "react";
import { FormState } from "@/schemas/auth/login.schema";

interface UseLoginFormProps {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  initialState: FormState;
}

export function useLoginForm({ action, initialState }: UseLoginFormProps) {
  const [state, dispatch] = useActionState(action, initialState);
  return { state, dispatch };
}
