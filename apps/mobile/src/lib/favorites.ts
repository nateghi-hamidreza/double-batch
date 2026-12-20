import AsyncStorage from '@react-native-async-storage/async-storage';
import { createFavoritesStore } from '@double-batch/core';

export const useFavorites = createFavoritesStore(() => AsyncStorage);
