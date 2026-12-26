import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { FadeIn, FadeInItem, FadeInStagger } from '@/components/Motion'
import { Section } from '@/components/Section'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import {
  INFLUENTIAL_BOOKS,
  INFLUENTIAL_PEOPLE,
  INFLUENTIAL_PODCASTS,
  type InfluenceItem,
} from '@/lib/influences'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-foreground transition hover:text-primary"
      >
        <Icon className="h-6 w-6 flex-none fill-muted-foreground transition group-hover:fill-primary" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

function InfluenceGroup({
  heading,
  items,
  variant,
}: {
  heading: string
  items: InfluenceItem[]
  variant: 'person' | 'book' | 'podcast'
}) {
  const imageFrameClass =
    variant === 'person'
      ? 'size-12 rounded-full'
      : variant === 'book'
        ? 'h-14 w-11 rounded'
        : 'size-12 rounded'

  return (
    <div>
      <h3 className="text-base font-semibold text-foreground">{heading}</h3>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {items.map((item) => (
          <li key={item.name} className="flex items-start gap-4 py-4">
            <div
              className={clsx(
                'relative flex-none overflow-hidden border border-border bg-muted',
                imageFrameClass,
              )}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground">
                {item.name}
              </p>
              <p className="mt-0.5 text-xs font-medium text-primary">
                {item.subtitle}
              </p>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                {item.note}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Photos() {
  const gallery = [
    {
      src: 'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798312515/IMG_0088_e3redd.webp',
      alt: 'Rizky Ramadhan at a developer community meetup in Jakarta',
    },
    {
      src: 'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798312515/IMG_0453_m0uzdp.webp',
      alt: 'Collaborating with student developers during a campus tech session',
    },
    {
      src: 'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798312514/IMG_0073_hlfngh.webp',
      alt: 'Google Student Ambassador program workshop and community activity',
    },
  ]

  const featuredGallery = gallery.slice(0, 3)

  return (
    <div className="mt-16 sm:mt-20">
      <FadeInStagger
        faster
        className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8"
      >
        {featuredGallery.map((image) => (
          <FadeInItem
            key={image.src}
            className={clsx(
              'relative aspect-9/16 w-44 flex-none overflow-hidden bg-muted transition-transform duration-300 ease-out hover:scale-[1.03] sm:w-72',
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </FadeInItem>
        ))}
      </FadeInStagger>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    "I'm Rizky Ramadhan. I'm a Full-Stack & Cloud Architect based in Jakarta, bridging software engineering with Generative AI.",
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <FadeIn immediate delay={0.1} className="lg:pl-20">
          <div className="relative size-80 max-w-xs px-2.5 lg:max-w-none">
            <Image
              src="https://res.cloudinary.com/dhaonb1vn/image/upload/v1797389217/me_2_ysjief.jpg"
              alt="Me standing in front of the Singapore Flyer, wearing a black jacket and a black cap, with my hands in my pockets."
              fill
              className="aspect-square rotate-3 rounded-2xl bg-muted object-cover transition-transform duration-500 ease-out hover:rotate-1"
            />
          </div>
        </FadeIn>
        <FadeIn immediate className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            I&apos;m Rizky Ramadhan, a Jakarta-based engineer who makes complex
            ideas work in the real world.
          </h1>
          <div className="mt-6 space-y-7 leading-6 text-muted-foreground">
            <p>
              I&apos;m a full-stack engineer and cloud architect who cares about
              the whole experience: useful flows, clean interfaces, dependable
              systems, and code that stays easy to work with.
            </p>
            <p>
              AI belongs in a product when it makes a real task easier. I bring
              that same practical mindset to cloud automation, delivery, and QA:
              reduce busywork, protect reliability, and leave room to grow.
            </p>
            <p>
              Currently pursuing my Bachelor of Engineering in Computer Science
              at Universitas Pamulang, I also serve as an Information Technology
              Specialist at LPM and a Laboratory Assistant, alongside freelance
              engineering and design work for global clients on Contra, Upwork,
              Envato, and Freelancer.com.
            </p>
            <p>
              In 2026, I was selected among 81,000+ applicants nationwide as a
              Google Student Ambassador, and I continue to build tech
              communities as a Community Associate at Google Developers Group
              and Founder &amp; Project Manager at Matcha Labs. Always up for
              ambitious collaborations, tech talks, and building products that
              are smarter and future-proof.
            </p>
          </div>
        </FadeIn>
        <FadeIn delay={0.15} className="lg:pl-20">
          <ul className="space-y-4">
            <SocialLink href="https://x.com/ryzmdn" icon={XIcon}>
              Follow on X
            </SocialLink>
            <SocialLink
              href="https://instagram.com/ryzmdn"
              icon={InstagramIcon}
            >
              Follow on Instagram
            </SocialLink>
            <SocialLink href="https://github.com/ryzmdn" icon={GitHubIcon}>
              Follow on GitHub
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/ryzmdn"
              icon={LinkedInIcon}
            >
              Follow on LinkedIn
            </SocialLink>
            <SocialLink
              href="mailto:ryzmdn@gmail.com"
              icon={MailIcon}
              className="mt-8 border-t border-border pt-8"
            >
              ryzmdn@gmail.com
            </SocialLink>
          </ul>
        </FadeIn>
      </div>

      <Photos />

      <div className="mt-20 space-y-20 border-t border-border pt-16 sm:mt-24 sm:pt-20">
        <Section title="Experience">
          <ul className="space-y-10">
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  Universitas Pamulang
                </h3>
                <span className="text-sm text-muted-foreground">
                  Aug 2025 – Present
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-primary">
                IT Specialist (LPM) · Laboratory Assistant · Web Administrator
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Managing internal quality assurance systems and academic
                evaluation data for Lembaga Penjaminan Mutu (LPM), maintaining
                digital lab operations and mentoring practicum students, and
                handling end-to-end CMS web content and performance
                optimization.
              </p>
            </li>
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  ShopeePay
                </h3>
                <span className="text-sm text-muted-foreground">
                  Aug 2026 – Present
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-primary">
                SPARK Agent
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Advocating ShopeePay digital products through trend-aware social
                referral content to support new user growth and digital payment
                adoption.
              </p>
            </li>
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  Matcha Labs
                </h3>
                <span className="text-sm text-muted-foreground">
                  Jul 2026 – Present
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-primary">
                Founder &amp; Project Manager
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Leading experimental full-stack builds, crafting modern
                developer templates, and shipping web platforms with practical
                product impact.
              </p>
            </li>
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  Google Developers Group
                </h3>
                <span className="text-sm text-muted-foreground">
                  Apr 2026 – Present
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-primary">
                Community Associate · South Jakarta
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Organizing developer workshops, tech talks, and collaborative
                programs to foster an inclusive, up-to-date engineering
                community.
              </p>
            </li>
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  Freelance Engineering &amp; Design (Contra, Upwork, Envato,
                  Freelancer.com)
                </h3>
                <span className="text-sm text-muted-foreground">
                  Oct 2024 – Present
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-primary">
                Freelance Web Designer &amp; Developer
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Crafting responsive UI templates, wireframes, interactive
                prototypes, and high-converting web applications for
                international clients.
              </p>
            </li>
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  Novo Club by Paragon Corp
                </h3>
                <span className="text-sm text-muted-foreground">
                  Apr 2026 – Oct 2026
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-primary">
                Community Associate · Top 300 Sociopreneur
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Accelerated youth leadership and soft skills development through
                collaborative campus and community programs.
              </p>
            </li>
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  Google
                </h3>
                <span className="text-sm text-muted-foreground">
                  Apr 2026 – Aug 2026
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-primary">
                Google Student Ambassador
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Selected among 81,000+ applicants nationwide to lead campus-wide
                Google technology education and weekly Google AI content.
              </p>
            </li>
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  Coding Camp powered by DBS Foundation
                </h3>
                <span className="text-sm text-muted-foreground">
                  Feb 2026 – Jul 2026
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-primary">
                Full-Stack Web Developer Cohort
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Completed intensive end-to-end web development training covering
                UI implementation, back-end logic, and industry coding
                standards.
              </p>
            </li>
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  MS Digital Printing
                </h3>
                <span className="text-sm text-muted-foreground">
                  Oct 2021 – Dec 2021
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-primary">
                Information Technology Associate
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Aligned operational workflows with digital design preparation
                and print production quality standards.
              </p>
            </li>
          </ul>
        </Section>

        <Section title="Education">
          <ul className="space-y-8">
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  Universitas Pamulang
                </h3>
                <span className="text-sm text-muted-foreground">
                  Aug 2023 – Aug 2027
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Bachelor of Engineering (BE), Computer Science
              </p>
            </li>
            <li>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  SMK Islamiyah Ciputat
                </h3>
                <span className="text-sm text-muted-foreground">
                  Jul 2020 – May 2023
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Intermedia / Multimedia
              </p>
            </li>
          </ul>
        </Section>

        <Section title="Honors & Certifications">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-base font-semibold text-foreground">
                Honors &amp; Awards
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                <li>
                  Google Student Ambassador 2026 — Selected among 81,000+
                  applicants nationwide
                </li>
                <li>Top 300 Sociopreneur — Novo Club by Paragon Corp</li>
              </ul>
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">
                Certifications
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                <li>Career &amp; Productivity Acceleration with Gemini</li>
                <li>Spec-Driven Development with Kiro</li>
                <li>AI Fundamentals</li>
                <li>JavaScript &amp; Web Programming Fundamentals</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section title="Skills & Languages">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-base font-semibold text-foreground">
                Top Skills
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {[
                  'Software Development',
                  'Full-Stack & Cloud',
                  'Generative AI',
                  'Data Mining',
                  'Computer Networking',
                  'UI/UX & QA',
                ].map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">
                Languages
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>Indonesian — Native or Bilingual</li>
                <li>English — Elementary</li>
                <li>Japanese — Elementary</li>
                <li>Arabic — Elementary</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section title="Interests & Activities">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                number: '01',
                title: 'Community & Tech Talks',
                description:
                  'Organizing local developer meetups, mentoring peers in campus labs, and sharing practical AI and web engineering sessions.',
              },
              {
                number: '02',
                title: 'Experimental Prototyping',
                description:
                  'Testing new full-stack combinations, refining developer starter kits, and exploring applied AI workflows at Matcha Labs.',
              },
              {
                number: '03',
                title: 'Editorial UI & Systems',
                description:
                  'Studying clean typography, layout rhythm, and subtle micro-interactions that keep digital interfaces calm and readable.',
              },
              {
                number: '04',
                title: 'Reading & Coffee',
                description:
                  'Stepping away from the screen with books on software architecture, product thinking, and a quiet cup of coffee.',
              },
            ].map((item) => (
              <div key={item.number} className="border-t border-border pt-4">
                <p className="font-mono text-xs text-primary">{item.number}</p>
                <h3 className="mt-2 text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Influences">
          <div className="space-y-10">
            <p className="text-sm leading-6 text-muted-foreground">
              The people, books, and podcasts that shaped how I think about
              software systems, interface craft, and technology.
            </p>
            <InfluenceGroup
              heading="People"
              items={INFLUENTIAL_PEOPLE}
              variant="person"
            />
            <InfluenceGroup
              heading="Books"
              items={INFLUENTIAL_BOOKS}
              variant="book"
            />
            <InfluenceGroup
              heading="Podcasts"
              items={INFLUENTIAL_PODCASTS}
              variant="podcast"
            />
          </div>
        </Section>
      </div>
    </Container>
  )
}
