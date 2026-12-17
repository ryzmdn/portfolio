# Rizky Ramadhan — Portfolio Specification

## Product

A personal portfolio for Rizky Ramadhan, a Jakarta-based full-stack engineer, cloud architect, and AI-focused product builder. The site presents his background, selected work, technical capabilities, community activity, and writing. Its main goals are to make that work easy to explore and to give visitors a direct way to get in touch.

**Primary audience:** potential clients, collaborators, employers, students, and technology communities.

**Primary actions:** explore projects, read articles, review experience, follow social profiles, and contact Rizky by email.

## Pages and routes

| Route                                                                | Purpose and content                                                                                                                                                                                                                      |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                                                  | Landing page with a short introduction, social links, photo gallery, profile highlights, three featured projects, four capability areas, the three latest articles, a short experience list, newsletter form, and collaboration callout. |
| `/about`                                                             | Full biography, portrait, social and email links, work history, education, awards, certifications, skills, and spoken languages.                                                                                                         |
| `/projects`                                                          | Five project case studies. Each describes its context, challenge, approach, intended impact, Rizky’s role, and focus areas.                                                                                                              |
| `/expertise`                                                         | Four capability areas—full-stack engineering, cloud automation, generative AI, and interface design—plus examples and a four-stage working process.                                                                                      |
| `/community`                                                         | Four community and education roles, three community principles, and a related article link.                                                                                                                                              |
| `/articles`                                                          | All published articles, sorted newest first, with titles, dates, summaries, and links to the full posts.                                                                                                                                 |
| `/articles/bridging-full-stack-architecture-with-generative-ai`      | Article on building AI-native products on reliable full-stack and cloud foundations.                                                                                                                                                     |
| `/articles/designing-automated-digital-asset-ecommerce`              | Article on automating digital-product checkout, licensing, and delivery.                                                                                                                                                                 |
| `/articles/spec-driven-development-for-predictable-scalable-systems` | Article on specifications, testable requirements, CI/CD, and quality assurance.                                                                                                                                                          |
| `/articles/building-inclusive-tech-communities-on-campus`            | Article on practical, inclusive technology education and community building.                                                                                                                                                             |
| `/articles/crafting-pixel-perfect-zero-friction-interfaces`          | Article on connecting interface design, responsiveness, accessibility, and frontend engineering.                                                                                                                                         |
| `/thank-you`                                                         | Newsletter confirmation message. It is a presentation page, not proof that an email subscription was saved.                                                                                                                              |
| `/feed.xml`                                                          | RSS 2.0 feed generated from the article pages.                                                                                                                                                                                           |
| Any unmatched route                                                  | Custom 404 page with a page-not-found message and a “Go back home” control. The control currently has no navigation handler.                                                                                                             |

## Page specifications

### Home

- Introduces Rizky as a full-stack and cloud architect working with generative AI.
- Links to the About and Projects pages, plus GitHub, LinkedIn, X, and Instagram.
- Shows five personal photos and four profile highlights: a Google Student Ambassador applicant cohort of 81,000+, a Top 300 Novo Club sociopreneur result, computer science studies, and availability for remote work from Jakarta.
- Features Matcha Labs, RemeFlow Digital Agency, and the UNPAM LPM Quality System.
- Summarizes four capability areas: full-stack architecture, cloud and CI/CD, generative AI, and UI/UX and quality.
- Shows the three newest articles and four experience entries: Universitas Pamulang, Google Developers Group, Matcha Labs, and Google.
- Includes a collaboration email link and a link to community work.

### About

- Covers Rizky’s professional profile and work across web and mobile engineering, cloud automation, generative AI, UI/UX, and quality assurance.
- Lists experience at Universitas Pamulang, Matcha Labs, Google Developers Group, freelance marketplaces, ShopeePay/Novo Club/Google, and Coding Camp/MS Digital Printing.
- Lists education at Universitas Pamulang and SMK Islamiyah Ciputat.
- Lists the Google Student Ambassador 2026 selection and Top 300 Sociopreneur recognition.
- Lists four certifications: Career & Productivity Acceleration with Gemini, Spec-Driven Development with Kiro, AI Fundamentals, and JavaScript & Web Programming Fundamentals.
- Lists six skill areas and Indonesian, English, Japanese, and Arabic language proficiency.

### Projects

1. **Matcha Labs:** product engineering practice for taking early ideas toward maintainable, production-minded digital products.
2. **RemeFlow Digital Agency:** digital-product commerce covering payment workflows, license management, and automated delivery.
3. **UNPAM LPM Quality System:** institutional quality-assurance and academic-evaluation workflows at Universitas Pamulang.
4. **Global UI Templates & Systems:** responsive templates, prototypes, and interface systems for international clients and marketplaces.
5. **SMPN 41 Library Empowerment:** community work to improve school-library organization and support student literacy.

The page also presents a three-stage work approach—Understand, Build, Improve—and an email contact callout. Each case study has a project link; all five currently point to `https://ryzmdn.net` rather than to separate project websites.

### Expertise

- **Full-stack product engineering:** application interfaces, logic, APIs, and responsive web products.
- **Cloud systems and automation:** architecture, CI/CD, payment workflows, and digital delivery.
- **Generative AI integration:** practical AI use in products and engineering workflows.
- **Interface design and systems:** UI/UX, wireframes, prototypes, reusable design patterns, and quality assurance.

The page presents the work sequence as Discover, Design, Deliver, and Evolve, with links to related projects or writing.

### Community

- Google Developers Group — Community Associate in South Jakarta.
- Google — Google Student Ambassador, 2026.
- Novo Club by Paragon Corp — Community Associate and Top 300 Sociopreneur.
- Universitas Pamulang — IT Specialist and Laboratory Assistant.

The page emphasizes practical learning, welcoming beginners, and consistent participation. It links to the article about inclusive technology communities.

### Articles

The article collection currently contains five MDX posts. Each post has an author, publication date, title, summary, full article body, formatted date, and syntax-highlighted code examples where present. The listing and home-page preview are ordered by publication date, newest first.

## Shared experience and visual behavior

- A shared header, page container, and footer frame every route.
- Desktop navigation links to About, Articles, Projects, Community, and Expertise. The mobile menu exposes the same routes in a popover. The active desktop route receives a visual indicator.
- The avatar links to the home page. On the home page, it scales down as the visitor scrolls; the header adjusts its position with the scroll.
- The theme control switches between light and dark themes. The initial theme follows the visitor’s system preference.
- Content is responsive across mobile, tablet, and desktop layouts, with a centered, width-limited reading area.
- Page sections and lists use fade-in and staggered reveal animations. The motion provider respects the visitor’s reduced-motion preference.
- Article content uses readable prose styling. Fenced code blocks receive syntax highlighting.
- The interface uses semantic page sections, descriptive image text where supplied, accessible labels for icon-only controls, and visible keyboard focus styling.

## Content, assets, and external services

- Page copy, project details, experience, and profile information are authored in the route components.
- Article pages are authored as MDX under `src/app/articles`; the article index discovers those files and derives its list from their metadata.
- Profile photos, gallery images, and several experience logos are delivered from Cloudinary. Next.js image configuration allows the `res.cloudinary.com` host.
- `src/images/logos` also contains local SVG marks for Animaginary, Cosmos, Helio Stream, and Open Shuttle.
- The site links to GitHub, LinkedIn, X, Instagram, and `ryzmdn@gmail.com`. It does not include an on-site contact form.
- The newsletter field is a required email input with browser-level email validation. Submitting it navigates to `/thank-you`; there is currently no mailing-list provider, subscription endpoint, or email storage connected to the form.
- Project case-study calls to action currently resolve to the portfolio’s root URL.
- `/feed.xml` needs `NEXT_PUBLIC_SITE_URL` to generate absolute feed and article links. The route returns an error when that variable is missing.

## Technical specification

- **Framework:** Next.js 16 App Router with React 19 and TypeScript 6.
- **Styling:** Tailwind CSS 4, CSS theme variables, light/dark color tokens, and typography styles for articles.
- **Content:** MDX pages processed with `remark-gfm` and `rehype-prism-plus`.
- **Interaction:** Motion for page and section transitions; `next-themes` for theme state; Headless UI for the mobile navigation popover; Base UI and shared button/card components for interface elements.
- **Images:** Next.js Image component with remote Cloudinary assets.
- **Supporting utilities:** RSS generation with `feed`, article discovery with `fast-glob`, and article HTML parsing with Cheerio.
- **Main source areas:** `src/app` contains routes and article content; `src/components` contains shared interface elements; `src/lib` contains article and date utilities; `src/styles` contains global and code-block styles.

## Build, quality, and deployment

- Package scripts provide development and production builds, production serving, ESLint checks, and Prettier formatting and checks.
- GitHub Actions runs on pushes and pull requests. The workflow uses Node.js 22 and pnpm 12, then runs TypeScript checks, ESLint, and a production build. Older in-progress runs for the same workflow and Git ref are cancelled when a newer run starts.
- The Vercel project uses the Next.js framework preset. Its GitHub integration is configured to cancel outdated queued deployments when a newer commit is pushed. The latest commit still deploys; separate pushes made after an earlier deployment has finished can each create a deployment.
- The production build in CI sets `NEXT_PUBLIC_SITE_URL` to `https://ryzmdn.net`. The same variable must be available to the deployed app for the RSS route to work.
