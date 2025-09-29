export default function Sobre() {
  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold">Sobre la App</h1>
      <p className="mt-2 text-slate-600">
        Mini-App del Clima creada con Next.js (App Router), TypeScript y Tailwind CSS.
        Usa la API gratuita de Open-Meteo para geocodificación y pronóstico. Permite guardar favoritos en localStorage.
      </p>

      <h2 className="mt-4 font-semibold">Endpoints usados</h2>
      <ul className="list-disc list-inside text-slate-600">
        <li><code>https://geocoding-api.open-meteo.com/v1/search?name=&lt;CITY&gt;&count=5&language=es</code></li>
        <li><code>https://api.open-meteo.com/v1/forecast?latitude=&lt;LAT&gt;&longitude=&lt;LON&gt;&current_weather=true&hourly=temperature_2m,relativehumidity_2m,weathercode&forecast_days=3&timezone=auto</code></li>
      </ul>
    </div>
  );
}