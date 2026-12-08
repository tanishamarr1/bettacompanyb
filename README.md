# Betta Company 2.0
React 19 + Vite + TypeScript + Tailwind 4 + Motion + Lucide + React Hook Form + Zod + Radix Accordion.

    npm install
    cp .env.example .env     # completa las variables
    npm run dev              # desarrollo
    npm run build            # tsc + build de producción (carpeta dist/)

Formularios reales: ejecuta supabase/schema.sql en Supabase y rellena VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.
Seguridad HTTP: public/_headers (Netlify / Cloudflare Pages). Pendientes: ver el resumen de la entrega.
