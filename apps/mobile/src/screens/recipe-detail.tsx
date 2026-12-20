import { useRecipe } from '@double-batch/core';
import { Image } from 'expo-image';
import { Stack } from 'expo-router';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FavoriteButton } from '@/components/favorite-button';
import { colors } from '@/theme';

export function RecipeDetail({ id }: { id: string }) {
  const { data: recipe, isPending, isError } = useRecipe(id);
  const insets = useSafeAreaInsets();
  // iOS pads for the home indicator through contentInsetAdjustmentBehavior;
  // Android draws edge-to-edge, so the content must clear the navigation bar itself.
  const bottomInset = Platform.OS === 'android' ? insets.bottom : 0;

  if (isPending) return <Text style={styles.status}>Loading recipe…</Text>;
  if (isError || !recipe) return <Text style={styles.status}>Could not load this recipe.</Text>;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[styles.content, { paddingBottom: styles.content.padding + bottomInset }]}
    >
      <Stack.Screen options={{ title: recipe.name }} />
      <Image source={recipe.thumbnail} style={styles.image} transition={200} />

      <View style={styles.header}>
        <Text style={styles.meta}>
          {[recipe.area, recipe.category].filter(Boolean).join(' · ').toUpperCase()}
        </Text>
        <Text style={styles.title}>{recipe.name}</Text>
        <FavoriteButton recipe={recipe} />
      </View>

      <Text style={styles.heading}>Ingredients</Text>
      <View style={styles.card}>
        {recipe.ingredients.map(({ name, measure }, index) => (
          <View key={index} style={styles.ingredient}>
            <Text style={styles.body}>{name}</Text>
            <Text style={styles.measure}>{measure}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.heading}>Method</Text>
      {recipe.steps.map((step, index) => (
        <Text key={index} style={styles.body}>
          {index + 1}. {step}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  status: { padding: 24, textAlign: 'center', color: colors.muted },
  content: { padding: 16, gap: 12 },
  image: { width: '100%', aspectRatio: 1, borderRadius: 16 },
  header: { gap: 8, marginVertical: 4 },
  meta: { fontSize: 12, letterSpacing: 1, color: colors.caramel },
  title: { fontSize: 26, fontWeight: '700', color: colors.text },
  heading: { fontSize: 18, fontWeight: '600', color: colors.text, marginTop: 8 },
  card: { backgroundColor: colors.white, borderRadius: 12, paddingHorizontal: 14 },
  ingredient: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  body: { fontSize: 15, lineHeight: 22, color: colors.text },
  measure: { fontSize: 15, color: colors.muted, textAlign: 'right' },
});
