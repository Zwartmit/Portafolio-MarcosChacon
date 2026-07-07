import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import {
  LayoutDashboard,
  User,
  Sparkles,
  Network,
  BookOpen,
  FileText,
  Mail,
  Users,
  LogOut,
  ArrowLeft,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Settings
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Panel administrativo — Profe Marcos" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPanel,
});

type Section = "dashboard" | "sobre-mi" | "servicios" | "congresos" | "investigacion" | "recursos" | "mensajes" | "usuarios" | "ajustes";

function AdminPanel() {
  const { user, isStaff, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [section, setSection] = useState<Section>("dashboard");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (loading) return <div className="p-8 text-sm text-muted-foreground">Cargando…</div>;

  if (!isStaff) {
    return (
      <section className="mx-auto max-w-2xl px-5 py-16 lg:px-8">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-elegant">
          <h1 className="font-display text-2xl text-navy-deep">Acceso restringido</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Tu cuenta ({user?.email}) no tiene permisos administrativos. Un administrador debe asignarte el rol
            de <strong>admin</strong> o <strong>editor</strong>.
          </p>
          <div className="mt-6 flex gap-3">
            <button onClick={() => signOut().then(() => navigate({ to: "/auth" }))}
              className="rounded-full border border-border bg-secondary px-5 py-2 text-sm font-semibold">
              Cerrar sesión
            </button>
            <Link to="/" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">
              Ir al sitio
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const nav: { key: Section; label: string; icon: any; adminOnly?: boolean }[] = [
    { key: "dashboard", label: "Inicio", icon: LayoutDashboard },
    { key: "sobre-mi", label: "Sobre mí", icon: User },
    { key: "servicios", label: "Servicios", icon: Sparkles },
    { key: "congresos", label: "Congresos & Redes", icon: Network },
    { key: "investigacion", label: "Investigación", icon: BookOpen },
    { key: "recursos", label: "Recursos", icon: FileText },
    { key: "mensajes", label: "Mensajes", icon: Mail },
    { key: "usuarios", label: "Usuarios", adminOnly: true, icon: Users },
    { key: "ajustes", label: "Ajustes", adminOnly: true, icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className={`hidden lg:flex flex-col border-r border-border bg-card transition-all duration-300 ${isCollapsed ? "w-20" : "w-72"}`}>
        <div className="p-6">
          <Link to="/" className={`flex items-center font-display ${isCollapsed ? "justify-center" : "gap-3"}`}>
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-lg font-bold text-primary-foreground">M</div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <div className="text-base font-semibold leading-tight text-navy-deep whitespace-nowrap">Profe Marcos</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground whitespace-nowrap">CHACÓN-CASTRO</div>
              </div>
            )}
          </Link>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-4 scrollbar-hide">
          {!isCollapsed && <div className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Menú principal</div>}
          {nav.filter(n => !n.adminOnly || isAdmin).map((n) => {
            const Icon = n.icon;
            return (
              <button key={n.key} onClick={() => setSection(n.key)} title={isCollapsed ? n.label : undefined}
                className={`w-full flex items-center rounded-lg py-3 text-sm font-medium transition-colors ${
                  isCollapsed ? "justify-center px-0" : "gap-3 px-4"
                } ${
                  section === n.key ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                }`}>
                <Icon className="h-5 w-5 shrink-0" />
                {!isCollapsed && <span>{n.label}</span>}
              </button>
            );
          })}
        </nav>
        <div className="border-t border-border p-4 flex flex-col gap-2">
          <button onClick={() => setIsCollapsed(!isCollapsed)} title={isCollapsed ? "Expandir" : undefined}
            className={`flex w-full items-center rounded-lg py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 ${isCollapsed ? "justify-center px-0" : "gap-3 px-4"}`}>
            {isCollapsed ? <PanelLeftOpen className="h-5 w-5 shrink-0" /> : <PanelLeftClose className="h-5 w-5 shrink-0" />}
            {!isCollapsed && <span>Contraer menú</span>}
          </button>
          
          <button onClick={() => {
            if (window.confirm("¿Estás seguro de que deseas cerrar sesión?")) {
              signOut().then(() => navigate({ to: "/auth" }));
            }
          }} title={isCollapsed ? "Cerrar sesión" : undefined}
            className={`flex w-full items-center rounded-lg py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 ${isCollapsed ? "justify-center px-0" : "gap-3 px-4"}`}>
            <LogOut className="h-5 w-5 shrink-0" />
            {!isCollapsed && <span>Cerrar sesión</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="flex h-20 items-center justify-between border-b border-border bg-background px-6 lg:px-10">
          <div className="flex items-center gap-4">
            {/* Mobile Menu Toggle */}
            <button className="lg:hidden p-2 -ml-2 text-foreground" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <h1 className="font-display text-2xl text-navy-deep hidden sm:block">Gestión de contenido</h1>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="text-right hidden sm:block">
              <p className="font-medium text-navy-deep">{user?.email}</p>
              <p className="text-xs text-muted-foreground">{isAdmin ? "Administrador" : "Editor"}</p>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-lg font-semibold text-foreground uppercase border border-border">
              {user?.email?.charAt(0)}
            </div>
          </div>
        </header>
        
        {/* Mobile Nav Drawer/Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-b border-border bg-card shadow-sm p-2 animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-1 max-h-[60vh] overflow-y-auto p-2">
              <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Menú principal</div>
              {nav.filter(n => !n.adminOnly || isAdmin).map((n) => {
                const Icon = n.icon;
                return (
                  <button key={n.key} onClick={() => { setSection(n.key); setIsMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      section === n.key ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"
                    }`}>
                    <Icon className="h-5 w-5 shrink-0" />
                    {n.label}
                  </button>
                );
              })}
              <div className="my-2 h-px bg-border" />
              <button onClick={() => {
                if (window.confirm("¿Cerrar sesión?")) {
                  signOut().then(() => navigate({ to: "/auth" }));
                }
              }}
                className="w-full flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10">
                <LogOut className="h-5 w-5 shrink-0" />
                Cerrar sesión
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5 lg:p-10">
          <div className="mx-auto max-w-5xl">
            {section === "dashboard" && <Dashboard />}
            {section === "sobre-mi" && <AboutManager />}
            {section === "servicios" && <ServicesManager />}
            {section === "congresos" && <CongressesManager />}
            {section === "investigacion" && <PublicationsManager />}
            {section === "recursos" && <ResourcesManager />}
            {section === "mensajes" && <MessagesManager />}
            {section === "usuarios" && isAdmin && <UsersManager />}
            {section === "ajustes" && isAdmin && <SettingsManager />}
          </div>
        </div>
      </main>
    </div>
  );
}

// =============== Dashboard ===============
function Dashboard() {
  const [stats, setStats] = useState({ services: 0, pubs: 0, resources: 0, messages: 0, unread: 0 });
  useEffect(() => {
    (async () => {
      const [s, p, r, mAll, mUnread] = await Promise.all([
        supabase.from("services").select("*", { count: "exact", head: true }),
        supabase.from("publications").select("*", { count: "exact", head: true }),
        supabase.from("resources").select("*", { count: "exact", head: true }),
        supabase.from("contact_messages").select("*", { count: "exact", head: true }),
        supabase.from("contact_messages").select("*", { count: "exact", head: true }).eq("is_read", false),
      ]);
      setStats({
        services: s.count ?? 0, pubs: p.count ?? 0, resources: r.count ?? 0,
        messages: mAll.count ?? 0, unread: mUnread.count ?? 0,
      });
    })();
  }, []);
  const cards = [
    { label: "Servicios", value: stats.services },
    { label: "Publicaciones", value: stats.pubs },
    { label: "Recursos", value: stats.resources },
    { label: "Mensajes", value: stats.messages, highlight: stats.unread > 0 ? `${stats.unread} sin leer` : undefined },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</div>
          <div className="mt-3 font-display text-4xl text-navy-deep">{c.value}</div>
          {c.highlight && <div className="mt-1 text-xs font-medium text-primary">{c.highlight}</div>}
        </div>
      ))}
    </div>
  );
}

// =============== Settings Manager ===============
function SettingsManager() {
  const [config, setConfig] = useState({ whatsapp: "", whatsapp_display: "", email: "", email_alt: "" });
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data } = await supabase.from("site_config").select("*").single();
    if (data) setConfig(data);
  }, []);

  useEffect(() => { load(); }, [load]);

  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const { error } = await supabase.from("site_config").update(config).eq("id", (config as any).id || "not-existing-wait-config-is-singleton").not("id", "is", null);
    
    // As it is a singleton, it's better to update everything without ID, but Supabase requires an ID for updates if RLS is strict,
    // Actually, we can fetch the ID in load.
    const { data: current } = await supabase.from("site_config").select("id").single();
    if (current?.id) {
      const { error: upErr } = await supabase.from("site_config").update({
        whatsapp: config.whatsapp,
        whatsapp_display: config.whatsapp_display,
        email: config.email,
        email_alt: config.email_alt
      }).eq("id", current.id);
      
      if (upErr) setMsg("Error al guardar: " + upErr.message);
      else setMsg("Configuración guardada exitosamente.");
    } else {
      setMsg("Error: No se encontró la configuración en la base de datos.");
    }
    
    setBusy(false);
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="font-display text-2xl text-navy-deep">Ajustes Generales</h2>
        <p className="mt-1 text-sm text-muted-foreground">Actualiza la información de contacto global del sitio.</p>
      </div>
      
      {msg && <div className="rounded-lg bg-primary/10 px-4 py-3 text-sm font-medium text-primary">{msg}</div>}

      <form onSubmit={save} className="max-w-2xl space-y-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">WhatsApp (Número para Link)</label>
            <input required value={config.whatsapp} onChange={e => setConfig({...config, whatsapp: e.target.value})} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition focus:border-primary" placeholder="Ej: 573172802252" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">WhatsApp (Texto a mostrar)</label>
            <input required value={config.whatsapp_display} onChange={e => setConfig({...config, whatsapp_display: e.target.value})} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition focus:border-primary" placeholder="Ej: +57 317 280 2252" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Correo Electrónico</label>
            <input required type="email" value={config.email} onChange={e => setConfig({...config, email: e.target.value})} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition focus:border-primary" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Correo Alterno</label>
            <input required type="email" value={config.email_alt} onChange={e => setConfig({...config, email_alt: e.target.value})} className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition focus:border-primary" />
          </div>
        </div>
        <div className="pt-4 text-right">
          <button type="submit" disabled={busy} className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-50">
            {busy ? "Guardando..." : "Guardar cambios"}
          </button>
        </div>
      </form>
    </div>
  );
}

// =============== About Manager ===============
type About = { id: string; headline: string; bio: string; location: string | null; photo_url: string | null };
type Credential = { id: string; title: string; detail: string | null; icon: string | null; position: number };
type Timeline = { id: string; year: string; title: string; description: string | null; position: number };

function AboutManager() {
  const [about, setAbout] = useState<About | null>(null);
  const [creds, setCreds] = useState<Credential[]>([]);
  const [tl, setTl] = useState<Timeline[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [{ data: a }, { data: c }, { data: t }] = await Promise.all([
      supabase.from("about_content").select("*").limit(1).maybeSingle(),
      supabase.from("about_credentials").select("*").order("position"),
      supabase.from("about_timeline").select("*").order("position"),
    ]);
    setAbout(a); setCreds(c ?? []); setTl(t ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const saveAbout = async () => {
    if (!about) return;
    const { error } = await supabase.from("about_content").update({
      headline: about.headline, bio: about.bio, location: about.location, photo_url: about.photo_url,
    }).eq("id", about.id);
    setMsg(error ? `Error: ${error.message}` : "Guardado ✓");
    setTimeout(() => setMsg(null), 2500);
  };

  return (
    <div className="space-y-10">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h2 className="font-display text-xl text-navy-deep">Presentación</h2>
        {about ? (
          <div className="mt-5 space-y-4">
            <Field label="Titular" value={about.headline} onChange={(v) => setAbout({ ...about, headline: v })} />
            <TextareaField label="Biografía" value={about.bio} onChange={(v) => setAbout({ ...about, bio: v })} rows={6} />
            <Field label="Ubicación" value={about.location ?? ""} onChange={(v) => setAbout({ ...about, location: v })} />
            <Field label="URL de foto (opcional)" value={about.photo_url ?? ""} onChange={(v) => setAbout({ ...about, photo_url: v })} />
            <div className="flex items-center gap-3">
              <button onClick={saveAbout} className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">Guardar</button>
              {msg && <span className="text-sm text-muted-foreground">{msg}</span>}
            </div>
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">Cargando…</p>
        )}
      </div>

      <CrudList<Credential>
        title="Credenciales"
        table="about_credentials"
        items={creds}
        onChange={load}
        fields={[
          { key: "title", label: "Título" },
          { key: "detail", label: "Detalle" },
          { key: "icon", label: "Icono (lucide)", placeholder: "GraduationCap" },
          { key: "position", label: "Orden", type: "number" },
        ]}
      />

      <CrudList<Timeline>
        title="Hitos de trayectoria"
        table="about_timeline"
        items={tl}
        onChange={load}
        fields={[
          { key: "year", label: "Año" },
          { key: "title", label: "Título" },
          { key: "description", label: "Descripción", textarea: true },
          { key: "position", label: "Orden", type: "number" },
        ]}
      />
    </div>
  );
}

// =============== Services Manager ===============
type Service = { id: string; title: string; description: string; icon: string | null; audience: string | null; position: number; is_active: boolean };

function ServicesManager() {
  const [items, setItems] = useState<Service[]>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("services").select("*").order("position");
    setItems(data ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  return (
    <CrudList<Service>
      title="Servicios"
      table="services"
      items={items}
      onChange={load}
      fields={[
        { key: "title", label: "Título" },
        { key: "description", label: "Descripción", textarea: true },
        { key: "icon", label: "Icono (lucide)", placeholder: "Sparkles" },
        { key: "audience", label: "Audiencia" },
        { key: "position", label: "Orden", type: "number" },
        { key: "is_active", label: "Activo", type: "checkbox" },
      ]}
    />
  );
}

// =============== Congresses Manager ===============
type Congress = { id: string; type: string; title: string; place: string; position: number; is_active: boolean };

function CongressesManager() {
  const [items, setItems] = useState<Congress[]>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("congresses").select("*").order("position");
    setItems(data ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  return (
    <CrudList<Congress>
      title="Congresos & Redes"
      table="congresses"
      items={items}
      onChange={load}
      fields={[
        { key: "type", label: "Tipo (Ej. Conferencia)" },
        { key: "title", label: "Título" },
        { key: "place", label: "Alcance (Ej. Internacional)" },
        { key: "position", label: "Orden", type: "number" },
        { key: "is_active", label: "Activo", type: "checkbox" },
      ]}
    />
  );
}

// =============== Publications Manager ===============
type Publication = { id: string; title: string; authors: string | null; venue: string | null; year: number | null; kind: string | null; url: string | null; abstract: string | null; is_featured: boolean; position: number };

function PublicationsManager() {
  const [items, setItems] = useState<Publication[]>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("publications").select("*").order("year", { ascending: false });
    setItems(data ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  return (
    <CrudList<Publication>
      title="Publicaciones"
      table="publications"
      items={items}
      onChange={load}
      fields={[
        { key: "title", label: "Título" },
        { key: "authors", label: "Autores" },
        { key: "venue", label: "Revista / Congreso" },
        { key: "year", label: "Año", type: "number" },
        { key: "kind", label: "Tipo", placeholder: "Artículo, Ponencia…" },
        { key: "url", label: "Enlace (DOI/URL)" },
        { key: "abstract", label: "Resumen", textarea: true },
        { key: "is_featured", label: "Destacada", type: "checkbox" },
        { key: "position", label: "Orden", type: "number" },
      ]}
    />
  );
}

// =============== Resources Manager (with file upload) ===============
type Resource = { id: string; title: string; description: string | null; category: string | null; icon: string | null; file_url: string | null; external_url: string | null; is_featured: boolean; position: number };

function ResourcesManager() {
  const [items, setItems] = useState<Resource[]>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("resources").select("*").order("position");
    setItems(data ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const uploadFile = async (id: string, file: File) => {
    const path = `resources/${id}/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("site-media").upload(path, file, { upsert: true });
    if (error) { alert(error.message); return; }
    await supabase.from("resources").update({ file_url: path }).eq("id", id);
    load();
  };

  return (
    <div className="space-y-6">
      <CrudList<Resource>
        title="Recursos"
        table="resources"
        items={items}
        onChange={load}
        fields={[
          { key: "title", label: "Título" },
          { key: "description", label: "Descripción", textarea: true },
          { key: "category", label: "Categoría" },
          { key: "icon", label: "Icono (lucide)" },
          { key: "external_url", label: "URL externa (opcional)" },
          { key: "is_featured", label: "Destacado", type: "checkbox" },
          { key: "position", label: "Orden", type: "number" },
        ]}
        extraRow={(r) => (
          <div className="mt-3 flex items-center gap-3 border-t border-border/60 pt-3">
            <label className="text-xs text-muted-foreground">
              Archivo:{" "}
              <input type="file" className="text-xs"
                onChange={(e) => e.target.files?.[0] && uploadFile(r.id, e.target.files[0])} />
            </label>
            {r.file_url && <span className="text-xs text-primary">✓ {r.file_url.split("/").pop()}</span>}
          </div>
        )}
      />
    </div>
  );
}

// =============== Messages Manager ===============
type ContactMsg = { id: string; name: string; email: string; institution: string | null; inquiry_type: string | null; message: string; is_read: boolean; created_at: string };

function MessagesManager() {
  const [items, setItems] = useState<ContactMsg[]>([]);
  const load = useCallback(async () => {
    const { data } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
    setItems(data ?? []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const toggleRead = async (id: string, is_read: boolean) => {
    await supabase.from("contact_messages").update({ is_read: !is_read }).eq("id", id);
    load();
  };
  const remove = async (id: string) => {
    if (!confirm("¿Eliminar este mensaje?")) return;
    await supabase.from("contact_messages").delete().eq("id", id);
    load();
  };

  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl text-navy-deep">Bandeja de entrada ({items.length})</h2>
      {items.length === 0 && <p className="text-sm text-muted-foreground">Aún no hay mensajes.</p>}
      {items.map((m) => (
        <div key={m.id} className={`rounded-2xl border p-5 shadow-soft ${m.is_read ? "border-border bg-card" : "border-primary/40 bg-primary/5"}`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="font-semibold text-navy-deep">{m.name} <span className="ml-2 text-xs font-normal text-muted-foreground">{new Date(m.created_at).toLocaleString("es-CO")}</span></div>
              <div className="text-sm text-muted-foreground">
                <a href={`mailto:${m.email}`} className="text-primary hover:underline">{m.email}</a>
                {m.institution && <> · {m.institution}</>}
                {m.inquiry_type && <> · <span className="rounded-full bg-secondary px-2 py-0.5 text-xs">{m.inquiry_type}</span></>}
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toggleRead(m.id, m.is_read)} className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium">
                {m.is_read ? "Marcar no leído" : "Marcar leído"}
              </button>
              <button onClick={() => remove(m.id)} className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">Eliminar</button>
            </div>
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm text-foreground">{m.message}</p>
        </div>
      ))}
    </div>
  );
}

// =============== Users Manager (admin only) ===============
type ProfileRow = { id: string; email: string | null; full_name: string | null; roles: string[] };

function UsersManager() {
  const [rows, setRows] = useState<ProfileRow[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [{ data: profiles }, { data: roles }] = await Promise.all([
      supabase.from("profiles").select("id, email, full_name"),
      supabase.from("user_roles").select("user_id, role"),
    ]);
    const byUser = new Map<string, string[]>();
    (roles ?? []).forEach((r: { user_id: string; role: string }) => {
      byUser.set(r.user_id, [...(byUser.get(r.user_id) ?? []), r.role]);
    });
    setRows((profiles ?? []).map((p: { id: string; email: string | null; full_name: string | null }) => ({
      ...p, roles: byUser.get(p.id) ?? [],
    })));
  }, []);
  useEffect(() => { load(); }, [load]);

  const setRole = async (userId: string, role: "admin" | "editor", enable: boolean) => {
    if (enable) {
      const { error } = await supabase.from("user_roles").insert({ user_id: userId, role });
      if (error && !error.message.includes("duplicate")) { setMsg(error.message); return; }
    } else {
      const { error } = await supabase.from("user_roles").delete().eq("user_id", userId).eq("role", role);
      if (error) { setMsg(error.message); return; }
    }
    setMsg("Actualizado ✓");
    setTimeout(() => setMsg(null), 2000);
    load();
  };

  return (
    <div>
      <h2 className="font-display text-xl text-navy-deep">Usuarios y roles</h2>
      <p className="mt-1 text-sm text-muted-foreground">Asigna los roles <strong>admin</strong> (control total) o <strong>editor</strong> (edición de contenido) a las cuentas registradas.</p>
      {msg && <p className="mt-3 text-sm text-primary">{msg}</p>}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
        <table className="w-full text-sm">
          <thead className="bg-secondary/50 text-left">
            <tr>
              <th className="px-4 py-3 font-semibold">Nombre</th>
              <th className="px-4 py-3 font-semibold">Correo</th>
              <th className="px-4 py-3 font-semibold">Admin</th>
              <th className="px-4 py-3 font-semibold">Editor</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-border">
                <td className="px-4 py-3">{r.full_name ?? "—"}</td>
                <td className="px-4 py-3 text-muted-foreground">{r.email}</td>
                <td className="px-4 py-3">
                  <input type="checkbox" checked={r.roles.includes("admin")}
                    onChange={(e) => setRole(r.id, "admin", e.target.checked)} />
                </td>
                <td className="px-4 py-3">
                  <input type="checkbox" checked={r.roles.includes("editor")}
                    onChange={(e) => setRole(r.id, "editor", e.target.checked)} />
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-6 text-center text-muted-foreground">Aún no hay usuarios registrados.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// =============== Generic CRUD List ===============
type FieldDef<T> = {
  key: keyof T & string;
  label: string;
  type?: "text" | "number" | "checkbox";
  textarea?: boolean;
  placeholder?: string;
};

function CrudList<T extends { id: string; position?: number }>({
  title, table, items, onChange, fields, extraRow,
}: {
  title: string;
  table: "about_credentials" | "about_timeline" | "services" | "publications" | "resources";
  items: T[];
  onChange: () => void;
  fields: FieldDef<T>[];
  extraRow?: (item: T) => React.ReactNode;
}) {
  const [editing, setEditing] = useState<Record<string, Partial<T>>>({});
  const [creating, setCreating] = useState<Partial<T> | null>(null);
  const [busy, setBusy] = useState(false);

  const startEdit = (item: T) => setEditing((e) => ({ ...e, [item.id]: { ...item } }));
  const cancelEdit = (id: string) => setEditing((e) => { const n = { ...e }; delete n[id]; return n; });
  const save = async (id: string) => {
    setBusy(true);
    const patch = editing[id];
    const { error } = await supabase.from(table).update(patch as never).eq("id", id);
    setBusy(false);
    if (error) { alert(error.message); return; }
    cancelEdit(id); onChange();
  };
  const remove = async (id: string) => {
    if (!confirm("¿Eliminar este elemento?")) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) { alert(error.message); return; }
    onChange();
  };
  const create = async () => {
    if (!creating) return;
    setBusy(true);
    const { error } = await supabase.from(table).insert(creating as never);
    setBusy(false);
    if (error) { alert(error.message); return; }
    setCreating(null); onChange();
  };

  const emptyItem = () => {
    const o: Record<string, unknown> = {};
    fields.forEach((f) => { o[f.key] = f.type === "checkbox" ? false : f.type === "number" ? 0 : ""; });
    return o as Partial<T>;
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl text-navy-deep">{title}</h2>
        {!creating && (
          <button onClick={() => setCreating(emptyItem())}
            className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
            + Añadir
          </button>
        )}
      </div>

      {creating && (
        <div className="mt-5 rounded-xl border border-primary/30 bg-primary/5 p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map((f) => (
              <FieldRenderer key={f.key} field={f}
                value={creating[f.key] as never}
                onChange={(v) => setCreating({ ...creating, [f.key]: v } as Partial<T>)} />
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <button onClick={create} disabled={busy} className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">Crear</button>
            <button onClick={() => setCreating(null)} className="rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold">Cancelar</button>
          </div>
        </div>
      )}

      <div className="mt-5 space-y-3">
        {items.length === 0 && !creating && <p className="text-sm text-muted-foreground">Sin elementos.</p>}
        {items.map((item) => {
          const isEditing = !!editing[item.id];
          const draft = editing[item.id];
          return (
            <div key={item.id} className="rounded-xl border border-border bg-background p-4">
              {isEditing ? (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {fields.map((f) => (
                      <FieldRenderer key={f.key} field={f}
                        value={draft?.[f.key] as never}
                        onChange={(v) => setEditing((e) => ({ ...e, [item.id]: { ...e[item.id], [f.key]: v } }))} />
                    ))}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => save(item.id)} disabled={busy} className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">Guardar</button>
                    <button onClick={() => cancelEdit(item.id)} className="rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold">Cancelar</button>
                  </div>
                </>
              ) : (
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex-1 space-y-1 text-sm">
                    {fields.slice(0, 3).map((f) => {
                      const v = item[f.key] as unknown;
                      if (v === null || v === "" || v === undefined) return null;
                      return (
                        <div key={f.key}>
                          <span className="text-xs uppercase tracking-wider text-muted-foreground">{f.label}: </span>
                          <span className="text-foreground">{String(v)}</span>
                        </div>
                      );
                    })}
                    {extraRow?.(item)}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(item)} className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium">Editar</button>
                    <button onClick={() => remove(item.id)} className="rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">Eliminar</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FieldRenderer<T>({ field, value, onChange }: { field: FieldDef<T>; value: unknown; onChange: (v: unknown) => void }) {
  const cls = "mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";
  if (field.type === "checkbox") {
    return (
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
        {field.label}
      </label>
    );
  }
  return (
    <div className={field.textarea ? "sm:col-span-2" : ""}>
      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{field.label}</label>
      {field.textarea ? (
        <textarea rows={3} className={cls} placeholder={field.placeholder}
          value={value == null ? "" : String(value)}
          onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input type={field.type ?? "text"} className={cls} placeholder={field.placeholder}
          value={value == null ? "" : String(value)}
          onChange={(e) => onChange(field.type === "number" ? Number(e.target.value) : e.target.value)} />
      )}
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
    </div>
  );
}

function TextareaField({ label, value, onChange, rows = 4 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
    </div>
  );
}
