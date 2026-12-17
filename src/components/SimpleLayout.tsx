import { Container } from '@/components/Container'
import { FadeIn } from '@/components/Motion'

export function SimpleLayout({
  title,
  intro,
  children,
}: {
  title: string
  intro: string
  children?: React.ReactNode
}) {
  return (
    <Container className="mt-16 sm:mt-32">
      <FadeIn immediate>
        <header className="max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 text-base text-muted-foreground">
            {intro}
          </p>
        </header>
      </FadeIn>
      {children && (
        <FadeIn immediate delay={0.1} className="mt-16 sm:mt-20">
          {children}
        </FadeIn>
      )}
    </Container>
  )
}
