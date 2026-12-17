import { type Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn, FadeInItem, FadeInStagger } from '@/components/Motion'

const experiences = [
  {
    number: '01',
    organization: 'Google Developers Group',
    role: 'Community Associate · South Jakarta',
    period: '2026 — Present',
    description:
      'Help organize developer workshops, tech talks, and collaborative programs that connect local developers with practical learning and one another.',
    contribution: 'Developer events · Peer learning · Community building',
  },
  {
    number: '02',
    organization: 'Google',
    role: 'Google Student Ambassador',
    period: '2026',
    description:
      'Selected for the 2026 ambassador program from a nationwide applicant pool of more than 81,000. Share Google AI and technology learning with the campus community.',
    contribution: 'Campus advocacy · AI education · Student community',
  },
  {
    number: '03',
    organization: 'Novo Club · Paragon Corp',
    role: 'Community Associate · Top 300 Sociopreneur',
    period: '2026',
    description:
      'Take part in youth leadership and sociopreneurship initiatives, bringing community needs and collaborative problem-solving into the work.',
    contribution: 'Youth leadership · Social impact · Collaboration',
  },
  {
    number: '04',
    organization: 'Universitas Pamulang',
    role: 'IT Specialist & Laboratory Assistant',
    period: '2025 — Present',
    description:
      'Support digital systems and laboratory operations while helping students build confidence through practical computing and development work.',
    contribution: 'Student mentoring · Digital operations · Peer support',
  },
]

const principles = [
  {
    number: '01',
    title: 'Make learning practical',
    description:
      'Hands-on examples and shared practice help people turn new ideas into skills they can use.',
  },
  {
    number: '02',
    title: 'Make room for beginners',
    description:
      'A healthy tech community welcomes questions and makes it easier for people to take their first step.',
  },
  {
    number: '03',
    title: 'Show up consistently',
    description:
      'Regular learning and collaboration build trust and momentum beyond a single event.',
  },
]

export const metadata: Metadata = {
  title: 'Community',
  description:
    'Community leadership, campus technology advocacy, mentoring, and social impact initiatives by Rizky Ramadhan.',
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

export default function Community() {
  return (
    <Container className="mt-16 sm:mt-24">
      <FadeIn immediate>
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-primary">
            Community · Learning · Leadership
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Technology has more impact when we learn and build together.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
            Alongside engineering, I contribute to developer communities, campus
            technology education, and student support. These experiences keep my
            work connected to the people it is meant to serve.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              'Developer communities',
              'Campus advocacy',
              'Mentoring',
              'Social impact',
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

      <section
        aria-labelledby="community-experience"
        className="mt-16 sm:mt-20"
      >
        <FadeIn className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-sm font-medium text-primary">
              Where I contribute
            </p>
            <h2
              id="community-experience"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
            >
              Community experience
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            A few of the communities and learning environments I’m grateful to
            be part of.
          </p>
        </FadeIn>

        <ol className="divide-y divide-border">
          {experiences.map((item) => (
            <li key={item.number}>
              <FadeIn className="grid gap-5 py-8 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-8 sm:py-9">
                <span className="font-mono text-sm text-muted-foreground">
                  /{item.number}
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {item.organization}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {item.role}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    {item.contribution}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground sm:pt-1">
                  {item.period}
                </p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </section>

      <FadeIn>
        <section
          aria-labelledby="community-principles"
          className="mt-16 rounded-2xl bg-muted/60 p-6 sm:mt-20 sm:p-8"
        >
          <div className="max-w-xl">
            <p className="text-sm font-medium text-primary">What I believe</p>
            <h2
              id="community-principles"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
            >
              Good communities make it easier to keep growing.
            </h2>
          </div>
          <FadeInStagger className="mt-8 grid gap-6 sm:grid-cols-3">
            {principles.map((item) => (
              <FadeInItem key={item.number}>
                <article className="border-t border-border pt-4">
                  <p className="font-mono text-xs text-muted-foreground">
                    {item.number}
                  </p>
                  <h3 className="mt-3 text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="mt-16 mb-8 grid gap-8 border-b border-border pb-12 sm:mt-20 sm:mb-12 sm:grid-cols-[1fr_auto] sm:items-center sm:pb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary">
              A few reflections
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
              Community work is part of how I think about technology.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              I’ve written about practical, inclusive developer communities and
              why shared learning matters in a fast-moving field.
            </p>
          </div>
          <Link
            href="/articles/building-inclusive-tech-communities-on-campus"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground transition hover:text-primary"
          >
            Read the article <ArrowIcon />
          </Link>
        </section>
      </FadeIn>
    </Container>
  )
}
