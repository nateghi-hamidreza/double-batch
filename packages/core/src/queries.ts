import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getRecipe, searchRecipes } from './api';
import { useDebouncedValue } from './use-debounced-value';

export const recipeKeys = {
  search: (query: string) => ['recipes', 'search', query] as const,
  detail: (id: string) => ['recipes', 'detail', id] as const,
};

const SEARCH_DEBOUNCE_MS = 300;

export function useRecipeSearch(query: string) {
  const debouncedQuery = useDebouncedValue(query.trim(), SEARCH_DEBOUNCE_MS);

  return useQuery({
    queryKey: recipeKeys.search(debouncedQuery),
    queryFn: () => searchRecipes(debouncedQuery),
    // Keep showing the last results while the next search loads.
    placeholderData: keepPreviousData,
  });
}

export function useRecipe(id: string) {
  return useQuery({
    queryKey: recipeKeys.detail(id),
    queryFn: () => getRecipe(id),
  });
}
