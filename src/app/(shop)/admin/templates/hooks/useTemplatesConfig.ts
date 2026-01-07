import { getTemplatesAction } from "@/actions/template/get-templates.action";
import { Template } from "@/generated/prisma/client";
import {
  useMutation,
  UseMutationResult,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
interface UseTemplatesReturn {
  templates: Template[];
  isLoading: boolean;
  isError: boolean;
  // Si usas mutaciones, agrégalas aquí:
  // createMutation: UseMutationResult<Template, Error, Partial<Template>>;
}

export function useTemplates(): UseTemplatesReturn {
  const queryClient = useQueryClient();

  const {
    data = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["templates"],
    queryFn: () => getTemplatesAction(), // Tu Server Action
  });

  return {
    templates: data,
    isLoading,
    isError,
  };
}
