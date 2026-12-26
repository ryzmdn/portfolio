import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'
import { Container } from '@/components/Container'
import { cn } from '@/lib/utils'

export default function NotFound() {
  return (
    <Container className="flex h-full items-center pt-16 sm:pt-32">
      <div className="flex flex-col items-center">
        <p className="text-base font-semibold text-muted-foreground">404</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          Sorry, we couldn’t find the page you’re looking for.
        </p>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: 'secondary' }), 'mt-4')}
        >
          Go back home
        </Link>
      </div>
    </Container>
  )
}
