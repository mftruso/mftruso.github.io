# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal website (Nuxt 4 + Vuetify 4 + Nuxt Content 3), deployed to GitHub Pages.

## Commands

Package manager is pnpm (version pinned via `packageManager` in `package.json`; use `corepack pnpm` if `pnpm` isn't on the path). Node 24+.

```bash
pnpm install             # postinstall runs `nuxt prepare` (generates .nuxt/, needed by eslint.config.mjs)
pnpm dev                 # dev server at localhost:3000
pnpm generate            # static build in .output/public (this is what deploys)
pnpm lint                # eslint (flat config via @nuxt/eslint)
pnpm lint:fix
pnpm test                # vitest run
pnpm test test/ArticleCard.test.js   # single test file
pnpm test -u             # update snapshots
```

Build scripts are blocked by default in pnpm; allowed packages are listed under `allowBuilds` in `pnpm-workspace.yaml`.

## Architecture

- **Client-only SPA on static hosting**: `ssr: false`, built with `nuxt generate`. Nuxt emits `index.html`, `200.html` and `404.html`; GitHub Pages serves `404.html` for deep links like `/projects/emberDays`, and the SPA router takes over.
- **Content-driven projects**: each file in `content/projects/*.md` is a project, defined as the `projects` collection in `content.config.ts` (zod schema for the frontmatter fields: `createdAt`, `img`, `alt`, `link`; `title`/`description` are built in).
  - Content 3 prerenders the collection to `/__nuxt_content/projects/sql_dump.txt`, which the browser loads into WASM SQLite to run `queryCollection` queries.
  - Content 3 **lowercases paths** (`emberDays.md` → `/projects/emberdays`). `app/pages/projects/[...slug].vue` lowercases `route.path` before querying so the older camelCase URLs keep working.
  - `app/pages/index.vue` lists projects newest first by `createdAt` and renders `app/components/ArticleCard.vue`.
- **Vuetify** is set up by hand in `app/plugins/vuetify.js` (all components/directives, custom `mikeTheme`: primary `#601A0D`, accent `#DBA63A`, secondary `#FAF7D4`). `eslint-plugin-vuetify`'s `flat/recommended-v4` config flags Vuetify 3 → 4 API changes (grid props, typography classes).
- Analytics via the `nuxt-gtag` module, fonts (Nunito, Roboto) via `@nuxt/fonts`; both configured in `nuxt.config.ts`.
- `app/layouts/error.vue` is a leftover Nuxt 2-style file and isn't used as an error page.

## Testing

Vitest uses `@nuxt/test-utils` (`environment: 'nuxt'`, happy-dom), so the `@`/`~` aliases resolve to `app/`. Components are `shallowMount`ed with `NuxtLink` stubbed by `RouterLinkStub`; Vuetify isn't registered, so `v-*` tags render as plain elements in snapshots (`test/__snapshots__/`).

## CI / Deploy

- `.github/workflows/ci.yml`: lint + test on non-master pushes and PRs to master.
- `.github/workflows/deploy.yml`: on push to `master` (or manual run), a read-only `build` job runs lint + test + `pnpm generate` and uploads `.output/public` as a Pages artifact; a separate `deploy` job (only `pages: write` + `id-token: write`) publishes it with `actions/deploy-pages`. The repo's Pages source must be set to "GitHub Actions"; there is no `gh-pages` branch involved.
- Dependabot opens dependency bump PRs.
