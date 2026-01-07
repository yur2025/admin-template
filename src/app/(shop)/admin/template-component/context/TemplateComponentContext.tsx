import { createContext, useContext, ReactNode } from "react";
import { useComponentTemplate } from "../hooks/useComponentTemplate";
import { FormProvider } from "react-hook-form";

type TemplateContextType = ReturnType<typeof useComponentTemplate>;

const TemplateContext = createContext<TemplateContextType | null>(null);

export const TemplateComponentProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const value = useComponentTemplate();
  return (
    <TemplateContext.Provider value={value}>
      <FormProvider {...value.methods}>{children}</FormProvider>
    </TemplateContext.Provider>
  );
};

export const useTemplateComponentSetting = () => {
  const context = useContext(TemplateContext);
  if (!context)
    throw new Error("useTemplate debe usarse dentro de TemplateProvider");
  return context;
};
