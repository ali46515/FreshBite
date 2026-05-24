# FreshBite

FreshBite is a small demo storefront built with React + Vite showcasing a minimal e-commerce landing page for healthy, ready-to-eat meals. It includes client-side routing, a simple cart context, a responsive UI built with Tailwind-style utility classes, animated interactions (Framer Motion), and a sample product dataset.

## Key features

- React 19 app scaffolded with Vite
- Client-side routing using @tanstack/react-router
- Data fetching / caching ready via @tanstack/react-query integration
- Simple cart implemented with React context (add/remove/clear, count and total)
- Responsive site layout with Navbar, Hero, Featured products, Testimonials, Contact and Footer
- Uses Framer Motion for subtle UI animations
- Opinionated developer tooling: ESLint, Prettier, Tailwind integration (via plugin)

## Tech stack

- Framework: React 19
- Bundler/dev server: Vite
- Routing: @tanstack/react-router
- Data: @tanstack/react-query
- Styling: Tailwind CSS (via @tailwindcss/vite)
- Animations: Framer Motion
- Icons: lucide-react
- Forms / validation helpers: react-hook-form, zod

## Getting started

Prerequisites

- Node.js 18+ (or matching your environment)
- npm (or yarn/pnpm)

Install dependencies

```powershell
npm install
```

Run the dev server

```powershell
npm run dev
```

Build for production

```powershell
npm run build
```

Preview the production build

```powershell
npm run preview
```

Lint and format

```powershell
npm run lint
npm run format
```

## Project structure

- `index.html` — application entry HTML
- `src/main.jsx` — app bootstrap (QueryClient + RouterProvider)
- `src/router.jsx` & `src/routeTree.gen.js` — router creation and route tree
- `src/routes` — route files (root + index page)
- `src/components/site` — presentational components (Navbar, Hero, Footer, etc.)
- `src/context/CartContext.jsx` — simple cart implementation (add, remove, clear, count, total)
- `src/data/products.js` — sample product dataset used by the Featured products component
- `src/styles.css` — global styles

## Notable implementation details

- The app uses `@tanstack/react-router`'s file-based route exports; the root route sets global head tags and layout, while the index route composes the page from site components.
- `CartContext.jsx` exposes a `useCart()` hook which enforces usage inside a `CartProvider` and provides cart manipulation helpers and computed values.
- Sample images in `src/data/products.js` reference Unsplash URLs for placeholder product imagery.

## How to extend

- Add new routes under `src/routes` and export them to be included in `routeTree.gen.js` (this repo already uses a generated route tree).
- Replace the static `products.js` with an API call (using React Query) and adapt `FeaturedProducts.jsx` to load data from the query client context.
- Wire up a backend checkout endpoint and replace the in-memory cart with a persisted cart.

## Tests

There are no automated tests in this demo project. Adding unit tests with Jest/RTL or Vitest would be a good next step.

## Contribution

Contributions are welcome. Please open issues or PRs. Keep changes small and focused. Follow the existing code style (Prettier / ESLint configs).

## License

This demo project doesn't include a license file. Add one (for example, MIT) if you plan to publish it publicly.

---

If you'd like, I can also:
- Add a short `CONTRIBUTING.md` or `LICENSE` file (e.g., MIT)
- Add a one-line repository description optimized for GitHub's repo summary field (shorter than the above sentence)
- Generate a few screenshots and a badges section for the README

Tell me which of the extras you'd like next.