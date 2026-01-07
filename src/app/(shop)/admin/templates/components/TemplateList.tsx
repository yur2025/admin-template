"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Pencil, Trash2, Plus, FileText } from "lucide-react";
import { useTemplateConfigStore } from "@/store/template-config.store";
import { useTemplates } from "../hooks/useTemplatesConfig";
import Link from "next/link";
import { useRouter } from "next/navigation";

export const TemplateList = () => {
  const { navigateToCreate, navigateToEdit } = useTemplateConfigStore();
  const { templates, isLoading } = useTemplates();
  const router = useRouter();
  const handlerClick = () => {
    router.push("/admin/template");
  };
  const handleEdit = (id: string) => {
    router.push(`/admin/template/${id}`);
  };
  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="h-10 w-56 bg-muted/60 animate-pulse rounded-lg" />
          <div className="h-10 w-44 bg-muted/60 animate-pulse rounded-lg" />
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(2)].map((_, i) => (
            <Card key={i} className="p-6 space-y-4 dark:bg-gray-900">
              <div className="h-7 bg-muted/60 animate-pulse rounded w-3/4" />
              <div className="h-4 bg-muted/60 animate-pulse rounded w-full" />
              <div className="h-4 bg-muted/60 animate-pulse rounded w-5/6" />
              <div className="flex justify-between items-center pt-2">
                <div className="h-5 bg-muted/60 animate-pulse rounded w-16" />
                <div className="h-6 bg-muted/60 animate-pulse rounded-full w-20" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-8 mt-8">
      {templates?.length === 0 ? (
        <Card className="p-16 border-dashed">
          <div className="text-center space-y-4 max-w-sm mx-auto">
            <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-xl">Aún no hay plantillas </h3>
              <p className="text-muted-foreground">
                Comience creando su primera plantilla para optimizar su flujo de
                trabajo.
              </p>
            </div>

            <Button onClick={handlerClick} size="lg" className="mt-6">
              Cree su primera plantilla
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {templates?.map((template) => (
            <Card
              key={template.id}
              className="group relative p-6 space-y-4 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:border-primary/40 hover:-translate-y-1 dark:bg-gray-900"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-xl leading-tight text-balance truncate">
                      {template.name}
                    </h3>
                  </div>
                  <Badge
                    variant={template.status ? "default" : "secondary"}
                    className="shrink-0"
                  >
                    {template.status ? "Active" : "Inactive"}
                  </Badge>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-2 text-pretty leading-relaxed">
                  {template.description || "No description provided"}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-xs text-muted-foreground">
                  {new Date().toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(template.id)}
                    className="h-8 w-8 p-0"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      if (
                        confirm(
                          `Are you sure you want to delete "${template.name}"?`
                        )
                      ) {
                        // deleteTemplate.mutate(template.id);
                      }
                    }}
                    className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
