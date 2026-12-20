import { useLocalSearchParams } from 'expo-router';
import { RecipeDetail } from '@/screens/recipe-detail';

export default function RecipeRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <RecipeDetail id={id} />;
}
