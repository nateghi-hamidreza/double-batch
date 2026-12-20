import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import type { RecipeSummary } from './recipe';

/** Adds the recipe, or removes it if it's already a favourite. Newest first. */
export function toggleFavorite(favorites: RecipeSummary[], recipe: RecipeSummary): RecipeSummary[] {
  if (favorites.some((favorite) => favorite.id === recipe.id)) {
    return favorites.filter((favorite) => favorite.id !== recipe.id);
  }
  // Store only the summary, so a favourites list renders without any requests.
  const { id, name, thumbnail, category, area } = recipe;
  return [{ id, name, thumbnail, category, area }, ...favorites];
}

interface FavoritesState {
  favorites: RecipeSummary[];
  toggle: (recipe: RecipeSummary) => void;
}

/**
 * Each app passes its own storage: localStorage on the web, AsyncStorage on mobile.
 * Call `store.persist.rehydrate()` once on the client to load saved favourites.
 */
export function createFavoritesStore(getStorage: () => StateStorage) {
  return create<FavoritesState>()(
    persist(
      (set) => ({
        favorites: [],
        toggle: (recipe) => set((state) => ({ favorites: toggleFavorite(state.favorites, recipe) })),
      }),
      {
        name: 'double-batch-favorites',
        storage: createJSONStorage(getStorage),
        partialize: ({ favorites }) => ({ favorites }),
        // Avoids reading storage during server rendering on the web.
        skipHydration: true,
      },
    ),
  );
}
