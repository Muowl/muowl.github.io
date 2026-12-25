# CLAUDE.md

Guidance for Claude Code (claude.ai/code) working in this repository.

## What this is

The site behind **muowl.dev** — theme showcases, extension guide and projects. Astro,
static output, no framework runtime, deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

It is a **separate repo from the themes themselves**. `Muowl/carmilla` holds the
theme (palette, VS Code port, changelog); this repo only presents it.

## No personal data on the site

`muowl.dev` is the domain submitted for publisher verification on the VS Code
Marketplace. The Marketplace team rejected it once (2026-12-22) for containing
personal info. Pages, metadata and social cards speak for the publisher
**muowl**: no real name, e-mail, personal profiles or résumé content. Support goes
through each theme's GitHub issues.

The site must also describe the extensions: what they do and how to use them.
That lives in `/extensions/`, fed by `src/data/extensions.ts`.

## The palette rule — read this before touching any colour

**Keep colour literals in palette data, never in components.** Each theme's palette lives in that
theme's own repo, and `src/data/` holds byte-identical copies refreshed by:

```sh
npm run sync:palette              # busca todas e reescreve as cópias
npm run sync:palette -- --check   # falha se alguma estiver desatualizada (roda no CI)
```

| Tema     | Fonte                                       | Cópia                            | Loader              |
| -------- | ------------------------------------------- | -------------------------------- | ------------------- |
| Cadenza | `Muowl/cadenza` → `palette/cadenza.yaml` | `src/data/cadenza.palette.yaml` | `src/lib/cadenza.ts` |
| Cadenza Chandelier | `…/palette/cadenza-chandelier.yaml` (overlay) | `src/data/cadenza-chandelier.palette.yaml` | mesclado em `cadenza.ts` |
| Vesperveil | `Muowl/vesperveil` → `src/palette.json` | `src/data/vesperveil.palette.json` | `src/lib/vesperveil.ts` |
| Carmilla | `Muowl/carmilla` → `palette/carmilla.toml`  | `src/data/carmilla.palette.toml` | `src/lib/palette.ts` |
| Papilio  | `Muowl/papilio-theme` → `palette/papilio.yaml` | `src/data/papilio.palette.yaml` | `src/lib/papilio.ts` |
| Papilio Blood Blossom | `…/palette/papilio-blood-blossom.yaml` (overlay) | `src/data/papilio-blood-blossom.palette.yaml` | mesclado em `papilio.ts` |

The format is each theme repo's choice — TOML and YAML both, parsed by
`smol-toml` and `js-yaml`. Do not convert one to the other to "standardise":
those files are read by the themes' own generators, which would break.

These loaders and the studio palette are the only source of colour in the site: CSS custom properties,
swatch grids, token maps and flavor cards all derive from them. A colour changes
in exactly one place. Adding a hardcoded hex re-creates the drift problem this
structure was built to solve.

**Social cards too.** `npm run og` renders `public/og/*.png` at 1200×630 from the
same palette data, using system Chrome via `playwright-core`. Re-run it when a
palette or a tagline changes. A theme without its own card falls back to
`og/default.png` — the theme page checks the file exists at build time rather
than emitting a link to a 404.

**Contrast ratios are computed, never typed.** `src/lib/contrast.ts` implements
WCAG relative luminance; the Papilio page measures every token against its own
background at build time. If a palette changes, the published ratios follow.

The Carmilla editor chrome and accent hover also come from the TOML's UI tokens.
`src/data/carmilla.source.json` pins the theme revision used by the showcase;
palette sync reads that revision while the theme is in PR. Update the revision
and version together when adopting a newer release, including its generated
`docs/preview.tokens.json` sample, icons and VSIX in `public/themes/carmilla/`.

## i18n
The site uses Cadenza as its base palette (`src/lib/studio.ts` → `src/lib/cadenza.ts`)
and its structure: one flat background, hairline borders, grey text, a light primary
button, red only for what is active. The type is Host Grotesk. Other theme showcases
retain their own palettes and Cormorant/Plex. `CadenzaEditor.astro` isolates a syntax
colour and switches variant with native radios and `:has()`, no JavaScript; its code
in `src/data/cadenza.sample.ts` mirrors the theme's `tests/fixtures/preview.tsx`,
and `public/themes/cadenza/` holds copies of that repo's generated assets. Cinder's foundation, semantic and
syntax JSON files are byte-identical upstream copies refreshed by `sync:palette`.


Every page exists at `/pt/…` and `/en/…` — real routes, not a JS toggle, so both
languages are indexable. Rules:

- Routes live under `src/pages/[lang]/` and use `langPaths()` from `src/i18n/paths.ts`.
- Paths are **identical across languages**; only the prefix differs. This is what
  makes the language switch in `Base.astro` a simple prefix swap.
- UI strings go in `src/i18n/ui.ts`. Content strings that belong to a piece of
  data (theme summaries, project descriptions) live beside the data as `{pt, en}`.
- `/` is `src/pages/index.astro`: it redirects by `navigator.language`. Astro's
  built-in `redirectToDefaultLocale` is off on purpose — it emitted a 2-second
  meta-refresh and ignored the visitor's language.
- `404.astro` sits at the root and is bilingual, because the bad URL could be in
  either language. GitHub Pages serves it with a real 404 status.

## Adding things

- **A theme**: add an entry to `src/data/themes.ts`. The listing, the home cards
  and the sitemap follow automatically. The detail route
  `src/pages/[lang]/themes/[slug].astro` renders a per-theme showcase component
  chosen by slug.
- **A published extension**: add an entry to `src/data/extensions.ts`. Versions of
  themes with a showcase come from `themes.ts`; variant labels must match the
  extension manifest.
- **A project**: add an entry to `src/data/projects.ts`. No new route needed.

## Deploy

- `SITE_URL` (a repository *variable*) overrides the canonical/OG/sitemap origin.
  It exists so the site could be reviewed on `muowl.github.io` before the domain
  moved. With the variable unset, the build uses `https://muowl.dev`.
- The custom domain is configured in the repo's Pages settings. If a `CNAME` file
  is ever added to `public/`, it must agree with that setting.

## Why `@emnapi/core` and `@emnapi/runtime` are devDependencies

Nothing in this site imports them. They are declared because npm on Windows resolves
the lockfile without the `@emnapi/*` entries that `@img/sharp-libvips-linux-*`
needs, and the Linux runner's `npm ci` then fails with `EUSAGE — Missing:
@emnapi/runtime` or `@emnapi/core`. Declaring both keeps the lock complete on every platform.

Do not "clean it up". `--omit=optional` is *not* an alternative: it also drops
the esbuild and Astro compiler platform binaries, which are required — the build
dies with `MODULE_NOT_FOUND`.

## Conventions

- Commit messages in **Portuguese**, sentence-style subject. Solo repo, commits go
  straight to `main`.
- Comments in the code are in Portuguese, matching the sibling theme repo.

## Astro reference

Full documentation: https://docs.astro.build

- [Routing and dynamic routes](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Styling](https://docs.astro.build/en/guides/styling/)
- [Internationalization](https://docs.astro.build/en/guides/internationalization/)
