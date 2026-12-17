import { type Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn, FadeInItem, FadeInStagger } from '@/components/Motion'

const projects = [
  {
    number: '01',
    name: 'Matcha Labs',
    category: 'Product engineering · Independent practice',
    summary:
      'A small engineering practice for turning promising ideas into useful, production-minded digital products.',
    challenge:
      'Early-stage ideas often need to move quickly from a rough concept to a coherent product without losing sight of maintainability.',
    approach:
      'I shape the product scope, establish a clear technical foundation, and build reusable patterns that support both experimentation and future growth.',
    impact:
      'Creates a repeatable path from concept to working software, while giving each project a foundation that can evolve beyond its first release.',
    role: 'Founder · Project manager · Full-stack engineer',
    stack: [
      'Product strategy',
      'Full-stack development',
      'Cloud architecture',
      'AI integration',
    ],
    href: 'https://ryzmdn.net',
    label: 'Visit Matcha Labs',
  },
  {
    number: '02',
    name: 'RemeFlow Digital Agency',
    category: 'Commerce · Digital products',
    summary:
      'An e-commerce experience for discovering and purchasing digital assets, with delivery and licensing built into the flow.',
    challenge:
      'Digital goods need a purchase journey that feels straightforward for customers and dependable for the people managing the catalog.',
    approach:
      'I connected the storefront experience with payment processing, automated asset delivery, and license management as one end-to-end workflow.',
    impact:
      'Reduces manual work after checkout and gives customers a clearer path from purchase to accessing their licensed files.',
    role: 'Product design · Full-stack development · Automation',
    stack: [
      'E-commerce',
      'Payment workflows',
      'License management',
      'Automation',
    ],
    href: 'https://ryzmdn.net',
    label: 'Explore the project',
  },
  {
    number: '03',
    name: 'UNPAM LPM Quality System',
    category: 'Education · Internal systems',
    summary:
      'An internal quality assurance and academic evaluation platform supporting the work of Universitas Pamulang’s LPM.',
    challenge:
      'Quality assurance teams need academic evidence and evaluation information to be organized and accessible across institutional processes.',
    approach:
      'I support the information system and academic evaluation data workflows, with attention to reliable administration and practical day-to-day use.',
    impact:
      'Helps bring quality assurance information into a more organized digital workflow and supports preparation for academic evaluation and accreditation.',
    role: 'IT specialist · System administration · Data support',
    stack: [
      'Information systems',
      'Academic data',
      'Quality assurance',
      'Web administration',
    ],
    href: 'https://ryzmdn.net',
    label: 'Project overview',
  },
  {
    number: '04',
    name: 'Global UI Templates & Systems',
    category: 'Design systems · Client work',
    summary:
      'Responsive interface templates, prototypes, and application experiences created for international clients and marketplaces.',
    challenge:
      'A polished interface must remain consistent across screens and devices while still fitting the goals and identity of each client.',
    approach:
      'I translate requirements into clear page structures, reusable visual patterns, and responsive implementations, iterating from wireframes through delivery.',
    impact:
      'Gives clients a coherent interface foundation they can present, adapt, and extend across their digital products.',
    role: 'UI/UX design · Prototyping · Front-end development',
    stack: ['Responsive UI', 'Design systems', 'Prototyping', 'Accessibility'],
    href: 'https://ryzmdn.net',
    label: 'View selected work',
  },
  {
    number: '05',
    name: 'SMPN 41 Library Empowerment',
    category: 'Community · Literacy',
    summary:
      'A community initiative focused on making the SMPN 41 school library more welcoming, organized, and useful to students.',
    challenge:
      'A school library can have a stronger role in learning when its resources and day-to-day experience are easier for students to navigate.',
    approach:
      'I contributed to improving library organization and exploring practical digital support around the library’s literacy activities.',
    impact:
      'Supports a more accessible library experience and encourages students to engage with reading and learning resources.',
    role: 'Community initiative · Digital support',
    stack: ['Literacy', 'Information organization', 'Community collaboration'],
    href: 'https://ryzmdn.net',
    label: 'Learn about the initiative',
  },
]

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected product, engineering, and community projects, with the challenges, approach, and impact behind each one.',
}

function ArrowIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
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

export default function Projects() {
  return (
    <Container className="mt-16 sm:mt-24">
      <FadeIn immediate>
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-primary">
            Selected work · 2024—2026
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Projects built around real problems and useful outcomes.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
            A closer look at the products, systems, and community work I’ve
            contributed to. Each case study covers the context, my approach, and
            the difference the work is designed to make.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              'Product engineering',
              'Cloud & automation',
              'UI/UX',
              'Community',
            ].map((item) => (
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

      <section aria-label="Project case studies" className="mt-16 sm:mt-20">
        <div className="divide-y divide-border border-y border-border">
          {projects.map((project) => (
            <FadeIn key={project.number}>
              <article className="grid gap-8 py-10 sm:py-12 lg:grid-cols-[5rem_minmax(0,1fr)] lg:gap-10">
                <p className="font-mono text-sm text-muted-foreground">
                  /{project.number}
                </p>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      {project.name}
                    </h2>
                    <p className="text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase">
                      {project.category}
                    </p>
                  </div>
                  <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
                    {project.summary}
                  </p>

                  <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                    <div>
                      <dt className="text-sm font-semibold text-foreground">
                        The challenge
                      </dt>
                      <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                        {project.challenge}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm font-semibold text-foreground">
                        The approach
                      </dt>
                      <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                        {project.approach}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-muted/60 p-5 sm:col-span-2 sm:p-6">
                      <dt className="text-sm font-semibold text-foreground">
                        The impact
                      </dt>
                      <dd className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
                        {project.impact}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-5 border-t border-border pt-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="space-y-3">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">
                          My role:
                        </span>{' '}
                        {project.role}
                      </p>
                      <ul
                        className="flex flex-wrap gap-2"
                        aria-label="Project focus areas"
                      >
                        {project.stack.map((item) => (
                          <li
                            key={item}
                            className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={project.href}
                      className="inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground transition hover:text-primary"
                    >
                      {project.label}
                      <ArrowIcon />
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <FadeIn>
        <section className="mt-20 grid gap-10 border-b border-border pb-16 sm:mt-24 sm:grid-cols-[0.8fr_1.2fr] sm:pb-20">
          <div>
            <p className="text-sm font-medium text-primary">How I work</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
              Useful work starts with understanding the people behind it.
            </h2>
          </div>
          <FadeInStagger className="grid gap-6 sm:grid-cols-3">
            {[
              [
                '01',
                'Understand',
                'Map the user need, constraints, and the outcome that matters.',
              ],
              [
                '02',
                'Build',
                'Choose a practical approach and turn it into a clear, maintainable experience.',
              ],
              [
                '03',
                'Improve',
                'Use feedback and real usage to refine what is working and what comes next.',
              ],
            ].map(([number, title, description]) => (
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
      </FadeIn>

      <FadeIn>
        <section className="mt-16 mb-8 rounded-2xl border border-border bg-card p-6 sm:mt-20 sm:mb-12 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-primary">
              Have a project in mind?
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
              Let’s make something useful.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              I’m open to thoughtful collaborations across software, digital
              products, and community initiatives.
            </p>
          </div>
          <Link
            href="mailto:ryzmdn@gmail.com"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-80 sm:mt-0"
          >
            Get in touch <ArrowIcon />
          </Link>
        </section>
      </FadeIn>
    </Container>
  )
}
