'use client';
import React, { useEffect, useState } from 'react';
import { fetchForecast } from '../lib/openMeteo';
import { ForecastResponse } from '../types';
import FavoriteButton from './FavoriteButton';

type Props = {
  city: {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  };
};

function weatherCodeToText(code: number | undefined) {
  const map: Record<number|string,string> = {
    0: 'Despejado',
    1: 'Mayormente despejado',
    2: 'Parcialmente nublado',
    3: 'Nublado',
    45: 'Niebla',
    48: 'Niebla con depósitos',
    51: 'Llovizna ligera',
    53: 'Llovizna moderada',
    55: 'Llovizna fuerte',
    61: 'Lluvia ligera',
    63: 'Lluvia moderada',
    65: 'Lluvia fuerte',
    71: 'Nieve ligera',
    73: 'Nieve moderada',
    75: 'Nieve fuerte',
    95: 'Tormenta',
    99: 'Tormenta con granizo',
  };
  return code === undefined ? '—' : (map[code] || `Código ${code}`);
}

export default function WeatherView({ city }: Props) {
  const [data, setData] = useState<ForecastResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string|null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    setData(null);
    fetchForecast(city.latitude, city.longitude)
      .then((d) => { if (!mounted) return; setData(d); })
      .catch(() => { if (!mounted) return; setError('Error cargando pronóstico'); })
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [city]);

  if (loading) return <div className="p-4">Cargando clima…</div>;
  if (error) return <div className="p-4 text-red-500">{error}</div>;
  if (!data) return null;

  const current = data.current_weather;
  const hourly = data.hourly;

  return (
    <div className="p-4 bg-white rounded shadow mt-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">{city.name}, {city.country}</h2>
          <div className="text-sm text-slate-500">Zona horaria: {data.timezone}</div>
        </div>
        <FavoriteButton city={city} />
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-50 p-3 rounded">
          <div className="text-sm text-slate-500">Ahora</div>
          <div className="text-3xl font-bold">{current?.temperature ?? '—'}°C</div>
          <div className="text-sm">{weatherCodeToText(current?.weathercode)}</div>
          <div className="text-sm text-slate-500 mt-1">Viento: {current?.windspeed ?? '—'} km/h</div>
        </div>

        <div className="md:col-span-2 bg-slate-50 p-3 rounded">
          <div className="text-sm text-slate-500 mb-2">Evolución (horas próximas)</div>
          {hourly ? (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left">
                    <th className="px-2 py-1">Hora</th>
                    <th className="px-2 py-1">Temp (°C)</th>
                    <th className="px-2 py-1">Humedad (%)</th>
                    <th className="px-2 py-1">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {hourly.time.slice(0, 12).map((t, i) => (
                    <tr key={t} className="border-t">
                      <td className="px-2 py-1">{new Date(t).toLocaleString()}</td>
                      <td className="px-2 py-1">{hourly.temperature_2m[i]?.toFixed(1)}</td>
                      <td className="px-2 py-1">{hourly.relativehumidity_2m?.[i] ?? '—'}</td>
                      <td className="px-2 py-1">{weatherCodeToText(hourly.weathercode?.[i])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <div className="text-sm text-slate-500">No hay datos horarios</div>}
        </div>
      </div>
    </div>
  );
}