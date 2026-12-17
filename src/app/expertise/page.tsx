import { type Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn, FadeInItem, FadeInStagger } from '@/components/Motion'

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

const workflow = [
  [
    '01',
    'Discover',
    'Understand the audience, constraints, and what a useful outcome looks like.',
  ],
  [
    '02',
    'Design',
    'Map the experience and technical shape before committing to implementation details.',
  ],
  [
    '03',
    'Deliver',
    'Build in clear, reviewable steps and keep quality visible throughout the work.',
  ],
  [
    '04',
    'Evolve',
    'Use feedback and changing needs to guide the next improvements.',
  ],
]

export const metadata: Metadata = {
  title: 'Expertise',
  description:
    'Explore Rizky Ramadhan’s capabilities across full-stack engineering, cloud automation, generative AI, and interface design.',
}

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
          {workflow.map(([number, title, description]) => (
            <FadeInItem key={number} className="border-t border-border pt-4">
              <p className="font-mono text-xs text-muted-foreground">
                {number}
              </p>
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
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
              See these capabilities in context.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Browse selected projects and the thinking behind the systems,
              interfaces, and products I’ve worked on.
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
