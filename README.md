# Portfolio

Personal portfolio site. Available here: [Portfolio](https://grantballmer.github.io/portfolio)

## Deploying to Cloudflare

`npm run build` copies the public files (`index.html`, `css/`, `scripts/`, `assets/`) into `dist/`. Run `npx wrangler login` once first.

- **Workers (static assets):** `npm run deploy`, configured in `wrangler.jsonc`. Preview locally with `npm run dev`.
- **Pages (direct upload):** `npm run deploy:pages`
- **Pages (Git integration):** build command `npm run build`, output directory `dist`.
