# Frontend

Angular 22 standalone single-page application for the public portfolio and administrator interface.

## Prerequisites

- Node.js 24 LTS
- npm 11
- The backend running at the API URL configured in `src/environments/environment.ts` for live data

## Install and run

```powershell
npm ci
npm start
```

The development server listens at `http://localhost:4200/`.

## Quality checks

Run the Angular CLI unit tests (Vitest with jsdom) and the optimized production build:

```powershell
npm test
npm run build
```

To build the static Cloudflare Pages target (reads `/data/*.json` and routes `/api/contact` to `functions/api/contact.ts`), run:

```powershell
npm run build:cloudflare
```

See the root [README.md](../README.md#deploy-to-cloudflare-pages-free-tier) for Cloudflare Pages, D1, and Resend setup instructions.

`npm test` runs once without watch mode. Tests cover portfolio API service behavior, home-page rendering, and contact-form validation/submission states.

## Code scaffolding

Angular CLI schematics generate spec files by default. For example:

```powershell
npx ng generate component component-name
```

For more information, see the [Angular CLI documentation](https://angular.dev/tools/cli).
