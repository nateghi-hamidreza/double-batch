'use client';

import type { RecipeSummary } from '@double-batch/core';
import { useFavorites } from '@/lib/favorites';

export function FavoriteButton({ recipe }: { recipe: RecipeSummary }) {
  const isFavorite = useFavorites((state) => state.favorites.some((favorite) => favorite.id === recipe.id));
  const toggle = useFavorites((state) => state.toggle);

  return (
    <button
      onClick={() => toggle(recipe)}
      aria-pressed={isFavorite}
      className="rounded-full border border-caramel px-4 py-2 text-sm font-medium text-caramel transition hover:bg-caramel hover:text-white aria-pressed:bg-caramel aria-pressed:text-white"
    >
      {isFavorite ? '★ Saved' : '☆ Save'}
    </button>
  );
}
