import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHero, SectionHeader } from "@/components/site-chrome";
import { resourcesQueryOptions } from "@/lib/queries/resources";

export const Route = createFileRoute("/recursos")({
  head: () => ({
    meta: [
      { title: "Recursos — Materiales descargables para docentes y estudiantes" },
      { name: "description", content: "Plantillas, guías y materiales para implementar metodologías activas, STEAM+H y educación matemática en aulas e instituciones." },
      { property: "og:title", content: "Recursos — Profe Marcos Chacón-Castro" },
      { property: "og:description", content: "Biblioteca de recursos prácticos para docentes, estudiantes e instituciones." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(resourcesQueryOptions),
  component: Recursos,
  errorComponent: ({ error }) => (
    <div className="py-24 text-center">
      <p className="text-destructive">Error al cargar los recursos: {error.message}</p>
    </div>
  ),
});

function Recursos() {
  const { data: resources } = useSuspenseQuery(resourcesQueryOptions);

  const mainResources = resources?.filter(r => r.category !== 'Multimedia') || [];
  const multimediaResources = resources?.filter(r => r.category === 'Multimedia') || [];

  return (
    <>
      <PageHero
        eyebrow="Recursos"
        title="Materiales descargables para llevar al aula."
        lead="Una biblioteca pensada para aplicar de inmediato en aulas, proyectos institucionales y procesos formativos."
      />
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {mainResources.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground py-10">No hay recursos disponibles.</p>
            ) : (
              mainResources.map((r) => (
                <a 
                  key={r.id} 
                  href={r.external_url || "#"} 
                  target={r.external_url ? "_blank" : undefined}
                  rel={r.external_url ? "noopener noreferrer" : undefined}
                  className="group flex items-start gap-5 rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-elegant"
                >
                  <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold-gradient text-2xl">{r.icon}</div>
                  <div className="flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Para {r.category}</div>
                    <h3 className="mt-1 font-display text-lg text-navy-deep">{r.title}</h3>
                    {r.description && <p className="mt-2 text-sm text-muted-foreground">{r.description}</p>}
                    <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      {r.external_url ? "Visitar enlace →" : "Descargar →"}
                    </div>
                  </div>
                </a>
              ))
            )}
          </div>
        </div>
      </section>
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="Multimedia" title="Videos, conferencias y contenido para aprender en cualquier momento." />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {multimediaResources.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground py-10">No hay contenido multimedia disponible.</p>
            ) : (
              multimediaResources.map((r) => (
                <a 
                  key={r.id}
                  href={r.external_url || "#"} 
                  target={r.external_url ? "_blank" : undefined}
                  rel={r.external_url ? "noopener noreferrer" : undefined} 
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-soft hover:shadow-elegant transition-all"
                >
                  <div className="relative aspect-video overflow-hidden bg-hero-gradient">
                    <div className="absolute inset-0 grain"/>
                    <div className="absolute inset-0 grid place-items-center">
                      <div className="grid h-16 w-16 place-items-center rounded-full bg-gold shadow-elegant transition-transform group-hover:scale-110">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-navy-deep ml-1"><path d="M8 5v14l11-7z"/></svg>
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">{r.category}</div>
                    <h3 className="mt-2 font-display text-lg text-navy-deep">{r.title}</h3>
                    {r.description && <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{r.description}</p>}
                  </div>
                </a>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
