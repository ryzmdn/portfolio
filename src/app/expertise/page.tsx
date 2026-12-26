import { type Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn, FadeInItem, FadeInStagger } from '@/components/Motion'
import { PROCESS_STEPS } from '@/lib/process'

const capabilities = [
  {
    number: '01',
    title: 'Full-stack product engineering',
    description:
      'From interface to application logic, I build cohesive web products with a focus on clear user flows, maintainable code, and reliable delivery.',
    areas: [
      'Next.js & React',
      'TypeScript',
      'API integration',
      'Responsive interfaces',
    ],
    example: 'Matcha Labs · RemeFlow Digital Agency',
    href: '/projects',
  },
  {
    number: '02',
    title: 'Cloud systems & automation',
    description:
      'I connect the pieces behind a product so routine workflows are easier to run, from deployment pipelines to payment and digital delivery processes.',
    areas: [
      'Cloud architecture',
      'CI/CD workflows',
      'Payment automation',
      'Digital delivery',
    ],
    example: 'RemeFlow Digital Agency',
    href: '/projects',
  },
  {
    number: '03',
    title: 'Generative AI integration',
    description:
      'I explore practical ways to bring AI into engineering workflows and digital products, keeping the use case and the people using it at the center.',
    areas: [
      'AI-assisted workflows',
      'Product integration',
      'Spec-driven development',
    ],
    example: 'Writing on AI & software architecture',
    href: '/articles/bridging-full-stack-architecture-with-generative-ai',
  },
  {
    number: '04',
    title: 'Interface design & systems',
    description:
      'I turn requirements into accessible, responsive experiences, using reusable patterns to keep interfaces consistent as they grow.',
    areas: [
      'UI/UX design',
      'Wireframes & prototypes',
      'Design systems',
      'Quality assurance',
    ],
    example: 'Global UI Templates & Systems',
    href: '/projects',
  },
]

export const metadata: Metadata = {
  title: 'What I do',
  description:
    'Explore Rizky Ramadhan’s capabilities across coding, UI/UX design, graphic design, photography, videography, data analytics, and copywriting.',
}

const disciplines = [
  {
    number: '01',
    name: 'Coding',
    category: 'Engineering',
    description:
      'Building type-safe web and mobile applications, backend APIs, and scalable cloud-ready architectures.',
  },
  {
    number: '02',
    name: 'UI/UX Design',
    category: 'Product Design',
    description:
      'Translating user needs into intuitive wireframes, interactive prototypes, and accessible design systems.',
  },
  {
    number: '03',
    name: 'Graphic Design',
    category: 'Visual Identity',
    description:
      'Crafting cohesive visual compositions, brand assets, and editorial layouts grounded in multimedia training.',
  },
  {
    number: '04',
    name: 'Photography',
    category: 'Visual Storytelling',
    description:
      'Capturing documentary, community, and lifestyle frames with intentional lighting and composition.',
  },
  {
    number: '05',
    name: 'Videography',
    category: 'Motion & Story',
    description:
      'Producing and editing short-form stories, educational tech reels, and event highlights with clear pacing.',
  },
  {
    number: '06',
    name: 'Data Analytics',
    category: 'Insights',
    description:
      'Structuring academic, operational, and product datasets into clear metrics that support better decisions.',
  },
  {
    number: '07',
    name: 'Copywriting',
    category: 'Communication',
    description:
      'Writing crisp product messaging, technical articles, and campaign narratives that resonate with readers.',
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
      <path
        d="M3.25 8h9.5m0 0L8 3.25M12.75 8 8 12.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Expertise() {
  return (
    <Container className="mt-16 sm:mt-24">
      <FadeIn immediate>
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-primary">
            Capabilities · Engineering · Design
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            From a rough idea to a thoughtful digital product.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
            I work across software engineering, cloud systems, AI, and interface
            design. Bringing these disciplines together helps me see both the
            experience people use and the systems that make it work.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {['Build', 'Automate', 'Integrate AI', 'Design'].map((item) => (
              <span
                key={item}
                className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </header>
      </FadeIn>

      <section
        aria-labelledby="capabilities-heading"
        className="mt-16 sm:mt-20"
      >
        <FadeIn className="border-b border-border pb-5">
          <p className="text-sm font-medium text-primary">
            What I bring to a project
          </p>
          <h2
            id="capabilities-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
          >
            Connected capabilities
          </h2>
        </FadeIn>
        <div className="divide-y divide-border border-b border-border">
          {capabilities.map((item) => (
            <FadeIn key={item.number}>
              <article className="grid gap-5 py-8 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-8 sm:py-10">
                <p className="font-mono text-sm text-muted-foreground">
                  /{item.number}
                </p>
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,0.65fr)] lg:gap-12">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <ul
                      className="flex flex-wrap gap-2"
                      aria-label={`${item.title} areas`}
                    >
                      {item.areas.map((area) => (
                        <li
                          key={area}
                          className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                        >
                          {area}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition hover:text-primary"
                    >
                      <span className="text-muted-foreground">
                        In practice:
                      </span>{' '}
                      {item.example} <ArrowIcon />
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section aria-labelledby="disciplines-heading" className="mt-16 sm:mt-20">
        <FadeIn className="max-w-xl">
          <p className="text-sm font-medium text-primary">
            Multidisciplinary Craft
          </p>
          <h2
            id="disciplines-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
          >
            Engineering, visual storytelling, data, and words.
          </h2>
        </FadeIn>
        <FadeInStagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((item) => (
            <FadeInItem
              key={item.number}
              className="rounded-2xl border border-border bg-card/40 p-6 transition hover:border-primary/30 hover:bg-primary/5"
            >
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-medium text-primary">
                  {item.category}
                </span>
                <span className="font-mono">{item.number}</span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-foreground">
                {item.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {item.description}
              </p>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </section>

      <section aria-labelledby="workflow-heading" className="mt-16 sm:mt-20">
        <FadeIn className="max-w-xl">
          <p className="text-sm font-medium text-primary">
            A clear path from idea to outcome
          </p>
          <h2
            id="workflow-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
          >
            How I approach the work
          </h2>
        </FadeIn>
        <FadeInStagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <FadeInItem
              key={step.number}
              className="border-t border-border pt-4"
            >
              <p className="font-mono text-xs text-muted-foreground">
                {step.number}
              </p>
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {step.description}
              </p>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </section>

      <FadeIn>
        <section className="mt-16 mb-8 rounded-2xl border border-border bg-card p-6 sm:mt-20 sm:mb-12 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-primary">Explore the work</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
              See how the work comes together.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Explore the builds, decisions, and details behind the products and
              systems I’ve helped ship.
            </p>
          </div>
          <Link
            href="/projects"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-80 sm:mt-0"
          >
            View projects <ArrowIcon />
          </Link>
        </section>
      </FadeIn>
    </Container>
  )
}
