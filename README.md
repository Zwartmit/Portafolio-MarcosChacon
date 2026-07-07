# Portafolio - Profe Marcos Chacón-Castro

Plataforma educativa y portafolio profesional desarrollado para **Marcos Chacón-Castro**, enfocado en la educación, metodologías activas (STEAM+H) y el desarrollo del pensamiento crítico.

Este proyecto web permite exhibir servicios, conferencias, artículos de investigación y gestionar solicitudes de asesoría directamente. Cuenta con un panel administrativo interno donde el propietario puede gestionar toda la información de forma dinámica.

## 🚀 Tecnologías Principales (Tech Stack)

Este proyecto está construido con herramientas de vanguardia para garantizar el máximo rendimiento, seguridad y experiencia de usuario (SEO optimizado, SSR, hidratación rápida):

- **[React](https://react.dev/) 18+**: Biblioteca principal para interfaces de usuario.
- **[TanStack Start](https://tanstack.com/start/latest)**: Framework Full-Stack moderno para React que ofrece Server-Side Rendering (SSR), enrutamiento seguro mediante tipos (Type-Safe Routing) y gestión de peticiones al servidor.
- **[Vite](https://vitejs.dev/)**: Empaquetador ultra rápido para el entorno de desarrollo y construcción final.
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework de utilidades para un diseño a medida, elegante y responsive.
- **[Shadcn UI](https://ui.shadcn.com/)** + **Radix UI**: Componentes de interfaz accesibles, personalizables y sin estilos predefinidos pesados.
- **[Supabase](https://supabase.com/)**: Plataforma de Backend-as-a-Service (BaaS) de código abierto utilizada para:
  - Base de Datos (PostgreSQL)
  - Autenticación (Email / Contraseña)
  - Políticas de seguridad a nivel de filas (RLS)

## 📦 Estructura del Proyecto

```
/Portafolio-MarcosChacon
├── src/                  # Código fuente de la aplicación
│   ├── assets/           # Imágenes y archivos estáticos
│   ├── components/       # Componentes reutilizables de UI y Layout (SiteHeader, SiteFooter)
│   ├── hooks/            # Hooks personalizados (ej. useAuth)
│   ├── integrations/     # Lógica de conexión externa (Cliente de Supabase y middlewares)
│   ├── lib/              # Utilidades, consultas (React Query) y constantes
│   └── routes/           # Sistema de enrutamiento basado en archivos (TanStack Router)
│       ├── _authenticated/ # Rutas protegidas (ej. Panel de Administración)
│       └── __root.tsx    # Ruta raíz principal del proyecto
├── supabase/             # Archivos de base de datos
│   ├── migrations/       # Historial de migraciones SQL
│   └── schema.sql        # Esquema principal de la base de datos local
├── .env                  # Variables de entorno (¡NO debe subirse al repositorio!)
└── package.json          # Dependencias y scripts de Node.js
```

## 🛠️ Instalación y Configuración Local

1. **Clonar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd Portafolio-MarcosChacon
   ```

2. **Instalar las dependencias:**
   Puedes usar `npm`, `yarn`, `pnpm` o `bun`.
   ```bash
   npm install
   ```

3. **Configurar las variables de entorno:**
   Crea un archivo llamado `.env` en la raíz del proyecto (este archivo será ignorado por Git). Necesitas pedirle al administrador del proyecto los valores para las siguientes variables:
   ```env
   SUPABASE_PROJECT_ID="..."
   SUPABASE_PUBLISHABLE_KEY="..."
   SUPABASE_URL="..."
   VITE_SUPABASE_PROJECT_ID="..."
   VITE_SUPABASE_PUBLISHABLE_KEY="..."
   VITE_SUPABASE_URL="..."
   SUPABASE_SERVICE_ROLE_KEY="..."
   ```

4. **Ejecutar el entorno de desarrollo:**
   ```bash
   npm run dev
   ```
   El sitio estará disponible normalmente en `http://localhost:3000` o el puerto que Vite indique en la terminal.

## 🏗️ Comandos Útiles

- `npm run dev`: Inicia el servidor de desarrollo en caliente (HMR).
- `npm run build`: Compila la aplicación optimizada para producción (Genera las carpetas `.output` y `.tanstack`).
- `npm run start`: Ejecuta el servidor usando los archivos compilados en el build (ideal para pruebas en modo de producción de forma local).

## 🔒 Panel Administrativo

El acceso a la edición del sitio web se encuentra en la ruta oculta `/admin`.
Solo los usuarios autenticados y con el rol adecuado en la base de datos de Supabase pueden acceder a esta sección para gestionar:
- Textos y servicios ofrecidos.
- Ajustes generales (Números de contacto, correos electrónicos).
- Lectura de mensajes enviados por el formulario de contacto de los clientes.

> **Nota para el desarrollador:** Cualquier ajuste crítico en las tablas de configuración dinámica debe acompañarse ejecutando los `.sql` pertinentes en el panel de SQL Editor de Supabase.

## 📄 Licencia

Este proyecto ha sido diseñado como un desarrollo privado y a medida para Marcos Chacón-Castro. Todos los derechos reservados ©.
