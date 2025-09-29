# Mini-App del Clima

Proyecto simple con Next.js 14+ (App Router), TypeScript y Tailwind CSS.

## Cómo ejecutar
1. `npm install`
2. `npm run dev`
3. Abrir `http://localhost:3000`

## Qué incluye
- Búsqueda por ciudad con debounce y sugerencias (máx 5).
- Clima actual y pronóstico de 3 días (Open-Meteo).
- Favoritos guardados en `localStorage`.
- Rutas: `/`, `/favoritos`, `/sobre`.

## Endpoints usados
Ver `docs/api.md`.

## Despliegue
Sube el repo a GitHub y despliega en Vercel (conectar repo, Vercel detecta Next.js automáticamente).