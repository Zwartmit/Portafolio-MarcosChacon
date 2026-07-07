import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, SectionHeader } from "@/components/site-chrome";
import { supabase } from "@/integrations/supabase/client";
import { siteConfigQueryOptions } from "@/lib/queries/config";
import { useSuspenseQuery } from "@tanstack/react-query";
export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — Profe Marcos Chacón-Castro | Asesoría e innovación educativa" },
      { name: "description", content: "Escríbeme para asesorías académicas, formación docente, conferencias y proyectos en educación STEAM+H. WhatsApp y correo disponibles." },
      { property: "og:title", content: "Contacto — Profe Marcos Chacón-Castro" },
      { property: "og:description", content: "Construyamos juntos una propuesta de innovación educativa a la medida." },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const { data: config } = useSuspenseQuery(siteConfigQueryOptions);

  return (
    <>
      <PageHero
        eyebrow="Contacto directo"
        title="Construyamos su propuesta educativa."
        lead="Elija el canal que prefiera: WhatsApp, correo o el formulario. Le respondo personalmente."
      />
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-elegant">
            <div className="grid lg:grid-cols-5">
              <div className="relative bg-hero-gradient p-8 text-primary-foreground lg:col-span-2 lg:p-12">
                <div className="grain absolute inset-0"/>
                <div className="relative">
                  <h2 className="font-display text-3xl lg:text-4xl">Datos de contacto</h2>
                  <p className="mt-4 text-white/80">Disponible para asesorías, conferencias y proyectos en toda Latinoamérica.</p>
                  <div className="mt-10 space-y-5 text-sm">
                    <ContactItem icon="📱" label="WhatsApp" value={config.whatsapp_display} href={`https://wa.me/${config.whatsapp}`}/>
                    <ContactItem icon="✉️" label="Correo" value={config.email} href={`mailto:${config.email}`}/>
                    <ContactItem icon="✉️" label="Correo alterno" value={config.email_alt} href={`mailto:${config.email_alt}`}/>
                    <ContactItem icon="📍" label="Ubicación" value="Bogotá, Colombia"/>
                  </div>
                  <div className="mt-10 flex gap-3">
                    <Social href="https://facebook.com" label="Facebook" path="M13 22v-8h3l1-4h-4V7.5c0-1.2.3-2 2-2h2V2.2C16.6 2.1 15.4 2 14 2c-3 0-5 1.8-5 5.2V10H6v4h3v8z"/>
                    <Social href="https://instagram.com" label="Instagram" path="M12 2c2.7 0 3 0 4.1.1 1 0 1.8.2 2.4.5.7.3 1.3.6 1.9 1.2.6.6.9 1.2 1.2 1.9.3.6.4 1.4.5 2.4 0 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.8-.5 2.4-.3.7-.6 1.3-1.2 1.9-.6.6-1.2.9-1.9 1.2-.6.3-1.4.4-2.4.5-1.1 0-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.8-.2-2.4-.5-.7-.3-1.3-.6-1.9-1.2-.6-.6-.9-1.2-1.2-1.9-.3-.6-.4-1.4-.5-2.4C2 15 2 14.7 2 12s0-3 .1-4.1c0-1 .2-1.8.5-2.4.3-.7.6-1.3 1.2-1.9.6-.6 1.2-.9 1.9-1.2.6-.3 1.4-.4 2.4-.5C9 2 9.3 2 12 2zm0 5a5 5 0 100 10 5 5 0 000-10zm6.4-.4a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 9a3 3 0 110 6 3 3 0 010-6z"/>
                    <Social href="https://linkedin.com" label="LinkedIn" path="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.47 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 7v7.44h-4.56v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49v6.7H7.69V8z"/>
                    <Social href="https://youtube.com" label="YouTube" path="M23 7s-.2-1.6-.9-2.3c-.8-.9-1.8-.9-2.2-1C16.7 3.5 12 3.5 12 3.5s-4.7 0-7.9.2c-.4.1-1.4.1-2.2 1C1.2 5.4 1 7 1 7S.8 8.9.8 10.8v1.8C.8 14.5 1 16.4 1 16.4s.2 1.6.9 2.3c.8.9 2 .9 2.5 1 1.8.2 7.6.2 7.6.2s4.7 0 7.9-.2c.4-.1 1.4-.1 2.2-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.8C23.2 8.9 23 7 23 7zM9.8 14.7V7.9l6.1 3.4-6.1 3.4z"/>
                  </div>
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <Testimonios />
    </>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const { data: config } = useSuspenseQuery(siteConfigQueryOptions);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setErrMsg(null);
    const f = new FormData(e.currentTarget);
    const payload = {
      name: String(f.get("nombre") ?? "").trim(),
      email: String(f.get("email") ?? "").trim(),
      institution: String(f.get("institucion") ?? "").trim() || null,
      inquiry_type: String(f.get("asunto") ?? "").trim() || null,
      message: String(f.get("mensaje") ?? "").trim(),
    };
    const { error } = await supabase.from("contact_messages").insert(payload);
    if (error) { setStatus("error"); setErrMsg(error.message); return; }
    setStatus("sent");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <form className="p-8 lg:col-span-3 lg:p-12" onSubmit={submit}>
      <h3 className="font-display text-2xl text-navy-deep">Envíame un mensaje</h3>
      <p className="mt-1 text-sm text-muted-foreground">Responderé a la brevedad por el medio que prefieras.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" name="nombre" required />
        <Field label="Correo" name="email" type="email" required />
        <Field label="Institución / Organización" name="institucion" full />
        <Field label="Asunto" name="asunto" full />
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Mensaje</label>
          <textarea name="mensaje" rows={5} required className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
        </div>
      </div>
      {status === "sent" && <p className="mt-4 rounded-lg bg-primary/10 px-3 py-2 text-sm text-primary">✓ Mensaje enviado. Te contactaré pronto.</p>}
      {status === "error" && <p className="mt-4 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">Error al enviar: {errMsg}</p>}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5 disabled:opacity-60">
          {status === "sending" ? "Enviando…" : "Enviar mensaje"}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </button>
        <a href={`https://wa.me/${config.whatsapp}`} target="_blank" rel="noreferrer"
           className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-6 py-3.5 text-sm font-semibold text-primary hover:bg-secondary/70">
          WhatsApp directo
        </a>
      </div>
    </form>
  );
}

function Testimonios() {
  const items = [
    { quote: "Su acompañamiento transformó la forma en que nuestro equipo docente diseña experiencias de aprendizaje.", author: "Coordinadora académica", role: "Colegio en Bogotá" },
    { quote: "Las sesiones de formación abren la mirada hacia una matemática viva, conectada con la vida.", author: "Docente universitario", role: "Universidad pública" },
    { quote: "STEAM+H dejó de ser una etiqueta y se convirtió en una práctica real en nuestra institución.", author: "Rector", role: "Institución educativa" },
  ];
  return (
    <section className="bg-secondary/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader eyebrow="Testimonios" title="Voces de docentes e instituciones que han caminado conmigo." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <figure key={t.author} className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-soft">
              <svg width="32" height="32" viewBox="0 0 24 24" className="text-gold" fill="currentColor"><path d="M7 7h4v4H8c0 2 1 3 3 3v3c-4 0-6-2-6-6V7zm9 0h4v4h-3c0 2 1 3 3 3v3c-4 0-6-2-6-6V7z"/></svg>
              <blockquote className="mt-4 flex-1 font-display text-lg leading-relaxed text-navy-deep">"{t.quote}"</blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="font-semibold text-foreground">{t.author}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, full }: { label: string; name: string; type?: string; required?: boolean; full?: boolean }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input name={name} type={type} required={required}
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function ContactItem({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-center gap-4">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-lg backdrop-blur">{icon}</div>
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">{label}</div>
        <div className="mt-0.5 font-medium text-white">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} target="_blank" rel="noreferrer" className="block transition-transform hover:translate-x-1">{content}</a> : content;
}

function Social({ href, label, path }: { href: string; label: string; path: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label}
       className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-gold hover:text-navy-deep">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={path}/></svg>
    </a>
  );
}
