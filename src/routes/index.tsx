import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import marcosAsset from "@/assets/marcos.jpg.asset.json";
import { SectionHeader } from "@/components/site-chrome";
import { aboutCredentialsQueryOptions } from "@/lib/queries/about";
import { servicesQueryOptions } from "@/lib/queries/services";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Profe Marcos Chacón-Castro | Educación STEAM+H, Investigación e Innovación" },
      { name: "description", content: "Educador, investigador y divulgador científico especializado en educación matemática, metodologías activas e innovación educativa STEAM+H. Asesorías, formación docente y conferencias." },
      { property: "og:title", content: "Profe Marcos Chacón-Castro" },
      { property: "og:description", content: "Transformando la educación con metodologías activas, STEAM+H e innovación." },
      { property: "og:image", content: marcosAsset.url },
    ],
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(aboutCredentialsQueryOptions),
      context.queryClient.ensureQueryData(servicesQueryOptions),
    ]);
  },
  component: Landing,
  errorComponent: ({ error }) => (
    <div className="py-24 text-center">
      <p className="text-destructive">Error al cargar la página principal: {error.message}</p>
    </div>
  ),
});

function Landing() {
  const { data: credentials } = useSuspenseQuery(aboutCredentialsQueryOptions);
  const { data: services } = useSuspenseQuery(servicesQueryOptions);

  return (
    <>
      <Hero />
      <Stats />
      <TeaserSobreMi credentials={credentials} />
      <TeaserServicios services={services} />
      <TeaserInvestigacion />
      <CtaContacto />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient text-primary-foreground">
      <div className="grain absolute inset-0" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-gradient opacity-25 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:py-28">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-white/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Educador · Investigador · Divulgador científico
          </div>
          <h1 className="mt-6 font-display text-4xl leading-[1.05] text-balance sm:text-5xl lg:text-6xl xl:text-7xl">
            Transformando la educación a través del <span className="italic text-gold">pensamiento crítico</span> y la innovación.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            Acompaño a docentes, instituciones y estudiantes de Latinoamérica en la integración de
            metodologías activas, educación matemática y enfoques <strong className="text-white">STEAM+H</strong>
            {" "}para construir aprendizajes significativos.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/contacto" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy-deep shadow-elegant transition-transform hover:-translate-y-0.5">
              Solicitar asesoría
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </Link>
            <Link to="/servicios" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur hover:bg-white/10">
              Explorar servicios
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/15 pt-8 sm:max-w-md">
            <Mini num="+12" label="años de experiencia" />
            <Mini num="+5K" label="docentes formados" />
            <Mini num="Latam" label="alcance regional" />
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gold/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-elegant">
            <img
              src={marcosAsset.url}
              alt="Marcos Chacón-Castro, educador e investigador"
              className="aspect-[4/5] w-full object-cover"
              loading="eager"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/50 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-white p-4 shadow-elegant sm:block">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gold-gradient">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-navy-deep"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/></svg>
              </div>
              <div>
                <div className="font-display text-sm font-semibold text-navy-deep">STEAM+H</div>
                <div className="text-xs text-muted-foreground">Innovación educativa</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mini({ num, label }: { num: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-semibold text-gold">{num}</div>
      <div className="mt-1 text-xs uppercase tracking-wider text-white/70">{label}</div>
    </div>
  );
}

function Stats() {
  const items = [
    { k: "Educación matemática", v: "Investigación aplicada" },
    { k: "Metodologías activas", v: "ABP · STEAM · Gamificación" },
    { k: "Formación docente", v: "Diplomados · Talleres " },
    { k: "Conferencias", v: "Eventos internacionales" },
  ];
  return (
    <section className="border-b border-border bg-secondary/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden bg-border lg:grid-cols-4">
        {items.map((i) => (
          <div key={i.k} className="bg-background p-6 lg:p-8">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">{i.k}</div>
            <div className="mt-2 font-display text-lg text-navy-deep">{i.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TeaserSobreMi({ credentials }: { credentials: any[] }) {
  const credencialesToDisplay = credentials && credentials.length > 0 
    ? credentials.slice(0, 4) 
    : [
        { title: "Doctorado", detail: "Educación e innovación" },
        { title: "Publicaciones", detail: "Revistas indexadas" },
        { title: "Docencia", detail: "Pregrado y posgrado" },
        { title: "Consultoría", detail: "Ministerios y colegios" },
      ];
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
          Quién soy
        </div>
        <h2 className="mt-5 font-display text-3xl text-navy-deep sm:text-4xl lg:text-5xl">
          Investigador, formador y <em className="text-primary">divulgador científico</em> al servicio del aula.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Articulo investigación académica, práctica docente y divulgación para acercar la matemática y las
          ciencias a comunidades educativas de toda la región.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {credencialesToDisplay.map((c: any, i) => (
            <div key={c.id || i} className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">{c.title || c.k}</div>
              <div className="mt-1.5 font-display text-base text-navy-deep">{c.detail || c.v}</div>
            </div>
          ))}
        </div>
        <Link to="/sobre-mi" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:-translate-y-0.5 transition-transform">
          Conocer mi trayectoria →
        </Link>
      </div>
    </section>
  );
}

function TeaserServicios({ services }: { services: any[] }) {
  const items = services && services.length > 0 
    ? services.slice(0, 4) 
    : [
        { icon: "💡", title: "Asesorías académicas" },
        { icon: "🎓", title: "Formación docente" },
        { icon: "🧪", title: "Talleres STEAM+H" },
        { icon: "🎤", title: "Conferencias" },
      ];
  return (
    <section className="bg-secondary/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Servicios"
          title="Acompaño la transformación educativa, desde el aula hasta la institución."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s: any, i) => (
            <div key={s.id || s.title} className="rounded-2xl border border-border bg-card p-6 text-center transition-all hover:-translate-y-1 hover:shadow-elegant">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-2xl">{s.icon}</div>
              <h3 className="mt-4 font-display text-lg text-navy-deep">{s.title}</h3>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/servicios" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-primary hover:bg-secondary">
            Ver portafolio completo →
          </Link>
        </div>
      </div>
    </section>
  );
}

function TeaserInvestigacion() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-24 text-primary-foreground lg:py-32">
      <div className="grain absolute inset-0" />
      <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-5 text-center lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
          Investigación
        </div>
        <h2 className="mt-5 font-display text-3xl text-balance sm:text-4xl lg:text-5xl">
          Investigación con impacto en el aula.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75">
          Mi línea de investigación articula educación matemática, metodologías activas y tecnologías educativas.
        </p>
        <Link to="/investigacion" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy-deep shadow-elegant hover:-translate-y-0.5 transition-transform">
          Ver publicaciones →
        </Link>
      </div>
    </section>
  );
}

function CtaContacto() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
        <SectionHeader
          eyebrow="Hablemos"
          title="¿Listos para innovar en su institución?"
          lead="Cuénteme su proyecto y construyamos juntos una propuesta a la medida."
        />
        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <Link to="/contacto" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:-translate-y-0.5 transition-transform">
            Solicitar contacto
          </Link>
          <Link to="/recursos" className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-6 py-3.5 text-sm font-semibold text-primary hover:bg-secondary/70">
            Explorar recursos
          </Link>
        </div>
      </div>
    </section>
  );
}
