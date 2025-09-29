"use client";

import SearchCity from '../components/SearchCity';
import WeatherView from '../components/WeatherView';
import { CitySuggestion } from '../types';
import { useState } from 'react';

export default function Home() {
  const [selected, setSelected] = useState<CitySuggestion | null>(null);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold">Buscador de clima</h1>
      <p className="text-sm text-slate-500">
        Busca una ciudad y consulta el clima actual y el pronóstico 3 días.
      </p>

      <SearchCity onSelect={(c) => setSelected(c)} />

      {selected ? (
        <WeatherView city={selected} />
      ) : (
        <div className="mt-6 text-slate-500">
          Selecciona una ciudad para ver el clima.
        </div>
      )}
    </div>
  );
}