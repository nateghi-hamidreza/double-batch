import { useRecipeSearch } from '@double-batch/core';
import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { RecipeList } from '@/components/recipe-list';
import { colors } from '@/theme';

export default function RecipesScreen() {
  const [query, setQuery] = useState('');
  const { data: recipes = [], isPending, isError } = useRecipeSearch(query);

  const emptyMessage = isPending
    ? 'Loading recipes…'
    : isError
      ? 'Could not load recipes. Try again later.'
      : `No recipes match “${query}”.`;

  return (
    <RecipeList
      title="Recipes"
      recipes={recipes}
      emptyMessage={emptyMessage}
      header={
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search recipes, e.g. stroopwafel"
          placeholderTextColor={colors.muted}
          autoCorrect={false}
          clearButtonMode="while-editing"
          style={styles.search}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  search: {
    marginBottom: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
  },
});
