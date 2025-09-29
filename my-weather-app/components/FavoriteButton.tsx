'use client';
import React from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { CitySuggestion } from '../types';

type Props = { city: CitySuggestion };

export default function FavoriteButton({ city }: Props) {
  const [favorites, setFavorites] = useLocalStorage<CitySuggestion[]>('favorites', []);
  const exists = favorites.some(f => f.latitude === city.latitude && f.longitude === city.longitude);

  const toggle = () => {
    if (exists) {
      setFavorites(favorites.filter(f => !(f.latitude === city.latitude && f.longitude === city.longitude)));
    } else {
      setFavorites([...favorites, city]);
    }
  };

  return (
    <button onClick={toggle} className="px-3 py-1 border rounded">
      {exists ? 'Quitar favorito' : 'Agregar a favoritos'}
    </button>
  );
}