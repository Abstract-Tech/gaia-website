# GAIA – Green AI-Build Academy

Astro website for the GAIA Erasmus+ cooperation partnership in vocational education and training.

The site is a static, English-first Astro project. It uses TypeScript, Tailwind CSS v4, Lenis for smooth scrolling, Lucide for UI icons, ESLint, Prettier and Husky.

## Project structure

```text
src/
├── components/
│   ├── Seo.astro    # Page metadata, social cards and structured data
│   ├── heros/      # Reusable hero sections
│   ├── section/    # Reusable section layout, eyebrow and heading primitives
│   ├── site/       # Header, footer, brand, scrolling and reveal behavior
│   └── ui/         # Buttons, containers and back-to-top control
├── features/
│   └── home/
│       ├── index.astro # Homepage composition
│       └── sections/   # Homepage-only sections
├── pages/              # Astro routes
│   ├── index.astro     # Root route
│   └── robots.txt.ts   # Generated robots.txt
├── content/            # Reserved for future Markdown collections
│   └── README.md
├── i18n/               # Locale configuration and translation dictionaries
│   ├── en.json
│   ├── config.mjs
│   └── ui.ts
├── layouts/            # Shared document layout
└── styles/             # Tailwind entry point and global base styles
public/                 # Logos, favicon assets and partner images
```

The homepage implementation lives in `src/features/home/`. The `src/content/` directory is reserved for future editorial collections and currently contains only documentation.

Component styling uses Tailwind utility classes directly in Astro markup. `src/styles/global.css` is intentionally limited to Tailwind setup, design tokens, global base styles and accessibility behavior.

Long-form editorial content can later belong in `src/content/`, while homepage copy and its simple structured lists live in `src/i18n/en.json`. A future locale can be added as another dictionary without changing the visual components.

## Commands

| Command             | Action                                  |
| ------------------- | --------------------------------------- |
| `pnpm install`      | Install dependencies                    |
| `pnpm dev`          | Start the local Astro server            |
| `pnpm check`        | Run Astro's type and component checks   |
| `pnpm test`         | Run the current validation test command |
| `pnpm lint`         | Run ESLint                              |
| `pnpm format`       | Format the project                      |
| `pnpm format:check` | Check formatting without changing files |
| `pnpm build`        | Check and build the production site     |
| `pnpm preview`      | Preview the production build locally    |

For the repository's background development workflow, use `astro dev --background`. Manage it with `astro dev status`, `astro dev logs` and `astro dev stop`.

Pull requests run separate lint, test and build jobs in GitHub Actions. The
current test command runs Astro's type and component checks; a dedicated test
framework can be added later without changing the workflow structure.

## SEO configuration

Set `PUBLIC_SITE_URL` before a production build, for example by copying `.env.example` to `.env`. Astro uses it for canonical URLs, Open Graph URLs, JSON-LD, `robots.txt` and the generated sitemap. Without it, local development still works, but absolute canonical and social URLs are omitted.

## Git hooks

Husky runs these checks automatically:

- `pre-commit`: `pnpm format:check` and `pnpm lint`
- `pre-push`: `pnpm build`

The project requires Node.js `>=24.0.0` and uses pnpm. The repository pins the
expected major version in `.nvmrc` for local development and CI configuration.

## Content and translations

The current homepage is English-first. `src/i18n/en.json` contains the visible copy, navigation labels and project lists. `src/i18n/ui.ts` exposes the dictionary and provides the typed lookup used by the Astro pages. Additional locales can be added as new JSON dictionaries later.
