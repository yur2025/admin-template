import { useTheme } from "@/store/template.store";

export const DetailTemplateItem = () => {
  const template = useTheme();
  return (
    <>
      {template.templateSettings?.map((setting) => (
        <div key={setting.id} className="p-3 rounded-lg bg-muted/50 ">
          <p className="text-xs text-muted-foreground mb-1">{setting.name}</p>
          {setting.type === "color" ? (
            <div className="flex items-center gap-2">
              <div
                className="w-5 h-5 rounded-md border border-border"
                style={{ backgroundColor: setting.value as string }}
              />
              <p className="text-sm font-medium text-foreground font-mono">
                {setting.value as string}
              </p>
            </div>
          ) : (
            <p className="text-sm font-medium text-foreground">
              {setting.value}
            </p>
          )}
        </div>
      ))}
    </>
  );
};
