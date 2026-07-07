import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader, SiteFooter, WhatsAppFloat } from "../components/site-chrome";
import { siteConfigQueryOptions } from "../lib/queries/config";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que buscas no existe o fue movida.
        </p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Esta página no cargó</h1>
        <p className="mt-2 text-sm text-muted-foreground">Algo salió mal. Intenta de nuevo.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Reintentar
          </button>
          <a href="/" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
            Ir al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Profe Marcos Chacón-Castro | Educación STEAM+H e Innovación" },
      { name: "description", content: "Marcos Chacón-Castro: educador, investigador y divulgador científico en educación matemática, metodologías activas e innovación educativa STEAM+H." },
      { name: "author", content: "Marcos Chacón-Castro" },
      { property: "og:title", content: "Profe Marcos Chacón-Castro | Educación STEAM+H e Innovación" },
      { property: "og:description", content: "Marcos Chacón-Castro: educador, investigador y divulgador científico en educación matemática, metodologías activas e innovación educativa STEAM+H." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Profe Marcos Chacón-Castro | Educación STEAM+H e Innovación" },
      { name: "twitter:description", content: "Marcos Chacón-Castro: educador, investigador y divulgador científico en educación matemática, metodologías activas e innovación educativa STEAM+H." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/5350e37f-552f-4e0c-b8fd-6a049f48453a/id-preview-bf5e6cb8--741e7ca5-c460-469f-95dc-59dcba7394aa.lovable.app-1781056350407.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/5350e37f-552f-4e0c-b8fd-6a049f48453a/id-preview-bf5e6cb8--741e7ca5-c460-469f-95dc-59dcba7394aa.lovable.app-1781056350407.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap" },
    ],
  }),
  loader: ({ context }) => {
    return context.queryClient.ensureQueryData(siteConfigQueryOptions);
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function SuppressHydrationWarnings() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          const originalError = console.error;
          console.error = function(...args) {
            if (typeof args[0] === 'string' && args[0].includes('A tree hydrated but some attributes of the server rendered HTML didn\\'t match')) return;
            originalError.apply(console, args);
          };
        `,
      }}
    />
  );
}

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <HeadContent />
        <SuppressHydrationWarnings />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useRouterState({ select: (s) => s.location });
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      <div suppressHydrationWarning className="min-h-screen bg-background text-foreground flex flex-col">
        {!isAdminRoute && <SiteHeader />}
        <main className="flex-1">
          <Outlet />
        </main>
        {!isAdminRoute && <SiteFooter />}
        {!isAdminRoute && <WhatsAppFloat />}
      </div>
    </QueryClientProvider>
  );
}

