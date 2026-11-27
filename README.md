# Portafolio — Santiago Grajales Franco

Portafolio profesional bilingüe (**ES/EN**) de Santiago Grajales Franco, desarrollador Full Stack en Medellín, Colombia.

Una sola página con secciones ancladas, tema claro/oscuro/sistema, proyecto destacado con tabs, línea de tiempo, formulario de contacto funcional y SEO completo.

> Estado: listo para desplegar. El despliegue en Vercel **no** se ejecutó desde este entorno.

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16.4.6 (App Router, Turbopack, Cache Components) |
| UI | React 19, TypeScript estricto, Tailwind CSS v4 (CSS-first) |
| i18n | next-intl 4 con rutas `/es` y `/en` |
| Tema | next-themes 0.4 (claro / oscuro / sistema, sin flash) |
| Animación | Motion 14 con `LazyMotion` y respeto a `prefers-reduced-motion` |
| Formulario | zod 4 + Route Handler + nodemailer (Gmail SMTP) |
| Iconos | lucide-react + react-icons (solo marcas tecnológicas) |
| Fuentes | Sora (títulos), Inter (cuerpo), JetBrains Mono (detalles) |

## Requisitos

- **Node.js ≥ 20.9** (definido en `package.json`; Vercel usa una versión compatible).
- npm 10+.

## Empezar

```bash
npm install
cp .env.example .env.local
# edita .env.local con tus variables
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). La raíz redirige a `/es`.

### Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con Turbopack. |
| `npm run build` | Build de producción. |
| `npm run start` | Sirve el build de producción. |
| `npm run lint` | ESLint 9. |
| `npm run typecheck` | Genera tipos de rutas y ejecuta `tsc --noEmit`. |

## Variables de entorno

Copia `.env.example` a `.env.local`. **Nunca subas `.env.local`.**

| Variable | Requerida | Uso |
|---|---|---|
| `SMTP_HOST` / `SMTP_PORT` | Sí, para enviar correos | Servidor SMTP. Con Gmail: `smtp.gmail.com` y `465`. |
| `SMTP_USER` / `SMTP_PASSWORD` | Sí, para enviar correos | Cuenta de Gmail y contraseña de aplicación (16 caracteres). |
| `CONTACT_TO_EMAIL` | Sí, para enviar correos | Correo que recibe los mensajes del formulario. |
| `CONTACT_FROM_EMAIL` | Sí, para enviar correos | Remitente visible. Con Gmail debe coincidir con `SMTP_USER`. |
| `NEXT_PUBLIC_SITE_URL` | Recomendada en producción | URL absoluta del sitio para canonical, hreflang, sitemap, robots, JSON-LD y OG. |

`NEXT_PUBLIC_SITE_URL` es pública (no es un secreto). Si no se define, la app usa `VERCEL_PROJECT_PRODUCTION_URL` en Vercel y `http://localhost:3000` en local. Para producción usa el dominio final, por ejemplo `https://tu-dominio.com`.

> `NEXT_PUBLIC_SITE_URL` y los metadatos se resuelven en **build time**. Si cambias el dominio, vuelve a desplegar.

## Estructura

```text
.
├── messages/
│   ├── es.json                 # Todos los textos visibles en español
│   └── en.json                 # Todos los textos visibles en inglés
├── public/projects/            # Capturas reales de CuidArte (1160×692)
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx      # html/body, fuentes, metadata, JSON-LD
│   │   │   ├── page.tsx        # Composición de la página
│   │   │   ├── opengraph-image.tsx
│   │   │   └── not-found.tsx
│   │   ├── api/contact/route.ts
│   │   ├── global-not-found.tsx  # 404 de URLs sin ruta (sin layout raíz)
│   │   ├── globals.css         # Tokens y estilos base
│   │   ├── icon.svg
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── forms/contact-form.tsx
│   │   ├── layout/             # Header, footer, barra de scroll
│   │   ├── projects/           # Tabs del proyecto
│   │   ├── providers/          # next-themes y Motion
│   │   ├── sections/           # Hero, About, Skills, Projects, Experience, Contact
│   │   └── ui/                 # Button, Card, Badge, Reveal, etc.
│   ├── data/                   # Datos reales del portafolio
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   ├── experience.ts
│   │   └── social.ts
│   ├── i18n/                   # Routing, navegación y mensajes
│   ├── lib/                    # Utilidades, zod, rate limit, fuentes, URL del sitio
│   └── proxy.ts                # Middleware de locales (Next 16)
├── .env.example
├── next.config.ts
└── package.json
```

## Dónde editar cada cosa

| Qué quieres cambiar | Archivo |
|---|---|
| Nombre, iniciales, email, ubicación, disponibilidad, tarjeta TypeScript | `src/data/profile.ts` |
| Habilidades y grupos | `src/data/skills.ts` |
| Icono de una tecnología | `src/components/ui/tech-icon.tsx` |
| Proyectos, versiones, stacks, links e imágenes | `src/data/projects.ts` |
| Fechas, empresa y tipo de formación/experiencia | `src/data/experience.ts` |
| GitHub, GitLab y correo | `src/data/social.ts` |
| Todos los textos visibles | `messages/es.json` y `messages/en.json` |
| Colores, tipografía fluida, radios, sombras y utilidades | `src/app/globals.css` (`@theme` y `:root` / `.dark`) |
| Fuentes de Google | `src/app/[locale]/layout.tsx` |
| Metadata, canonical, hreflang, OG y JSON-LD | `src/app/[locale]/layout.tsx` |
| Imagen Open Graph | `src/app/[locale]/opengraph-image.tsx` |
| Sitemap y robots | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Validación del formulario | `src/lib/contact-schema.ts` |
| Envío por SMTP (Gmail) | `src/app/api/contact/route.ts` |
| Límite de frecuencia | `src/lib/rate-limit.ts` |
| URL absoluta del sitio | `NEXT_PUBLIC_SITE_URL` en `.env.local` |

## Textos y traducciones

Todo el copy está en `messages/es.json` y `messages/en.json`. Los componentes solo usan claves de traducción.

Namespaces actuales:

- `Metadata`, `Common`, `Nav`, `Hero`, `About`, `Skills`, `Projects`, `Experience`, `Contact`, `Social`, `Footer`, `NotFound`.

Puntos importantes:

- `About.paragraphs`, `About.approach.items`, `Projects.items.<id>.versions.<version>.highlights` y `Experience.items.<id>.tags` son arrays; se leen con `t.raw(...)`.
- Cada clave debe existir en **ambos** archivos. Si agregas una clave en `es.json`, agrégala en `en.json`.
- El inglés está escrito en un nivel B1, simple y directo.
- `About.facts.languagesValue` contiene el nivel de inglés (B1).
- No pongas texto visible directamente en los componentes; usa `messages`.

## Contacto y correo

El formulario envía un POST a `src/app/api/contact/route.ts` con:

1. **Validación zod** en cliente y servidor (`src/lib/contact-schema.ts`).
2. **Honeypot** invisible (`website`); si se rellena, responde `200` sin enviar.
3. **Rate limit** simple por IP: 3 intentos por minuto (`src/lib/rate-limit.ts`).
4. **Envío por SMTP** con `nodemailer` (Gmail por defecto), usando `SMTP_*`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL`.

### Configurar Gmail SMTP

1. Activa la verificación en 2 pasos en la cuenta de Google.
2. Crea una **contraseña de aplicación** en [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
3. Copia `.env.example` a `.env.local` y completa:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=santiagogf135@gmail.com
SMTP_PASSWORD=xxxxxxxxxxxxxxxx
CONTACT_TO_EMAIL=santiagogf135@gmail.com
CONTACT_FROM_EMAIL="Portafolio <santiagogf135@gmail.com>"
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Reinicia `npm run dev`.
5. Prueba desde `/es#contact` y `/en#contact`.

Notas:

- Google muestra la contraseña de aplicación con espacios; el código los elimina, pero puedes guardarla sin espacios.
- Gmail permite unos 500 destinatarios por día. Para un portafolio es suficiente; si algún día necesitas más volumen o un remitente con dominio propio, se puede migrar a Resend u otro proveedor.
- Si faltan variables, el Route Handler responde `503` y el cliente muestra un error genérico; el detalle queda en el log del servidor.
- El rate limit es en memoria: en Vercel cada instancia serverless tiene su propia memoria. Frena abuso casual, pero no es un limitador distribuido. Para algo más estricto, usa un store compartido (Redis/Upstash) en una siguiente iteración.
- Nunca pongas la contraseña en el código ni en `NEXT_PUBLIC_*`.
- `CONTACT_FROM_EMAIL` debe usar la misma cuenta que `SMTP_USER`; Gmail reescribe el remitente si no coincide.

## Agregar un proyecto

La UI es genérica: se alimenta del array `projects` y de las claves de mensajes.

1. Abre `src/data/projects.ts` y agrega un objeto:

```ts
{
  id: "mi-proyecto",
  title: "Mi proyecto",
  featured: false,
  versions: [
    {
      id: "web",
      stack: ["Next.js", "TypeScript"],
      repoUrl: "https://github.com/tu-usuario/mi-proyecto",
      demoUrl: "https://mi-proyecto.com",
      image: "/projects/mi-proyecto.png",
    },
  ],
}
```

2. Agrega una imagen en `public/projects/` con proporción **1160 × 692** (la que usa la tarjeta) para evitar saltos de layout.
3. Agrega los textos en **ambos** archivos de mensajes, debajo de `Projects.items`:

```json
"mi-proyecto": {
  "tagline": "Una frase corta del proyecto.",
  "summary": "Contexto, problema y qué hace el proyecto.",
  "versions": {
    "web": {
      "tab": "Web",
      "description": "Qué construiste y con qué.",
      "role": "Backend y frontend",
      "highlights": ["Una característica real", "Otra característica real"],
      "imageAlt": "Descripción de la captura o mockup"
    }
  }
}
```

4. Si el proyecto tiene una sola versión, no se muestran tabs. Si tiene varias, aparecen automáticamente.
5. Si dejas `repoUrl` o `demoUrl` como `TODO`, la UI muestra “Repositorio: Enlace pendiente” en vez de un enlace roto.
6. `featured: true` muestra la insignia “Proyecto destacado”. Usa solo la información verificada; no inventes métricas ni testimonios.

## Agregar experiencia o formación

1. Agrega un objeto a `timeline` en `src/data/experience.ts`:

```ts
{
  id: "nueva-etapa",
  kind: "work", // "work" | "education"
  organization: "Nombre de la empresa o [TODO]",
  period: { start: "2026-01", end: "2026-12", precision: "month" },
}
```

- Usa `period: TODO` si no conoces las fechas.
- `precision: "day"` muestra día, mes y año; `"month"` solo mes y año.
- Agrega `Experience.items.nueva-etapa` en ambos idiomas con `role`, `description` y `tags`.

## Diseño

- **Tailwind v4 es CSS-first**: no hay `tailwind.config.ts`. Los tokens están en `src/app/globals.css` dentro de `@theme inline`, y los valores de tema en `:root` / `.dark`.
- Cambia los colores en `:root` (claro) y `.dark` (oscuro). Mantén el contraste AA; el turquesa claro es decorativo y no debe usarse para texto pequeño.
- Las fuentes se cargan con `next/font/google` en el layout, con `display: "swap"`.
- Las capturas de CuidArte viven en `public/projects/` a 1160 × 692 px; `next/image` genera los tamaños y formatos modernos. Para la versión Flutter, la captura móvil se compuso en un marco de teléfono con el fondo de la marca.

## SEO

- Metadata por idioma con canonical, `hreflang` (`es`, `en`, `x-default`), Open Graph y Twitter Card.
- Imagen OG generada con `ImageResponse`, estática por locale, en `/es/opengraph-image/default` y `/en/opengraph-image/default`. El texto alternativo se genera desde `generateImageMetadata`, así que respeta el idioma.
- JSON-LD `Person` con nombre, puesto, email, ubicación, SENA, GitHub/GitLab y tecnologías.
- `sitemap.xml` y `robots.txt` generados desde `NEXT_PUBLIC_SITE_URL`.
- 404 con HTML renderizado en el servidor: `global-not-found.tsx` cubre cualquier URL sin ruta (incluido `/foo.bar`) y devuelve `404` con `<h1>`, título y `noindex`.
- Icono propio en `src/app/icon.svg`.

## Accesibilidad y rendimiento

- HTML semántico, landmarks, un solo `h1`, jerarquía de encabezados, skip link y foco visible.
- Tabs de proyectos con `tablist`/`tab`/`tabpanel`, roving `tabindex` y flechas/Home/End.
- Formulario con labels, `aria-invalid`, `aria-describedby`, estados `role="status"`/`role="alert"` y honeypot fuera del árbol accesible.
- `prefers-reduced-motion` desactiva hero, aurora, cursor, reveals, menú móvil, tema y spinner.
- `LazyMotion` con `domAnimation`, formulario y tabs en chunks diferidos, Hero como Server Component con animación CSS e imágenes con `next/image`.

Resultado de Lighthouse sobre el build de producción (Chrome headless):

| Categoría | Puntaje |
|---|---|
| Performance | **96–99** |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |

Métricas observadas: FCP 1.1 s · LCP 1.1 s · CLS 0 · TBT 120–230 ms. Los puntajes pueden variar según la máquina y la red.

## Desplegar en Vercel

No se ejecutó el despliegue desde este entorno. Pasos:

1. Sube el repositorio a GitHub o GitLab.
2. En [vercel.com/new](https://vercel.com/new), importa el repositorio.
3. Vercel detecta Next.js. Mantén:
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Install Command: `npm install`
   - Root Directory: la raíz del repo (si el proyecto está en una subcarpeta, selecciónala).
4. En **Environment Variables**, agrega para Production, Preview y Development:
   - `SMTP_HOST` (`smtp.gmail.com`)
   - `SMTP_PORT` (`465`)
   - `SMTP_USER`
   - `SMTP_PASSWORD` (contraseña de aplicación)
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL`
   - `NEXT_PUBLIC_SITE_URL` (el dominio final, por ejemplo `https://tu-dominio.com`)
5. Deploy.
6. Verifica:
   - `/` redirige a `/es`.
   - `/es` y `/en` cargan completos.
   - `/api/contact` responde (prueba el formulario).
   - `/sitemap.xml`, `/robots.txt`, `/es/opengraph-image/default` y `/en/opengraph-image/default`.
   - `/es/no-existe` y `/foo.bar` devuelven `404` con la página de error ya renderizada en el HTML (sin JavaScript).
7. Agrega el dominio personalizado en Vercel y configura el DNS.
8. Si cambias el dominio o `NEXT_PUBLIC_SITE_URL`, **vuelve a desplegar**: la metadata, el sitemap y las canónicas se generan en build time.
9. Si más adelante cambias de proveedor de correo (por ejemplo a Resend con un dominio propio), actualiza el Route Handler y las variables de entorno.

No se requiere `vercel.json`.

## TODOs pendientes

### Datos

- [x] **Repositorios de CuidArte** (3): `src/data/projects.ts` → `repoUrl` de `node`, `django` y `flutter`.
- [x] **Demos de CuidArte** (3): `src/data/projects.ts` → `demoUrl` de las tres versiones.
- [x] **Empresa de prácticas**: `src/data/experience.ts` → `organization` del item `practices` (Distrito Oriental SAS, prácticas en Tecnoparque SENA, sede Medellín).
- [x] **Empresa de ropa**: `src/data/experience.ts` → `organization` del item `clothing` (Estilo Único).
- [x] **Fechas de la empresa de ropa**: `src/data/experience.ts` → `period` del item `clothing` (feb 2024 – nov 2024).
- [x] **Empresa de colchones**: `src/data/experience.ts` → `organization` del item `mattress` (Colchones Primavera).
- [x] **Fechas de la empresa de colchones**: `src/data/experience.ts` → `period` del item `mattress` (nov 2022 – sept 2023).
- [x] **Nivel de inglés**: `messages/es.json` y `messages/en.json` → `About.facts.languagesValue` (B1).

### Assets

- [x] Capturas reales de las tres versiones en `public/projects/` a **1160 × 692 px** (PNG). La versión Flutter va compuesta en un marco de teléfono.
- [ ] Si agregas proyectos, añade sus imágenes con la misma proporción en `public/projects/`.

### Configuración

- [ ] Variables `SMTP_*`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` en Vercel.
- [ ] `NEXT_PUBLIC_SITE_URL` con el dominio final.

## Verificación final

- [x] `npm run typecheck` sin errores.
- [x] `npm run lint` sin warnings.
- [x] `npm run build` correcto; `/es`, `/en` y las OG quedan prerenderizadas.
- [x] ES/EN, tema claro/oscuro/sistema y selector de idioma conservando el ancla.
- [x] Responsive en 360 px, 768 px y 1280 px.
- [x] Formulario: validación, honeypot, rate limit y estados de carga/éxito/error.
- [x] `prefers-reduced-motion` respetado en CSS y JS, sin errores de hidratación.
- [x] `404` renderizado en el servidor: `/es/no-existe`, `/es/fr` y `/foo.bar` devuelven `404` con `<h1>`, título y `noindex` en el HTML inicial.
- [x] Sin texto visible hardcodeado en componentes (salvo claves de código y la marca).
- [x] Sin datos inventados: empresas, fechas, links y nivel de inglés están marcados como `[TODO]`.
- [x] Lighthouse: 96–99 / 100 / 100 / 100.
- [x] Envío real por Gmail SMTP probado desde la API y desde el formulario (2 correos).
- [x] Despliegue en Vercel **no ejecutado**.

## Contacto

- Correo: [santiagogf135@gmail.com](mailto:santiagogf135@gmail.com)
- GitHub: [github.com/Santygf2](https://github.com/Santygf2)
- GitLab: [gitlab.com/santiagogf135](https://gitlab.com/santiagogf135)
