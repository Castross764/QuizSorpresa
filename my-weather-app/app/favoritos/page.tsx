'use client';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import Link from 'next/link';
import { CitySuggestion } from '../../types';
import { useState } from 'react';
import WeatherView from '../../components/WeatherView';

export default function FavoritosPage() {
  const [favorites] = useLocalStorage<CitySuggestion[]>('favorites', []);
  const [selected, setSelected] = useState<CitySuggestion | null>(null);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold">Favoritos</h1>
      {favorites.length === 0 ? (
        <div className="mt-4 text-slate-500">No tienes favoritos aún. Agrégalos desde la búsqueda.</div>
      ) : (
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          {favorites.map((f, i) => (
            <button key={i} className="p-3 bg-white rounded shadow text-left" onClick={() => setSelected(f)}>
              <div className="font-semibold">{f.name}{f.admin1 ? `, ${f.admin1}` : ''}</div>
              <div className="text-sm text-slate-500">{f.country}</div>
            </button>
          ))}
        </div>
      )}

      {selected && <div className="mt-6"><WeatherView city={selected} /></div>}
    </div>
  );
}