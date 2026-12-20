'use client';

import Link from 'next/link';
import { useFavorites } from '@/lib/favorites';
import { RecipeGrid } from './recipe-grid';

export function FavoritesList() {
  const favorites = useFavorites((state) => state.favorites);

  if (favorites.length === 0) {
    return (
      <p className="text-stone-500">
        No favourites yet.{' '}
        <Link href="/" className="text-caramel underline">
          Find a recipe
        </Link>{' '}
        and save it.
      </p>
    );
  }

  return <RecipeGrid recipes={favorites} />;
}
