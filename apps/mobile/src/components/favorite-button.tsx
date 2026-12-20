import type { RecipeSummary } from '@double-batch/core';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useFavorites } from '@/lib/favorites';
import { colors } from '@/theme';

export function FavoriteButton({ recipe }: { recipe: RecipeSummary }) {
  const isFavorite = useFavorites((state) => state.favorites.some((favorite) => favorite.id === recipe.id));
  const toggle = useFavorites((state) => state.toggle);

  return (
    <Pressable
      onPress={() => toggle(recipe)}
      accessibilityRole="button"
      accessibilityState={{ selected: isFavorite }}
      style={[styles.button, isFavorite && styles.saved]}
    >
      <Text style={[styles.label, isFavorite && styles.savedLabel]}>{isFavorite ? '★ Saved' : '☆ Save'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.caramel,
    borderRadius: 999,
  },
  saved: { backgroundColor: colors.caramel },
  label: { color: colors.caramel, fontWeight: '600' },
  savedLabel: { color: colors.white },
});
