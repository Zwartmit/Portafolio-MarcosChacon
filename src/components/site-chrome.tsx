import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { navItems } from "@/lib/site";
import { useAuth } from "@/hooks/use-auth";
import { siteConfigQueryOptions } from "@/lib/queries/config";
import { useSuspenseQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { isStaff, signOut } = useAuth();
  const { data: config } = useSuspenseQuery(siteConfigQueryOptions);
  const location = useLocation();
  const navigate = useNavigate();
  const isAdminPath = location.pathname.startsWith("/admin");

  const handleLogout = () => {
    if (window.confirm("¿Estás seguro de que deseas cerrar sesión?")) {
      supabase.auth.signOut().then(() => {
        navigate({ to: "/auth" });
      });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-hero-gradient text-primary-foreground shadow-soft">
            <span className="font-display text-lg font-bold">M</span>
          </div>
          <div className="leading-tight">
            <div className="font-display text-base font-semibold tracking-tight">Profe Marcos</div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Chacón-Castro</div>
          </div>
        </Link>
        
        {!isAdminPath ? (
          <>
            <nav className="hidden items-center gap-7 lg:flex">
              {navItems.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  activeOptions={{ exact: n.to === "/" }}
                  activeProps={{ className: "text-primary" }}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="hidden items-center gap-3 lg:flex">
              {isStaff && (
                <Link to="/admin" className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary">
                  Panel admin
                </Link>
              )}
              <a href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noreferrer"
                 className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5">
                Agendar asesoría
              </a>
            </div>
          </>
        ) : (
          <>
            <div className="hidden lg:block text-md font-semibold uppercase tracking-[0.18em] text-primary">
              Panel administrativo
            </div>
            <div className="hidden lg:block">
              <button onClick={handleLogout}
                className="rounded-full border border-border bg-secondary px-4 py-2 text-xs font-semibold transition-colors hover:bg-secondary/80">
                Cerrar sesión
              </button>
            </div>
          </>
        )}

        <button onClick={() => setOpen(!open)} className="lg:hidden rounded-md p-2 text-primary" aria-label="Menú">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M6 18L18 6"/> : <path d="M4 7h16M4 12h16M4 17h16"/>}
          </svg>
        </button>
      </div>
      
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="space-y-1 px-5 py-4">
            {isAdminPath ? (
              <button onClick={handleLogout} className="block w-full text-left rounded-md px-3 py-3 text-sm font-medium text-destructive">
                Cerrar sesión
              </button>
            ) : (
              <>
                {navItems.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: n.to === "/" }}
                    activeProps={{ className: "bg-secondary text-primary" }}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary"
                  >
                    {n.label}
                  </Link>
                ))}
                <a href={`https://wa.me/${config.whatsapp}`} className="mt-3 block rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground">
                  Agendar asesoría
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { data: config } = useSuspenseQuery(siteConfigQueryOptions);

  return (
    <footer className="border-t border-border bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-gold-gradient text-navy-deep">
              <span className="font-display text-lg font-bold">M</span>
            </div>
            <div>
              <div className="font-display text-base">Profe Marcos Chacón-Castro</div>
              <div className="text-xs uppercase tracking-[0.18em] text-white/60">Educación · Investigación · STEAM+H</div>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm text-white/70">
            Transformando la educación a través de metodologías activas, investigación
            y el desarrollo del pensamiento crítico en docentes y estudiantes de Latinoamérica.
          </p>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Navegación</div>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            {navItems.map(n => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-white">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Contacto</div>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li>{config.whatsapp_display}</li>
            <li>{config.email}</li>
            <li>{config.email_alt}</li>
            <li>Bogotá, Colombia</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-white/55 sm:flex-row lg:px-8">
          <div>© {new Date().getFullYear()} Marcos Chacón-Castro. Todos los derechos reservados.</div>
          <div>Diseñado con propósito educativo.</div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  const { data: config } = useSuspenseQuery(siteConfigQueryOptions);

  return (
    <a
      href={`https://wa.me/${config.whatsapp}`}
      target="_blank" rel="noreferrer"
      aria-label="Contactar por WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-5 text-white shadow-elegant transition-transform hover:-translate-y-1"
    >
      <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11.5 11.5 0 003.6 19l-1.1 4 4.1-1.1A11.5 11.5 0 1020.5 3.5zM12 21a9 9 0 01-4.6-1.3l-.3-.2-2.4.6.7-2.4-.2-.3A9 9 0 1112 21zm5-6.7c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1l-.9 1c-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.7-1.4-1.7-1.6-2-.1-.3 0-.4.1-.6l.4-.4.2-.4c.1-.1.1-.3 0-.4l-.9-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2.1 3.3 5.1 4.6 1.8.7 2.5.8 3.4.7.6-.1 1.6-.6 1.9-1.3.2-.7.2-1.2.1-1.3 0-.1-.2-.1-.5-.3z"/></svg>
      </span>
      <span className="hidden text-sm font-semibold sm:block">Escríbeme por WhatsApp</span>
    </a>
  );
}

export function SectionHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        {eyebrow}
      </div>
      <h2 className="mt-5 font-display text-3xl text-balance text-navy-deep sm:text-4xl lg:text-5xl">{title}</h2>
      {lead && <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="relative overflow-hidden bg-hero-gradient text-primary-foreground">
      <div className="grain absolute inset-0" />
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-gradient opacity-20 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-5 py-20 lg:px-8 lg:py-28 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-white/80 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          {eyebrow}
        </div>
        <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl leading-[1.1] text-balance sm:text-5xl lg:text-6xl">{title}</h1>
        {lead && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{lead}</p>}
      </div>
    </section>
  );
}
