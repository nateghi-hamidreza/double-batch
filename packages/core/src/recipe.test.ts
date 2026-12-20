import { describe, expect, it } from 'vitest';
import { mealListSchema } from './recipe';

const rawMeal = {
  idMeal: '53382',
  strMeal: ' Dutch stroopwafel ',
  strMealThumb: 'https://example.com/stroopwafel.jpg',
  strCategory: 'Dessert',
  strArea: 'Netherlands',
  strInstructions: 'STEP 1\r\nMake the dough.\r\n\r\nBake the waffles.',
  strYoutube: '',
  strIngredient1: 'Flour',
  strMeasure1: '500g ',
  strIngredient2: 'Syrup',
  strMeasure2: null,
  strIngredient3: '',
  strMeasure3: ' ',
  strIngredient4: null,
};

describe('mealListSchema', () => {
  it('turns a raw meal into a clean recipe', () => {
    const [recipe] = mealListSchema.parse({ meals: [rawMeal] });

    expect(recipe).toEqual({
      id: '53382',
      name: 'Dutch stroopwafel',
      thumbnail: 'https://example.com/stroopwafel.jpg',
      category: 'Dessert',
      area: 'Netherlands',
      ingredients: [
        { name: 'Flour', measure: '500g' },
        { name: 'Syrup', measure: '' },
      ],
      steps: ['Make the dough.', 'Bake the waffles.'],
      youtubeUrl: null,
    });
  });

  it('returns an empty list when nothing matches', () => {
    expect(mealListSchema.parse({ meals: null })).toEqual([]);
  });

  it('rejects a response with the wrong shape', () => {
    expect(() => mealListSchema.parse({ meals: [{ idMeal: 1 }] })).toThrow();
  });
});
