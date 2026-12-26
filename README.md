# Rizky Ramadhan — Portfolio Specification

## Product

A personal portfolio for Rizky Ramadhan, a Jakarta-based full-stack engineer and cloud architect focused on scalable web systems, cloud automation, and applied Generative AI. The site presents his background, project case studies, technical capabilities, community leadership, and writing.

**Primary audience:** potential clients, collaborators, employers, students, and technology communities.

**Primary actions:** explore project case studies, read articles, review experience, subscribe to the newsletter, follow social profiles, and contact Rizky by email.

## Pages and routes

| Route                          | Purpose and content                                                                                                                                                                                                                                                |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                            | Landing page with hero introduction, social links, profile highlights, three featured projects, three-photo strip, four capability areas, four-stage delivery process, latest articles, experience card, Resend-backed newsletter form, and collaboration callout. |
| `/about`                       | Full biography, portrait, social and email links, reverse-chronological work history per organization, education, awards, certifications, skills, and spoken languages.                                                                                            |
| `/projects`                    | Overview of five project case studies sourced from `src/lib/projects.ts` with hero previews, impact metrics, challenge/approach/impact summaries, and links to dedicated case study pages.                                                                         |
| `/projects/<slug>`             | Five dedicated MDX case studies (`matcha-labs`, `remeflow-digital-agency`, `unpam-lpm-quality-system`, `global-ui-templates`, `smpn-41-library`) rendered with `ProjectLayout`.                                                                                    |
| `/expertise`                   | Four capability areas—full-stack engineering, cloud automation, generative AI, and interface design—plus examples and the shared four-stage working process (`Discover`, `Design`, `Deliver`, `Evolve`).                                                           |
| `/community`                   | Four community and education roles, three community principles, and a related article link.                                                                                                                                                                        |
| `/articles`                    | All published articles, sorted newest first, with titles, dates, summaries, and links to the full posts.                                                                                                                                                           |
| `/articles/<slug>`             | Five MDX technical articles rendered with `ArticleLayout` and explicit navigation back to `/articles`.                                                                                                                                                             |
| `/thank-you`                   | Newsletter confirmation page reached only after a successful Resend Audience subscription via Server Action.                                                                                                                                                       |
| `/feed.xml`                    | RSS 2.0 feed serialized directly from MDX article sources with `s-maxage=3600, stale-while-revalidate=86400`.                                                                                                                                                      |
| `/opengraph-image`             | Dynamically generated Open Graph card (`1200x630`) using `next/og`.                                                                                                                                                                                                |
| `/sitemap.xml` & `/robots.txt` | Generated XML sitemap (including all static routes, project slugs, and article slugs) and robots directives.                                                                                                                                                       |
| Any unmatched route            | Custom 404 page with a functional `Link` back to `/`.                                                                                                                                                                                                              |

## Content, assets, and external services

- **Projects (`src/lib/projects.ts` & `src/app/projects/*/page.mdx`):** Single source of truth for project metadata, metrics, tags, and visual assets (`src/images/projects/`), shared by the home page, `/projects`, `/projects/<slug>`, and `/sitemap.xml`.
- **Articles (`src/lib/articles.ts` & `src/app/articles/*/page.mdx`):** MDX posts discovered via `fast-glob`, rendered with custom Markdown components in `src/mdx-components.tsx`, and serialized directly to HTML for `/feed.xml`.
- **Delivery process (`src/lib/process.ts`):** Unified four-stage model (`Discover`, `Design`, `Deliver`, `Evolve`) shared across `/`, `/projects`, and `/expertise`.
- **Newsletter (`src/app/actions/subscribe.ts` & `src/components/NewsletterForm.tsx`):** Server Action validating email and honeypot fields before adding contacts to a Resend Audience via `RESEND_API_KEY` and `RESEND_AUDIENCE_ID`.
- **Media:** Project visuals live locally under `src/images/projects/`; profile photos, gallery images, and organization logos load via `next/image` from `res.cloudinary.com`.

## Environment variables

| Variable               | Required | Purpose                                                                |
| ---------------------- | -------- | ---------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes      | Canonical base URL for metadata, `sitemap.xml`, `robots.txt`, and RSS. |
| `RESEND_API_KEY`       | Yes      | Resend API key used by the newsletter `subscribe` Server Action.       |
| `RESEND_AUDIENCE_ID`   | Yes      | Target Resend Audience ID for newsletter subscribers.                  |

## Technical specification

- **Framework:** Next.js 16 App Router with React 19 and TypeScript 6.
- **Styling & Identity:** Tailwind CSS 4 with OKLCH CSS variables (`--primary` matcha accent), `Space Grotesk` display headings (`--font-heading`), `Inter` body text (`--font-sans`), global `:focus-visible` outlines, and `Skip to content` navigation.
- **Content & MDX:** MDX pages processed with `remark-gfm` and `rehype-prism-plus`, styled via `src/mdx-components.tsx`.
- **Interaction & UI:** `motion` for page/section transitions (`reducedMotion="user"`), `next-themes` for light/dark themes, and `@base-ui/react` for accessible UI primitives.
- **SEO & Distribution:** `metadataBase`, canonical URLs, `openGraph`, `twitter`, `Person` JSON-LD, `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, and `feed.xml`.
- **Package Management & CI:** `pnpm` 12 with `pnpm-workspace.yaml` overrides; GitHub Actions (`.github/workflows/ci.yaml`) runs `pnpm exec tsc --noEmit`, `pnpm run lint`, and `pnpm run build` on every push and pull request.
