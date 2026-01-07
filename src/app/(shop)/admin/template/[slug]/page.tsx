import { DraggableList } from "../components/DraggableList";
import { ComponentDetails } from "../components/ComponentDetails";
import { TemplateHeader } from "../components/TemplateHeader";

import { Layers, Info } from "lucide-react";
import { DetailTemplate } from "../components/DetailTemplate";
import { getTemplateBySlug } from "@/actions/template/get-template-by-slug.action";

import { TemplateDataInitializer } from "../components/TemplateDataInitializer";
import { BodyWraperColor } from "@/components/theme/BodyWraperColor";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}
export default async function TemplatePage({ params }: Props) {
  const { slug } = await params;

  const template = await getTemplateBySlug(slug);

  return (
    <>
      <TemplateDataInitializer template={template} />
      <div className="min-h-screen   ">
        <TemplateHeader />

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-1 py-8 ">
          {/* Template Info Card */}
          <DetailTemplate />
          <div className="grid lg:grid-cols-6 gap-8">
            {/* Left Column - Draggable List */}
            <div className="lg:col-span-3 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    Orden de Componentes
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Arrastra para reorganizar • Click en ojo para detalles
                  </p>
                </div>
              </div>

              <DraggableList template={template} />
            </div>

            {/* Right Column - Details & Preview */}
            <div className="lg:col-span-3 space-y-6">
              <div className="lg:sticky lg:top-24 space-y-6">
                {/* Component Details */}
                <div className="p-4 rounded-xl border border-border dark:bg-gray-900 min-h-[280px]">
                  <div className="flex items-center gap-2 mb-4">
                    <Info className="w-4 h-4 text-muted-foreground" />
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                      Detalles del Componente
                    </h3>
                  </div>
                  <ComponentDetails />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
