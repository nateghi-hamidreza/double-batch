import { describe, expect, it } from 'vitest';
import { toggleFavorite } from './favorites';
import type { Recipe } from './recipe';

const recipe = (id: string): Recipe => ({
  id,
  name: `Recipe ${id}`,
  thumbnail: '',
  category: '',
  area: '',
  ingredients: [{ name: 'Salt', measure: '1 pinch' }],
  steps: ['Cook.'],
  youtubeUrl: null,
});

describe('toggleFavorite', () => {
  it('adds a new favourite first, keeping only its summary', () => {
    const favorites = toggleFavorite(
      [{ id: '1', name: 'Recipe 1', thumbnail: '', category: '', area: '' }],
      recipe('2'),
    );

    expect(favorites.map((favorite) => favorite.id)).toEqual(['2', '1']);
    expect(favorites[0]).not.toHaveProperty('ingredients');
  });

  it('removes a recipe that is already a favourite', () => {
    const favorites = toggleFavorite(toggleFavorite([], recipe('1')), recipe('1'));

    expect(favorites).toEqual([]);
  });
});
