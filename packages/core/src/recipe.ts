import { z } from 'zod';

export interface RecipeSummary {
  id: string;
  name: string;
  thumbnail: string;
  category: string;
  area: string;
}

export interface Ingredient {
  name: string;
  measure: string;
}

export interface Recipe extends RecipeSummary {
  ingredients: Ingredient[];
  steps: string[];
  youtubeUrl: string | null;
}

/** TheMealDB stores ingredients in flat fields: strIngredient1…20 and strMeasure1…20. */
const INGREDIENT_SLOTS = 20;

const rawMealSchema = z.looseObject({
  idMeal: z.string(),
  strMeal: z.string(),
  strMealThumb: z.string(),
  strCategory: z.string().nullish(),
  strArea: z.string().nullish(),
  strInstructions: z.string().nullish(),
  strYoutube: z.string().nullish(),
});

type RawMeal = z.infer<typeof rawMealSchema>;

/** The API answers `{ meals: null }` when nothing matches. */
export const mealListSchema = z
  .object({ meals: z.array(rawMealSchema.transform(toRecipe)).nullable() })
  .transform(({ meals }) => meals ?? []);

function toRecipe(raw: RawMeal): Recipe {
  return {
    id: raw.idMeal,
    name: raw.strMeal.trim(),
    thumbnail: raw.strMealThumb,
    category: raw.strCategory ?? '',
    area: raw.strArea ?? '',
    ingredients: readIngredients(raw),
    steps: splitSteps(raw.strInstructions ?? ''),
    youtubeUrl: raw.strYoutube || null,
  };
}

function readIngredients(raw: RawMeal): Ingredient[] {
  const ingredients: Ingredient[] = [];
  for (let slot = 1; slot <= INGREDIENT_SLOTS; slot++) {
    const name = text(raw[`strIngredient${slot}`]);
    if (name) ingredients.push({ name, measure: text(raw[`strMeasure${slot}`]) });
  }
  return ingredients;
}

/** One step per line, without blank lines or bare "STEP 3" headings. */
function splitSteps(instructions: string): string[] {
  return instructions
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !/^step \d+$/i.test(line));
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}
