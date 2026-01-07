"use client";
import { useTemplateConfigStore } from "@/store/template-config.store";
import { TemplateList } from "./TemplateList";
import { BodyWraperColor } from "@/components/theme/BodyWraperColor";
import { HeaderComponent } from "@/components/common/HeaderComponent";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export function TemplateManager() {
  const router = useRouter();
  const handlerClick = () => {
    router.push("/admin/template");
  };
  return (
    <>
      <HeaderComponent
        title="Templates"
        subTitle="Listados de templates disponibles"
      >
        <Button onClick={handlerClick} size="lg" className="gap-2 shadow-sm">
          <Plus className="h-5 w-5" />
          Nuevo Template
        </Button>
      </HeaderComponent>

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12  py-8">
          <TemplateList />
        </div>
      </div>
    </>
  );
}
