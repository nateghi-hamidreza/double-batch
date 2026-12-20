import type { RecipeSummary } from '@double-batch/core';
import Image from 'next/image';
import Link from 'next/link';

export function RecipeCard({ recipe }: { recipe: RecipeSummary }) {
  return (
    <Link
      href={`/recipes/${recipe.id}`}
      className="group overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:shadow-md"
    >
      <Image
        src={recipe.thumbnail}
        alt=""
        width={400}
        height={400}
        className="aspect-square w-full object-cover transition group-hover:scale-105"
      />
      <div className="p-3">
        <h3 className="font-semibold leading-snug">{recipe.name}</h3>
        <p className="text-sm text-stone-500">{[recipe.area, recipe.category].filter(Boolean).join(' · ')}</p>
      </div>
    </Link>
  );
}
