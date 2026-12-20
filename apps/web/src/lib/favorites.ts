import { createFavoritesStore } from '@double-batch/core';

export const useFavorites = createFavoritesStore(() => localStorage);
