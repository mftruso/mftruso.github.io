# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal website (Nuxt 3 + Vuetify 3 + Nuxt Content v2), deployed to GitHub Pages.

## Commands

Package manager is Yarn; Node is pinned to `>=18.12.1 <19` (CI reads this from `package.json`).

```bash
yarn install
yarn dev                 # dev server at localhost:3000
yarn build               # output in .output/public (dist/ is a local symlink to it)
yarn preview
yarn lint                # eslint on .vue files only
yarn lint:fix
yarn test                # vitest run (jsdom)
yarn test test/ArticleCard.test.js   # single test file
yarn test -u             # update snapshots
```

## Architecture

- **Client-only SPA**: `ssr: false` with the Nitro `service-worker` preset. Nuxt Content requires a service worker to query content in a client-only static site (see README), so don't switch to SSR/`generate` without accounting for that.
- **Content-driven projects**: each file in `content/projects/*.md` is a project. Frontmatter fields used by the UI: `title`, `description`, `createdAt` (sort key, newest first on the home page), `img`, `alt`, `link`.
  - `pages/index.vue` lists them via `queryContent('/projects')` and renders `components/ArticleCard.vue`.
  - `pages/projects/[...slug].vue` renders one by `route.path` with `<ContentDoc>`.
- **Plugins** in `plugins/` are auto-registered by Nuxt (the `plugins: []` in `nuxt.config.js` is unused):
  - `vuetify.js` creates Vuetify with all components/directives and the custom `mikeTheme` (primary `#601A0D`, accent `#DBA63A`, secondary `#FAF7D4`).
  - `gtag.js` sets up Google Analytics with router tracking.
- Global styles: Vuetify + MDI icon CSS + `assets/app.scss`, loaded via `css` in `nuxt.config.js`. Fonts (Nunito, Roboto) via `@nuxtjs/google-fonts`.
- Static assets (images referenced by content frontmatter) live in `public/images/`.

## Testing

Vitest runs with its own `vitest.config.js` (plain Vite + `@vitejs/plugin-vue`, not the Nuxt environment), so Nuxt auto-imports and Vuetify are not available in tests. Components are `shallowMount`ed with `NuxtLink` stubbed by `RouterLinkStub`, and assertions are mostly snapshots in `test/__snapshots__/`. The `@` alias resolves to the repo root.

## CI / Deploy

- `.github/workflows/ci.yml`: lint + test on non-master pushes and PRs to master.
- `.github/workflows/deploy.yml`: on push to `master`, lint + test + `yarn build`, then publishes `.output/public` to the `gh-pages` branch.
- Dependabot opens dependency bump PRs.
