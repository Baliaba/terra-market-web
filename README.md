## TerraMarket Web

Next.js 15 PWA for the agricultural supply chain.

### Stack
- Next.js 15 + TypeScript (App Router, `src/`)
- Tailwind CSS v4
- PWA: `src/app/manifest.ts`, `public/sw.js`, auto-registration in `src/app/layout.tsx`
- Validations: Zod schemas in `src/lib/validations`
- Domain types: `src/types`
- Mocks/fixtures for tests: `src/lib/mocks`

### Getting started
- Install: `npm install`
- Dev: `npm run dev` then open `http://localhost:3000`
- Build: `npm run build` | Start: `npm start`

### Scripts
- Lint: `npm run lint`
- Test (Vitest): `npm run test` | UI: `npm run test:ui` | Coverage: `npm run test:cov`

### PWA
- Manifest: `src/app/manifest.ts` (fr, theme `#22c55e`, portrait)
- Service worker: `public/sw.js` (offline fallback, runtime cache)
- Check in Chrome DevTools > Application > Manifest/Service Workers

### Types & validation
- Types barrel: `src/types/index.ts`
- Zod barrel: `src/lib/validations/index.ts`

### Mocks & fixtures
- Factories: `src/lib/mocks/factories.ts`
- Fixtures: `src/lib/mocks/fixtures.ts`

### VS Code
- Launch: `.vscode/launch.json` → run dev server and optional Chrome debugging

### Project context
- See `instructions.md` at repo root for product scope and architecture.
