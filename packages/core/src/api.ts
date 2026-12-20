import { mealListSchema, type Recipe } from './recipe';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/** An empty query returns a default selection of recipes. */
export async function searchRecipes(query: string): Promise<Recipe[]> {
  return fetchMeals(`/search.php?s=${encodeURIComponent(query)}`);
}

export async function getRecipe(id: string): Promise<Recipe | null> {
  const [recipe] = await fetchMeals(`/lookup.php?i=${encodeURIComponent(id)}`);
  return recipe ?? null;
}

async function fetchMeals(path: string): Promise<Recipe[]> {
  const response = await fetch(BASE_URL + path);
  if (!response.ok) throw new Error(`Recipe request failed (${response.status})`);
  return mealListSchema.parse(await response.json());
}
