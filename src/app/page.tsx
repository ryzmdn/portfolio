import Image, { type ImageProps } from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import { FadeIn, FadeInItem, FadeInStagger } from '@/components/Motion'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import logoAirbnb from '@/images/logos/airbnb.svg'
import logoFacebook from '@/images/logos/facebook.svg'
import logoPlanetaria from '@/images/logos/planetaria.svg'
import logoStarbucks from '@/images/logos/starbucks.svg'
import image1 from '@/images/photos/image-1.jpg'
import image2 from '@/images/photos/image-2.jpg'
import image3 from '@/images/photos/image-3.jpg'
import image4 from '@/images/photos/image-4.jpg'
import image5 from '@/images/photos/image-5.jpg'
import { type ArticleWithSlug, getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-muted stroke-muted-foreground"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-muted-foreground"
      />
    </svg>
  )
}

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-muted stroke-muted-foreground"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-muted-foreground"
      />
    </svg>
  )
}

function ArrowRightIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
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

function Article({ article }: { article: ArticleWithSlug }) {
  return (
    <Card as="article">
      <Card.Title href={`/articles/${article.slug}`}>
        {article.title}
      </Card.Title>
      <Card.Eyebrow as="time" dateTime={article.date} decorate>
        {formatDate(article.date)}
      </Card.Eyebrow>
      <Card.Description>{article.description}</Card.Description>
      <Card.Cta>Read article</Card.Cta>
    </Card>
  )
}

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-5 w-5 fill-muted-foreground transition group-hover:fill-foreground" />
    </Link>
  )
}

function Newsletter() {
  return (
    <form
      action="/thank-you"
      className="rounded-2xl border border-border bg-card/40 p-6"
    >
      <h2 className="flex text-sm font-semibold text-foreground">
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Stay up to date</span>
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Get notified when I publish new essays on architecture, cloud, and AI.
      </p>
      <div className="mt-6 flex">
        <input
          type="email"
          placeholder="Email address"
          aria-label="Email address"
          required
          className="min-w-0 flex-auto appearance-none rounded-md border border-input bg-card px-3 py-[calc(--spacing(2)-1px)] shadow-xs placeholder:text-muted-foreground focus:border-ring focus:ring-4 focus:ring-ring/20 focus:outline-hidden sm:text-sm"
        />
        <Button type="submit" className="ml-3 flex-none">
          Join
        </Button>
      </div>
    </form>
  )
}

interface Role {
  company: string
  title: string
  logo: ImageProps['src']
  start: string | { label: string; dateTime: string }
  end: string | { label: string; dateTime: string }
}

function Role({ role }: { role: Role }) {
  const startLabel =
    typeof role.start === 'string' ? role.start : role.start.label
  const startDate =
    typeof role.start === 'string' ? role.start : role.start.dateTime

  const endLabel = typeof role.end === 'string' ? role.end : role.end.label
  const endDate = typeof role.end === 'string' ? role.end : role.end.dateTime

  return (
    <li className="flex gap-4">
      <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-card shadow-sm shadow-foreground/5 ring-1 ring-border">
        <Image src={role.logo} alt="" className="h-7 w-7" unoptimized />
      </div>
      <dl className="flex flex-auto flex-wrap gap-x-2">
        <dt className="sr-only">Company</dt>
        <dd className="w-full flex-none text-sm font-medium text-foreground">
          {role.company}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-xs text-muted-foreground">{role.title}</dd>
        <dt className="sr-only">Date</dt>
        <dd
          className="ml-auto text-xs text-muted-foreground"
          aria-label={`${startLabel} until ${endLabel}`}
        >
          <time dateTime={startDate}>{startLabel}</time>{' '}
          <span aria-hidden="true">—</span>{' '}
          <time dateTime={endDate}>{endLabel}</time>
        </dd>
      </dl>
    </li>
  )
}

function Resume() {
  const resume: Array<Role> = [
    {
      company: 'Universitas Pamulang',
      title: 'IT Specialist & Lab Assistant',
      logo: logoPlanetaria,
      start: 'Aug 2025',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'Google Developers Group',
      title: 'Community Associate',
      logo: logoAirbnb,
      start: 'Apr 2026',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'Matcha Labs',
      title: 'Founder & Project Manager',
      logo: logoFacebook,
      start: 'Jul 2026',
      end: {
        label: 'Present',
        dateTime: new Date().getFullYear().toString(),
      },
    },
    {
      company: 'Google',
      title: 'Google Student Ambassador',
      logo: logoStarbucks,
      start: 'Apr 2026',
      end: 'Aug 2026',
    },
  ]

  return (
    <div className="rounded-2xl border border-border bg-card/40 p-6">
      <h2 className="flex text-sm font-semibold text-foreground">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Experience</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {resume.map((role, roleIndex) => (
          <Role key={roleIndex} role={role} />
        ))}
      </ol>
      <Link
        href="/about"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition hover:bg-muted"
      >
        View full background
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  )
}

function Photos() {
  const rotations = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2']

  return (
    <div className="mt-16 sm:mt-20">
      <FadeInStagger
        immediate
        faster
        className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8"
      >
        {[image1, image2, image3, image4, image5].map((image, imageIndex) => (
          <FadeInItem
            key={image.src}
            className={clsx(
              'relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-muted transition-transform duration-300 ease-out hover:scale-[1.03] sm:w-72 sm:rounded-2xl',
              rotations[imageIndex % rotations.length],
            )}
          >
            <Image
              src={image}
              alt=""
              sizes="(min-width: 640px) 18rem, 11rem"
              className="absolute inset-0 size-full object-cover"
            />
          </FadeInItem>
        ))}
      </FadeInStagger>
    </div>
  )
}

const featuredProjects = [
  {
    number: '01',
    name: 'Matcha Labs',
    category: 'Product Engineering',
    description:
      'Independent engineering studio turning early-stage ideas into production-ready web platforms and reusable developer templates.',
    tags: ['Full-Stack', 'Cloud', 'AI'],
    href: '/projects',
  },
  {
    number: '02',
    name: 'RemeFlow Digital Agency',
    category: 'E-Commerce Automation',
    description:
      'Integrated digital asset storefront connecting checkout webhooks, automated license provisioning, and secure file delivery.',
    tags: ['Next.js', 'Payments', 'Automation'],
    href: '/projects',
  },
  {
    number: '03',
    name: 'UNPAM LPM Quality System',
    category: 'Institutional Systems',
    description:
      'Internal quality assurance and academic evaluation platform supporting university accreditation workflows and data governance.',
    tags: ['Systems', 'Data', 'QA'],
    href: '/projects',
  },
]

const focusAreas = [
  {
    number: '01',
    title: 'Full-Stack Architecture',
    description: 'Type-safe web & mobile applications built with clean, maintainable foundations.',
  },
  {
    number: '02',
    title: 'Cloud & CI/CD',
    description: 'Automated delivery pipelines and cost-aware infrastructure designed to scale.',
  },
  {
    number: '03',
    title: 'Generative AI',
    description: 'Practical AI & Personal Intelligence woven directly into everyday user flows.',
  },
  {
    number: '04',
    title: 'UI/UX & Quality',
    description: 'Pixel-perfect, responsive interfaces backed by rigorous quality assurance.',
  },
]

const highlights = [
  { value: '81,000+', label: 'Google Student Ambassador applicant cohort' },
  { value: 'Top 300', label: 'Sociopreneur at Novo Club by Paragon Corp' },
  { value: 'B.E. CS', label: 'Computer Science at Universitas Pamulang' },
  { value: 'Jakarta', label: 'Available for global remote collaborations' },
]

export default async function Home() {
  const articles = (await getAllArticles()).slice(0, 3)

  return (
    <>
      <Container className="mt-12 sm:mt-16">
        <FadeIn immediate className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Full-Stack &amp; Cloud Architect · AI Alchemist
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Architecting scalable software, cloud systems, and AI-native
            products.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">
            I’m Rizky Ramadhan, based in the Jakarta Metropolitan Area. I bridge
            full-stack engineering with Generative AI, clean UI/UX, and cloud
            automation to build intelligent, user-centered digital solutions.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              Explore projects
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
            >
              About me
            </Link>
            <div className="flex items-center gap-5 sm:ml-2">
              <SocialLink
                href="https://github.com/ryzmdn"
                aria-label="Follow on GitHub"
                icon={GitHubIcon}
              />
              <SocialLink
                href="https://www.linkedin.com/in/ryzmdn"
                aria-label="Follow on LinkedIn"
                icon={LinkedInIcon}
              />
              <SocialLink
                href="https://x.com/ryzmdn"
                aria-label="Follow on X"
                icon={XIcon}
              />
              <SocialLink
                href="https://instagram.com/ryzmdn"
                aria-label="Follow on Instagram"
                icon={InstagramIcon}
              />
            </div>
          </div>
        </FadeIn>
      </Container>

      <Photos />

      <Container className="mt-20 sm:mt-24">
        <FadeInStagger className="grid grid-cols-2 gap-6 border-y border-border py-8 sm:grid-cols-4">
          {highlights.map((item) => (
            <FadeInItem key={item.label}>
              <p className="text-2xl font-semibold tracking-tight text-foreground">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {item.label}
              </p>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </Container>

      <Container className="mt-20 sm:mt-24">
        <FadeIn className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-primary">Selected Work</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Products &amp; systems built for real-world scale.
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:opacity-80"
          >
            All projects
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </FadeIn>

        <FadeInStagger className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <FadeInItem key={project.name} className="flex">
              <Link
                href={project.href}
                className="group flex w-full flex-col justify-between rounded-2xl border border-border bg-card/40 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:bg-muted/40"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{project.category}</span>
                    <span className="font-mono">{project.number}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground transition group-hover:text-primary">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {project.description}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </Container>

      <Container className="mt-20 sm:mt-24">
        <div className="border-t border-border pt-16 sm:pt-20">
          <FadeIn className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-primary">Capabilities</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                End-to-end engineering from interface to cloud.
              </h2>
            </div>
            <Link
              href="/expertise"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:opacity-80"
            >
              Explore expertise
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </FadeIn>

          <FadeInStagger className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((area) => (
              <FadeInItem
                key={area.number}
                className="border-t border-border pt-5"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {area.number}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-foreground">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {area.description}
                </p>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </Container>

      <Container className="mt-20 sm:mt-24">
        <div className="border-t border-border pt-16 sm:pt-20">
          <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
            <div className="flex flex-col gap-12">
              <FadeIn className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-primary">Writing</p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                    Latest articles
                  </h2>
                </div>
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:opacity-80"
                >
                  All articles
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </FadeIn>
              <FadeInStagger className="flex flex-col gap-14">
                {articles.map((article) => (
                  <FadeInItem key={article.slug}>
                    <Article article={article} />
                  </FadeInItem>
                ))}
              </FadeInStagger>
            </div>

            <FadeIn delay={0.1} className="space-y-8 lg:pl-16 xl:pl-24">
              <Resume />
              <Newsletter />
              <div className="rounded-2xl border border-border bg-card/40 p-6">
                <p className="text-xs font-medium text-primary">
                  Open for collaboration
                </p>
                <h2 className="mt-2 text-base font-semibold text-foreground">
                  Have an ambitious project or tech talk in mind?
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Let’s connect to build scalable web applications, cloud
                  workflows, or AI-powered products.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="mailto:ryzmdn@gmail.com"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground transition hover:bg-primary/90"
                  >
                    Get in touch
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/community"
                    className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-xs font-medium text-foreground transition hover:bg-muted"
                  >
                    Community work
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>
    </>
  )
}
