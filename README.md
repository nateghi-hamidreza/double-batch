# Double Batch

**One recipe app, cooked twice:** a Next.js website and an Expo mobile app, built from one monorepo. Both apps share their data layer (API client, validation, queries and favourites) through a single package. Only the UI is written per platform.

| Web (Next.js)                           | Mobile (Expo)                             |
| --------------------------------------- | ----------------------------------------- |
| ![Recipe page on the web](docs/web.jpg) | ![Recipe page on mobile](docs/mobile.jpg) |

## What it does

- Search recipes from [TheMealDB](https://www.themealdb.com), a free recipe API.
- Open a recipe to see its ingredients and method.
- Save favourites. They are kept on the device: localStorage on the web, AsyncStorage on mobile.

## How it's organised

```
apps/
  web/          Next.js 16 (App Router) + Tailwind CSS
  mobile/       Expo SDK 58 + Expo Router, native tabs
packages/
  core/         shared by both apps: no UI, no platform code
    recipe.ts             Zod schema: raw API data → clean Recipe type
    api.ts                searchRecipes(), getRecipe()
    queries.ts            React Query hooks: useRecipeSearch(), useRecipe()
    favorites.ts          Zustand store factory with persistence
    use-debounced-value.ts
```

The apps import `@double-batch/core` like any npm package. It ships TypeScript source, which Next.js (`transpilePackages`) and Metro compile directly, so the package has no build step.

## Run it

Requires Node 22 and pnpm.

```bash
pnpm install
pnpm dev:web       # http://localhost:3000
pnpm dev:mobile    # scan the QR code with Expo Go
```

Checks (also run in CI on every push):

```bash
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
```

## Decisions and trade-offs

- **Share logic, not UI.** Web and mobile have different idioms (CSS grid and links vs native tabs and lists). Sharing the data layer gives most of the reuse with none of the compromise. A shared component library would be the next step if the apps needed one look.
- **Validate API data at the edge.** The API returns ingredients as 40 flat, nullable fields. A Zod schema turns that into a clean `Recipe` once, so neither app deals with the raw shape, and a changed API fails loudly instead of rendering `undefined`.
- **The web recipe page is server-rendered.** It calls the shared `getRecipe()` on the server, for fast first paint and proper page titles. Search and favourites are interactive, so they run on the client with the shared hooks.
- **Favourites take their storage as an argument.** `createFavoritesStore(() => storage)` keeps platform code out of `core`. Hydration is deferred until the client mounts, so the server HTML and the first client render match.
- **Tests cover the shared logic only:** the parsing and the favourites toggle, where a bug would hit both apps. The UI is thin enough to check by hand.
- **Turborepo runs the tasks, nothing more.** One config for typecheck, test and build across the workspace, with caching.

## Data

Recipes and images from [TheMealDB](https://www.themealdb.com) (free test API key).
