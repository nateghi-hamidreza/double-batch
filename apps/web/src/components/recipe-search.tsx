'use client';

import { useRecipeSearch } from '@double-batch/core';
import { useState } from 'react';
import { RecipeGrid } from './recipe-grid';

export function RecipeSearch() {
  const [query, setQuery] = useState('');
  const { data: recipes, isPending, isError } = useRecipeSearch(query);

  return (
    <div className="space-y-6">
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search recipes, e.g. stroopwafel"
        aria-label="Search recipes"
        className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 outline-none focus:border-caramel"
      />

      {isPending && <p className="text-stone-500">Loading recipes…</p>}
      {isError && <p className="text-red-700">Could not load recipes. Try again later.</p>}
      {recipes?.length === 0 && <p className="text-stone-500">No recipes match “{query}”.</p>}
      {recipes && recipes.length > 0 && <RecipeGrid recipes={recipes} />}
    </div>
  );
}
