import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: { default: 'Double Batch', template: '%s · Double Batch' },
  description: 'Find a recipe, save your favourites. One codebase, web and mobile.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <header className="border-b border-stone-200 bg-white">
            <nav className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-4">
              <Link href="/" className="mr-auto text-xl font-bold text-caramel">
                Double Batch
              </Link>
              <Link href="/" className="hover:text-caramel">
                Recipes
              </Link>
              <Link href="/favorites" className="hover:text-caramel">
                Favourites
              </Link>
            </nav>
          </header>
          <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
