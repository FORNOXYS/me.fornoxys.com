# me.fornoxys.com

Personal site: a business card and a CV, in English, Traditional Chinese, and
Japanese, with a light and a dark theme.

Next.js (App Router, static export), React, Tailwind CSS. `pnpm build` writes
plain files to `out/`; there is no server.

## Commands

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # static site in out/
pnpm start    # serve out/ locally
```

`pnpm dev` and `pnpm build` first run `scripts/fonts.mjs`, which copies the
Chinese and Japanese heading fonts into `public/fonts/` (gitignored).

## Deploying

Cloudflare Pages builds this repository; nothing here uploads anything.

- A push to `main` is a production deployment to `https://me.fornoxys.com`.
- A push to any other branch is a preview. Cloudflare comments its address on
  the pull request.
- The build is `pnpm build`, output `out/`. Those settings, the Pages project,
  the domain, and the DNS record are Terraform in `FORNOXYS/Infrastructure`,
  under `workloads/me/prod`.
- Node.js comes from `.node-version`, which CI reads too. pnpm comes from
  `packageManager` in `package.json`.

No Cloudflare credential is stored in this repository.

## Where things are

| Path | What it holds |
| --- | --- |
| `content/cv/<locale>.yaml` | The CV, one file per language. Read by the CV page and the home page. |
| `src/lib/i18n.ts` | Locales and every interface string. |
| `src/lib/site.ts` | Site URL, contact links, on-call dates for the home page bar. |
| `src/app/[lang]/` | Pages: home and `cv/`. |
| `src/app/(root)/page.tsx` | `/`, which redirects to the reader's language. |
| `src/app/globals.css` | Colour and type tokens for both themes. |

## Editing the CV

Edit all three YAML files. `**text**` is bold; dates are `"YYYY-MM"` and
`end: null` means "present". The schema is in `src/lib/cv.ts`, and a file that
does not match it fails the build.

## Themes

The theme follows the system setting until the reader uses the switch in the
header; that choice is kept in `localStorage`. Both palettes are sets of CSS
variables in `src/app/globals.css`. Printing always uses the light palette.
