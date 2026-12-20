import { RecipeList } from '@/components/recipe-list';
import { useFavorites } from '@/lib/favorites';

export default function FavoritesScreen() {
  const favorites = useFavorites((state) => state.favorites);

  return (
    <RecipeList
      title="Favourites"
      recipes={favorites}
      emptyMessage="No favourites yet. Open a recipe and save it."
    />
  );
}
