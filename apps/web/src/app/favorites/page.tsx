import { FavoritesList } from '@/components/favorites-list';

export const metadata = { title: 'Favourites' };

export default function FavoritesPage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Favourites</h1>
      <FavoritesList />
    </>
  );
}
