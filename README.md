# Mike Truso Personal Website

## Built With

- [Nuxt 4](https://nuxt.com)
- [Nuxt Content 3](https://content.nuxt.com)
- [Vuetify 4](https://vuetifyjs.com/en/)

## Development

Requires Node 24+. pnpm is pinned in `package.json`; run `corepack enable` once if `pnpm` isn't on your path.

```bash
# install dependencies
$ pnpm install

# serve with hot reload at localhost:3000
$ pnpm dev
```

## Build & Deploy

The site is a client-only SPA (`ssr: false`) built as static files and deployed to GitHub Pages from `master`.

```bash
pnpm generate   # output in .output/public
```
