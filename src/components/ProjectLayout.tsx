import Image from 'next/image'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn } from '@/components/Motion'
import { Prose } from '@/components/Prose'
import { type ProjectMeta } from '@/lib/projects'

function ArrowLeftIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.25 11.25 3.75 8m0 0 3.5-3.25M3.75 8h8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArrowUpRightIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5.25 10.75 10.75 5.25m0 0H6.25m5.5 0v4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ProjectLayout({
  project,
  children,
}: {
  project: Omit<ProjectMeta, 'slug'> & { slug?: string }
  children: React.ReactNode
}) {
  return (
    <Container className="mt-16 lg:mt-28">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeftIcon className="size-4 stroke-current transition-transform group-hover:-translate-x-0.5" />
          All projects
        </Link>

        <article className="mt-8">
          <FadeIn immediate>
            <header>
              <p className="font-mono text-xs tracking-wider text-primary uppercase">
                /{project.number} · {project.category}
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-5 text-base leading-7 text-muted-foreground">
                {project.summary}
              </p>

              <dl className="mt-8 grid gap-6 border-y border-border py-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Role
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-foreground">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Focus &amp; Stack
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {project.externalLinks && project.externalLinks.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.externalLinks.map((item) => (
                    <Link
                      key={`${item.href}-${item.label}`}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
                    >
                      {item.label}
                      <ArrowUpRightIcon className="size-4" />
                    </Link>
                  ))}
                </div>
              )}
            </header>
          </FadeIn>

          {project.heroImage && (
            <FadeIn immediate delay={0.08} className="mt-10">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-muted">
                <Image
                  src={project.heroImage.src}
                  alt={project.heroImage.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 48rem, 100vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          )}

          {project.metrics && project.metrics.length > 0 && (
            <FadeIn immediate delay={0.12} className="mt-10">
              <section
                aria-label="Project impact metrics"
                className="rounded-2xl border border-border bg-muted/40 p-6"
              >
                <p className="text-xs font-medium tracking-wider text-primary uppercase">
                  Impact &amp; Outcomes
                </p>
                <dl className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-xs text-muted-foreground">
                        {metric.label}
                      </dt>
                      <dd className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </FadeIn>
          )}

          <FadeIn immediate delay={0.15}>
            <Prose className="mt-12" data-mdx-content>
              {children}
            </Prose>
          </FadeIn>

          {project.gallery && project.gallery.length > 0 && (
            <FadeIn className="mt-14 border-t border-border pt-10">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Interface &amp; System Gallery
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {project.gallery.map((item, index) => (
                  <div
                    key={index}
                    className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-muted"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 24rem, 100vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </FadeIn>
          )}
        </article>
      </div>
    </Container>
  )
}
