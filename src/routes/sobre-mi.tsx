import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHero, SectionHeader } from "@/components/site-chrome";
import { aboutContentQueryOptions, aboutCredentialsQueryOptions, aboutTimelineQueryOptions } from "@/lib/queries/about";
import marcosAsset from "@/assets/marcos.jpg.asset.json";

export const Route = createFileRoute("/sobre-mi")({
  head: () => ({
    meta: [
      { title: "Sobre mí — Marcos Chacón-Castro | Educador e investigador" },
      { name: "description", content: "Trayectoria de Marcos Chacón-Castro: educador, investigador y divulgador científico en educación matemática, STEAM+H e innovación educativa." },
      { property: "og:title", content: "Sobre Marcos Chacón-Castro" },
      { property: "og:description", content: "Más de una década dedicada a la educación matemática, la innovación pedagógica y la formación docente en Latinoamérica." },
      { property: "og:image", content: marcosAsset.url },
    ],
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(aboutContentQueryOptions),
      context.queryClient.ensureQueryData(aboutCredentialsQueryOptions),
      context.queryClient.ensureQueryData(aboutTimelineQueryOptions),
    ]);
  },
  component: SobreMi,
  errorComponent: ({ error }) => (
    <div className="py-24 text-center">
      <p className="text-destructive">Error al cargar la información: {error.message}</p>
    </div>
  ),
});

function SobreMi() {
  const { data: content } = useSuspenseQuery(aboutContentQueryOptions);
  const { data: credentials } = useSuspenseQuery(aboutCredentialsQueryOptions);
  const { data: timeline } = useSuspenseQuery(aboutTimelineQueryOptions);

  return (
    <>
      <PageHero
        eyebrow="Sobre mí"
        title={content?.headline || "Educador convencido de que enseñar es transformar."}
        lead={content?.bio || "Una trayectoria dedicada a la educación matemática, la innovación pedagógica y la formación docente en Latinoamérica."}
      />
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gold/15 blur-xl" />
              <img src={content?.photo_url || marcosAsset.url} alt="Marcos Chacón-Castro" className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-elegant" />
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-navy-deep px-5 py-4 text-primary-foreground shadow-elegant sm:block">
                <div className="font-display text-xs uppercase tracking-[0.2em] text-gold">UBICADO</div>
                <div className="mt-1 font-display text-lg">{content?.location || "Bogotá, Colombia"}</div>
              </div>
            </div>
            <div>
              <div className="space-y-5 text-base leading-relaxed text-muted-foreground whitespace-pre-line">
                {content?.bio ? (
                  <p>{content.bio}</p>
                ) : (
                  <>
                    <p>
                      Soy <strong className="text-foreground">Marcos Chacón-Castro</strong>, educador, investigador y divulgador
                      científico con más de una década dedicada a la educación matemática y la innovación pedagógica.
                      Mi trabajo se centra en diseñar experiencias de aprendizaje donde estudiantes y docentes desarrollan
                      pensamiento crítico, creatividad y capacidad para resolver problemas reales.
                    </p>
                    <p>
                      He acompañado a instituciones educativas, universidades y comunidades académicas en
                      Latinoamérica integrando <strong className="text-foreground">metodologías activas</strong>,
                      tecnologías educativas y el enfoque <strong className="text-foreground">STEAM+H</strong> —que suma las humanidades
                      al diálogo entre ciencia, tecnología, ingeniería, arte y matemáticas.
                    </p>
                    <p>
                      Mi propósito es articular investigación rigurosa con práctica de aula, generando recursos,
                      formación y mentoría que impacten a docentes, estudiantes y comunidades educativas.
                    </p>
                  </>
                )}
              </div>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {credentials && credentials.length > 0 ? credentials.map((c) => (
                  <li key={c.id} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                    <span className="mt-1 grid h-5 w-5 place-items-center rounded-full bg-gold-gradient text-xs">
                      {c.icon || "✓"}
                    </span>
                    <span className="text-sm font-medium text-foreground">{c.title}</span>
                  </li>
                )) : [
                  "Investigador en educación matemática",
                  "Formador de formadores",
                  "Conferencista internacional",
                  "Divulgador científico STEAM+H",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                    <span className="mt-1 grid h-5 w-5 place-items-center rounded-full bg-gold-gradient">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-navy-deep"><path d="M5 12l5 5L20 7"/></svg>
                    </span>
                    <span className="text-sm font-medium text-foreground">{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/servicios" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:-translate-y-0.5 transition-transform">
                  Ver servicios
                </Link>
                <Link to="/investigacion" className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-6 py-3 text-sm font-semibold text-primary hover:bg-secondary/70">
                  Investigación
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {timeline && timeline.length > 0 && (
        <section className="bg-secondary/40 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHeader eyebrow="Trayectoria" title="Un recorrido por mi experiencia profesional." />
            <div className="mt-14 relative border-l-2 border-primary/20 pl-6 ml-3 space-y-10">
              {timeline.map((item) => (
                <div key={item.id} className="relative">
                  <div className="absolute -left-[35px] grid h-8 w-8 place-items-center rounded-full bg-card border-2 border-primary">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div className="font-display text-sm font-bold tracking-wider text-gold">{item.year}</div>
                  <h3 className="mt-1 font-display text-xl text-navy-deep">{item.title}</h3>
                  {item.description && <p className="mt-2 text-muted-foreground">{item.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
