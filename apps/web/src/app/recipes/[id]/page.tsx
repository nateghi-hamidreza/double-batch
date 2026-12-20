import { getRecipe } from '@double-batch/core/api';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { FavoriteButton } from '@/components/favorite-button';

// Rendered on the server for fast first paint and SEO.
// `cache` shares one request between the metadata and the page.
const loadRecipe = cache(async (id: string) => (await getRecipe(id)) ?? notFound());

interface RecipePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: RecipePageProps): Promise<Metadata> {
  const recipe = await loadRecipe((await params).id);
  return { title: recipe.name };
}

export default async function RecipePage({ params }: RecipePageProps) {
  const recipe = await loadRecipe((await params).id);

  return (
    <article className="grid gap-8 md:grid-cols-[2fr_3fr]">
      <div className="space-y-6">
        <Image
          src={recipe.thumbnail}
          alt={recipe.name}
          width={600}
          height={600}
          priority
          className="w-full rounded-xl"
        />
        <section>
          <h2 className="mb-2 text-lg font-semibold">Ingredients</h2>
          <ul className="divide-y divide-stone-200 rounded-xl bg-white ring-1 ring-stone-200">
            {recipe.ingredients.map(({ name, measure }, index) => (
              <li key={index} className="flex justify-between gap-4 px-4 py-2">
                <span>{name}</span>
                <span className="text-right text-stone-500">{measure}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm uppercase tracking-wide text-caramel">
            {[recipe.area, recipe.category].filter(Boolean).join(' · ')}
          </p>
          <h1 className="text-3xl font-bold">{recipe.name}</h1>
          <FavoriteButton recipe={recipe} />
        </header>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Method</h2>
          <ol className="list-decimal space-y-3 pl-5 leading-relaxed">
            {recipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
