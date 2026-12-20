import type { RecipeSummary } from '@double-batch/core';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';

export function RecipeRow({ recipe }: { recipe: RecipeSummary }) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/recipe/[id]', params: { id: recipe.id } })}
      accessibilityRole="link"
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {/* TheMealDB serves smaller thumbnails under /small. */}
      <Image source={`${recipe.thumbnail}/small`} style={styles.image} transition={150} />
      <View style={styles.text}>
        <Text style={styles.name}>{recipe.name}</Text>
        <Text style={styles.meta}>{[recipe.area, recipe.category].filter(Boolean).join(' · ')}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    backgroundColor: colors.white,
    borderRadius: 12,
    borderCurve: 'continuous',
  },
  pressed: { opacity: 0.7 },
  image: { width: 64, height: 64, borderRadius: 8 },
  text: { flex: 1, gap: 2 },
  name: { fontSize: 16, fontWeight: '600', color: colors.text },
  meta: { fontSize: 13, color: colors.muted },
});
