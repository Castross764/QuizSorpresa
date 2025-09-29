'use client';
import React, { useEffect, useState } from 'react';
import useDebounce from '../hooks/useDebounce';
import { fetchCitySuggestions } from '../lib/openMeteo';
import { CitySuggestion } from '../types';

type Props = {
  onSelect: (city: CitySuggestion) => void;
};

export default function SearchCity({ onSelect }: Props) {
  const [q, setQ] = useState('');
  const debounced = useDebounce(q, 400);
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!debounced || debounced.trim().length < 1) {
      setSuggestions([]);
      setError(null);
      return;
    }
    let mounted = true;
    setLoading(true);
    fetchCitySuggestions(debounced, 5, 'es')
      .then((res) => {
        if (!mounted) return;
        setSuggestions(res);
        setError(null);
      })
      .catch((err) => {
        if (!mounted) return;
        setError('Error buscando ciudades');
        setSuggestions([]);
      })
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [debounced]);

  return (
    <div className="max-w-2xl mx-auto">
      <label className="block text-sm font-medium mb-1">Buscar ciudad</label>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Escribe el nombre de una ciudad..."
        className="w-full p-2 border rounded-md"
      />
      <div className="mt-2">
        {loading && <div className="text-sm text-slate-500">Cargando...</div>}
        {error && <div className="text-sm text-red-500">{error}</div>}
        {!loading && !error && suggestions.length === 0 && debounced.length > 0 && (
          <div className="text-sm text-slate-500">Sin resultados</div>
        )}
        {suggestions.length > 0 && (
          <ul className="mt-2 bg-white border rounded-md divide-y">
            {suggestions.map((s, i) => (
              <li key={i}>
                <button
                  onClick={() => {
                    setQ('');
                    setSuggestions([]);
                    onSelect(s);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50"
                >
                  <div className="font-medium">{s.name}{s.admin1 ? `, ${s.admin1}` : ''}</div>
                  <div className="text-sm text-slate-500">{s.country}</div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}