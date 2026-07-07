import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHero, SectionHeader } from "@/components/site-chrome";
import { publicationsQueryOptions, featuredPublicationsQueryOptions } from "@/lib/queries/publications";

export const Route = createFileRoute("/investigacion")({
  head: () => ({
    meta: [
      { title: "Investigación — Publicaciones en educación matemática y STEAM+H" },
      { name: "description", content: "Publicaciones, artículos, capítulos de libro y ponencias en educación matemática, metodologías activas, STEAM+H y tecnologías educativas." },
      { property: "og:title", content: "Investigación — Profe Marcos Chacón-Castro" },
      { property: "og:description", content: "Trabajos académicos que articulan teoría y práctica de aula en Latinoamérica." },
    ],
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(publicationsQueryOptions),
      context.queryClient.ensureQueryData(featuredPublicationsQueryOptions),
    ]);
  },
  component: Investigacion,
  errorComponent: ({ error }) => (
    <div className="py-24 text-center">
      <p className="text-destructive">Error al cargar las publicaciones: {error.message}</p>
    </div>
  ),
});

function Investigacion() {
  const { data: pubs } = useSuspenseQuery(publicationsQueryOptions);
  const { data: featuredPubs } = useSuspenseQuery(featuredPublicationsQueryOptions);

  return (
    <>
      <PageHero
        eyebrow="Investigación"
        title="Publicaciones que conectan teoría y aula."
        lead="Línea de investigación enfocada en educación matemática, metodologías activas y tecnologías educativas, con presencia en revistas, libros y congresos."
      />
      <section className="relative overflow-hidden bg-navy-deep py-24 text-primary-foreground lg:py-32">
        <div className="grain absolute inset-0" />
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative mx-auto max-w-5xl px-5 lg:px-8">
          <div className="flex flex-wrap gap-3 mb-10">
            {["Educación matemática","STEAM+H","Pensamiento crítico","Aprendizaje significativo","Innovación"].map(t=>(
              <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80">{t}</span>
            ))}
          </div>
          <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur">
            {pubs?.length === 0 ? (
              <li className="p-6 text-center text-white/60">No hay publicaciones registradas.</li>
            ) : (
              pubs?.map((p) => (
                <li key={p.id} className="flex gap-5 p-6 transition-colors hover:bg-white/[0.05]">
                  <div className="font-display text-2xl font-semibold text-gold">{p.year}</div>
                  <div className="flex-1">
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="font-display text-lg text-white hover:text-gold transition-colors">
                        {p.title} ↗
                      </a>
                    ) : (
                      <h3 className="font-display text-lg text-white">{p.title}</h3>
                    )}
                    <p className="mt-1 text-sm text-white/60">{p.venue} {p.kind && `· ${p.kind}`}</p>
                    {p.authors && <p className="mt-1 text-xs text-white/40">{p.authors}</p>}
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </section>
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader eyebrow="Actualidad" title="Ideas, investigaciones y recursos para repensar el aula." />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {featuredPubs?.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground">No hay publicaciones destacadas.</p>
            ) : (
              featuredPubs?.map((p) => (
                <article key={p.id} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-elegant">
                  <div className="relative aspect-[16/10] overflow-hidden bg-hero-gradient">
                    <div className="absolute inset-0 grain" />
                    {p.kind && <div className="absolute left-5 top-5 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-deep">{p.kind}</div>}
                    <div className="absolute bottom-5 right-5 font-display text-5xl text-white/15">{p.year}</div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl text-navy-deep">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">{p.abstract}</p>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-gold transition-colors">
                        Leer más →
                      </a>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
          <div className="mt-12 text-center">
            <Link to="/contacto" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:-translate-y-0.5 transition-transform">
              Solicitar colaboración académica
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
