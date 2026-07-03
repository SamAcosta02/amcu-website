# Amistad Cumbres (AMCU) — Sitio web

Sitio web de la iglesia **Amistad Cumbres** en Cumbres, Monterrey. Construido con
**Next.js + Tailwind CSS** y un panel de administración **Sanity** para que cualquier
persona (sin saber programar) pueda actualizar eventos, prédicas, ministerios y más.

- Idioma: Español
- Páginas: Inicio, Nosotros, Prédicas, Ministerios, Visítanos
- Prédicas: se incrustan videos de **YouTube** y **Facebook**
- CMS: **Sanity Studio** integrado en `/studio`

> El sitio funciona desde el primer momento con **contenido de ejemplo** (tomado de
> los flyers de Instagram). Cuando conectes Sanity, ese contenido se reemplaza por
> el que edites en el panel.

---

## 1. Requisitos

- [Node.js](https://nodejs.org/) 18.17 o superior
- npm (incluido con Node)

## 2. Instalar y correr en local

```bash
cd amcu-website
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Scripts disponibles:

| Comando         | Descripción                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Servidor de desarrollo                   |
| `npm run build` | Compila para producción                  |
| `npm run start` | Sirve la versión compilada               |
| `npm run lint`  | Revisa el código con ESLint              |

## 3. Estructura del proyecto

```
amcu-website/
├─ src/
│  ├─ app/
│  │  ├─ (site)/            # Páginas públicas (con encabezado y pie)
│  │  │  ├─ page.tsx        # Inicio
│  │  │  ├─ nosotros/
│  │  │  ├─ predicas/
│  │  │  ├─ ministerios/
│  │  │  └─ visita/
│  │  ├─ studio/            # Panel de administración (Sanity) en /studio
│  │  ├─ layout.tsx         # Layout raíz (fuentes, idioma es)
│  │  └─ globals.css
│  ├─ components/           # Header, Footer, tarjetas, video, logo, etc.
│  ├─ data/                 # Tipos y contenido de ejemplo (seed)
│  ├─ lib/                  # Utilidades (formato de fechas, colores, etc.)
│  └─ sanity/               # Cliente, consultas y esquemas del CMS
├─ public/
│  ├─ brand/                # (opcional) logos originales
│  └─ photos/               # Fotos de la iglesia (ej. worship.jpg)
├─ sanity.config.ts         # Configuración del Studio
└─ tailwind.config.ts       # Colores y tipografías de la marca
```

## 4. Marca y diseño

Colores (en `tailwind.config.ts`):

| Token     | Color     | Uso                          |
| --------- | --------- | ---------------------------- |
| `cream`   | `#F0EEE9` | Fondo principal              |
| `steel`   | `#3C5663` | Texto, botones secundarios   |
| `petrol`  | `#1D424B` | Secciones oscuras, pie       |
| `royal`   | `#2B4C9B` | Acento (azul)                |
| `navy`    | `#1F3A6B` | Acento (azul marino)         |
| `leaf`    | `#7FB23C` | Acento (verde)               |
| `gold`    | `#C7C82E` | Acento (amarillo)            |

Tipografías: **Archivo** (títulos) e **Inter** (texto), cargadas con `next/font`.

El logotipo se dibuja con código, así que no depende de imágenes. Para usar fotos
reales de la iglesia, colócalas en `public/photos/` (ver `public/photos/README.md`).

## 5. Conectar el CMS (Sanity) — opcional pero recomendado

Esto activa el panel en `/studio` para que el equipo edite el contenido.

1. Crea una cuenta y un proyecto en [sanity.io](https://www.sanity.io/) (plan gratuito).
2. Copia el **Project ID** del proyecto.
3. Copia `.env.local.example` a `.env.local` y complétalo:

   ```bash
   NEXT_PUBLIC_SANITY_PROJECT_ID=tu_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2024-10-01
   ```

4. En el panel de Sanity (manage.sanity.io) → tu proyecto → **API** → **CORS origins**,
   agrega:
   - `http://localhost:3000` (marca "Allow credentials")
   - La URL de producción (ej. `https://amistadcumbres.com`)
5. Reinicia `npm run dev` y entra a [http://localhost:3000/studio](http://localhost:3000/studio).
   Inicia sesión con tu cuenta de Sanity y empieza a cargar contenido.

### Contenido editable desde el panel

- **Configuración del sitio**: nombre, redes sociales, horarios, dirección.
- **Página: Nosotros**: misión, historia, valores y "lo que creemos".
- **Página: Visítanos**: dirección, mapa, horarios y "qué esperar".
- **Ministerios**, **Prédicas** y **Eventos / Noticias**.

> Mientras no haya contenido en Sanity (o no esté configurado), el sitio muestra el
> contenido de ejemplo de `src/data/seed.ts`.

### Cómo agregar una prédica (para el equipo)

1. Entra a `/studio` e inicia sesión.
2. **Prédicas → Crear nuevo**.
3. Escribe el título y la fecha, elige **YouTube** o **Facebook** y **pega el enlace** del video.
4. Publica. Aparecerá automáticamente en la página de Prédicas.

## 6. Desplegar en producción (Vercel)

1. Sube el proyecto a un repositorio (GitHub/GitLab).
2. En [vercel.com](https://vercel.com/) crea un proyecto importando ese repositorio.
3. En **Settings → Environment Variables**, agrega las mismas variables del paso 5.
4. Deploy. Vercel detecta Next.js automáticamente.
5. Agrega la URL final a los **CORS origins** de Sanity (paso 4 de arriba).

El panel `/studio` queda incluido en el mismo despliegue (no necesitas un sitio aparte).

## 7. Notas

- El sitio es totalmente responsivo (móvil primero).
- Las prédicas de YouTube usan `youtube-nocookie` para mayor privacidad.
- Si una foto no existe, se muestra un degradado con los colores de la marca.

---

Hecho con fe para Amistad Cumbres.
