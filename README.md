# Portfolio — Emmanuel Cruz (Full Stack Developer)

Portfolio personal desarrollado como aplicación full stack con **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4** y **Supabase** (**PostgreSQL**). Incluye soporte bilingüe (**español / inglés**) mediante **next-intl**.

## 🌐 Deploy en producción

**Demo:** https://emmanuel-cruz-dev.vercel.app/

---

## Captura del proyecto

![Vista previa del portfolio de Emmanuel Cruz](https://emmanuel-cruz-dev.vercel.app/images/preview.webp)

---

## 📌 Estado actual del proyecto

### ✅ Completado (Parte pública)

Toda la experiencia pública del portfolio se encuentra implementada y en producción:

- **Inicio:**
  - Hero con presentación personal y nube interactiva de tecnologías.
  - Sección de estadísticas y sección **Sobre mí**.
  - Secciones destacadas de **Educación**, **Experiencia** y **Proyectos**.
  - Sección de **Skills / Tecnologías** categorizadas.
  - Sección de llamado a la acción (CTA).
- **Proyectos:**
  - Listado paginado con búsqueda y filtros por tipo, área y destacados.
  - Páginas de detalle con descripción, desafíos, highlights, tecnologías y enlaces.
- **Experiencia:**
  - Listado paginado con búsqueda y filtros por tipo, área y destacados.
  - Páginas de detalle con información del rol, empresa, tecnologías y enlaces relacionados.
- **Educación:**
  - Listado paginado con búsqueda y filtros por tipo, área y destacados.
- **Contacto:**
  - Formulario con validación, envío de mensajes, límite diario de envíos y notificaciones.
  - Acceso directo a descarga de CV, copia de email al portapapeles y enlaces a GitHub y LinkedIn.
- **Internacionalización y UI:**
  - Selector de idioma y traducción tanto de la interfaz como de campos JSON localizados en la base de datos.
  - Selector de tema claro/oscuro, barra de progreso de scroll, botón de volver arriba y animaciones.

### 🚧 En progreso (Autenticación y Dashboard Admin)

La estructura de rutas y la protección de sesión ya están configuradas, pero las vistas y flujos de administración se encuentran en desarrollo:

- **Autenticación:** Interfaz base de login creada; lógica de autenticación y recuperación de contraseña pendiente.
- **Dashboard**
  - Layout protegido.
  - Rutas creadas como placeholders para el futuro CRUD de:
    - `projects`
    - `experience`
    - `education`

---

## 🛠️ Stack tecnológico

- **Framework y Lenguaje:** Next.js `16` (App Router), React `19`, TypeScript
- **Estilos y Componentes UI:** Tailwind CSS `4`, shadcn/ui, Magic UI, Radix UI
- **Animaciones e Iconografía:** Motion, Lucide React, React Icons, Embla Carousel, Sonner
- **Formularios y Validación:** React Hook Form, Zod
- **Estado:** Zustand
- **Internacionalización:** `next-intl`
- **Backend y Base de Datos:** Supabase (PostgreSQL)
- **Email:** EmailJS
- **Deploy:** Vercel

---

## 🗂️ Estructura del proyecto

```text
src/
├── app/
│   ├── globals.css
│   └── [locale]/
│       ├── (public)/          # Rutas públicas: home, projects, experience, education, contact, auth
│       ├── dashboard/         # Rutas protegidas del futuro panel admin (en construcción)
│       ├── [...rest]/         # Catch-all para rutas no encontradas
│       ├── layout.tsx         # Layout raíz por locale (fuentes, NextIntlClientProvider, ThemeProvider)
│       └── not-found.tsx
├── components/
│   ├── icons/                 # Iconos custom
│   └── ui/                    # Componentes base shadcn/ui y Magic UI
├── config/
│   └── routes.ts              # Definición de rutas públicas, de auth y protegidas
├── features/                  # Arquitectura orientada a funcionalidades
│   ├── auth/
│   ├── contact/
│   ├── education/
│   ├── experience/
│   ├── home/
│   ├── projects/
│   └── technologies/
├── i18n/                      # Configuración de routing y request de next-intl
├── lib/
│   ├── supabase/              # Clientes Supabase (client, server, static, proxy)
│   └── utils/                 # Utilidades de fechas, metadata, paginación, búsqueda, stats, etc.
├── messages/                  # Diccionarios de traducción (es.json, en.json)
├── shared/                    # Componentes, hooks, constantes, providers y tipos compartidos
├── store/                     # Store de Zustand (tema)
├── types/                     # Tipos generados de Supabase (database.types.ts)
└── proxy.ts                   # Proxy/middleware de sesión Supabase + routing next-intl
```

---

## ⚙️ Configuración y ejecución local

### 1. Requisitos previos

- **Node.js** (v20+ recomendado)
- **pnpm**
- Proyecto en **Supabase** y cuenta/plantilla en **EmailJS**

### 2. Instalación de dependencias

```bash
pnpm install
```

### 3. Variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto tomando como base [`.env.example`](./.env.example):

```env
### EmailJS
NEXT_PUBLIC_SERVICE_ID=your_service_id
NEXT_PUBLIC_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_PUBLIC_KEY=your_public_key

### Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

### 4. Scripts disponibles

```bash
# Servidor de desarrollo
pnpm dev

# Build de producción
pnpm build

# Iniciar servidor de producción
pnpm start

# Linter
pnpm lint
```

La aplicación quedará disponible en `http://localhost:3000` (redirigiendo al locale por defecto `/es` o según configuración de `next-intl`).

---

## 🗺️ Próximos pasos

- [ ] Completar flujo de autenticación.
- [ ] Implementar el Dashboard de administración con tablas y formularios CRUD.
