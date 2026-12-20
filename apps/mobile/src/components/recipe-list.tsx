import type { RecipeSummary } from '@double-batch/core';
import type { ReactElement } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/theme';
import { RecipeRow } from './recipe-row';

interface RecipeListProps {
  title: string;
  recipes: RecipeSummary[];
  emptyMessage: string;
  header?: ReactElement;
}

export function RecipeList({ title, recipes, emptyMessage, header }: RecipeListProps) {
  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <FlatList
        data={recipes}
        keyExtractor={(recipe) => recipe.id}
        renderItem={({ item }) => <RecipeRow recipe={item} />}
        ListHeaderComponent={
          <>
            <Text style={styles.title}>{title}</Text>
            {header}
          </>
        }
        ListEmptyComponent={<Text style={styles.empty}>{emptyMessage}</Text>}
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.content}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  title: { fontSize: 32, fontWeight: '700', color: colors.text, marginBottom: 12 },
  content: { padding: 16, gap: 10 },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 24 },
});
