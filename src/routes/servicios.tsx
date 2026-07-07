import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHero, SectionHeader } from "@/components/site-chrome";
import { servicesQueryOptions, congressesQueryOptions } from "@/lib/queries/services";

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      { title: "Servicios — Asesoría educativa, formación docente y conferencias STEAM+H" },
      { name: "description", content: "Asesorías académicas, formación docente, talleres STEAM+H, cursos, diplomados, conferencias y mentoría académica con Marcos Chacón-Castro." },
      { property: "og:title", content: "Servicios — Profe Marcos Chacón-Castro" },
      { property: "og:description", content: "Portafolio profesional para docentes, instituciones y universidades en Latinoamérica." },
    ],
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(servicesQueryOptions),
      context.queryClient.ensureQueryData(congressesQueryOptions),
    ]);
  },
  component: Servicios,
  errorComponent: ({ error }) => (
    <div className="py-24 text-center">
      <p className="text-destructive">Error al cargar los servicios: {error.message}</p>
    </div>
  ),
});

function Servicios() {
  const { data: services } = useSuspenseQuery(servicesQueryOptions);

  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Un portafolio para innovar con rigor."
        lead="Diseñado para docentes, instituciones, universidades y comunidades académicas que buscan transformar su práctica."
      />
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services?.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground py-10">No hay servicios disponibles en este momento.</p>
            ) : (
              services?.map((s, i) => (
                <article key={s.id} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-elegant">
                  <div className="absolute right-5 top-5 font-display text-xs font-semibold text-muted-foreground/40">0{i+1}</div>
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-2xl">{s.icon}</div>
                  <h3 className="mt-5 font-display text-xl text-navy-deep">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                </article>
              ))
            )}
          </div>
          <div className="mt-16 rounded-3xl bg-hero-gradient p-10 text-center text-primary-foreground shadow-elegant relative overflow-hidden">
            <div className="grain absolute inset-0"/>
            <div className="relative">
              <h3 className="font-display text-2xl sm:text-3xl">¿Diseñamos una propuesta a la medida?</h3>
              <p className="mt-3 text-white/80 max-w-xl mx-auto">Cuénteme las necesidades de su institución y construyamos una ruta de trabajo.</p>
              <Link to="/contacto" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy-deep shadow-elegant hover:-translate-y-0.5 transition-transform">
                Solicitar asesoría
              </Link>
            </div>
          </div>
        </div>
      </section>
      <CongresosSection />
    </>
  );
}

function CongresosSection() {
  const { data: items } = useSuspenseQuery(congressesQueryOptions);
  
  if (!items || items.length === 0) return null;

  return (
    <section className="bg-secondary/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Congresos & Redes"
          title="Participación activa en la conversación académica latinoamericana."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((it) => (
            <div key={it.id} className="rounded-2xl border border-border bg-card p-7 transition-all hover:border-primary/40 hover:shadow-soft">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">{it.type}</div>
              <h3 className="mt-3 font-display text-xl text-navy-deep">{it.title}</h3>
              <div className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary"/> {it.place}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
