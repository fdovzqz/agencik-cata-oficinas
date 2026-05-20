# Agencik Cata — Café de especialidad para oficinas en México

Landing page para un servicio de cata personalizada de café mexicano para oficinas de 20 a 100 personas en CDMX, Monterrey y Guadalajara.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- **shadcn/ui** (estilo new-york, base zinc, CSS variables)
- **lucide-react** para iconografía
- **pnpm** como package manager

## Desarrollo local

```bash
pnpm install
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Build de producción

```bash
pnpm build
pnpm start
```

## Estructura

- `app/page.tsx` — Landing principal: hero, propuesta de valor, cómo funciona, CTA final y footer.
- `app/layout.tsx` — Layout raíz con metadata (`es-MX`).
- `app/globals.css` — Tailwind v4 + tokens shadcn.
- `components/ui/button.tsx` — Componente Button de shadcn/ui.
- `lib/utils.ts` — Helper `cn()` para combinar clases.

## Deploy

Optimizado para deploy en [Vercel](https://vercel.com).
