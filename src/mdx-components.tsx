import { type ComponentPropsWithoutRef } from 'react'
import Image, { type ImageProps } from 'next/image'
import Link from 'next/link'
import { type MDXComponents } from 'mdx/types'

import { cn } from '@/lib/utils'

function MarkdownLink({
  href = '',
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<'a'>) {
  const linkClassName = cn(
    'font-medium text-primary underline decoration-primary/35 underline-offset-4 transition hover:decoration-primary',
    className,
  )

  if (href.startsWith('/') || href.startsWith('#')) {
    return (
      <Link href={href} className={linkClassName} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClassName}
      {...props}
    >
      {children}
    </a>
  )
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    h1: ({ className, ...props }: ComponentPropsWithoutRef<'h1'>) => (
      <h1
        className={cn(
          'mt-12 mb-5 scroll-mt-24 text-3xl font-semibold tracking-tight text-foreground first:mt-0 sm:text-4xl',
          className,
        )}
        {...props}
      />
    ),
    h2: ({ className, ...props }: ComponentPropsWithoutRef<'h2'>) => (
      <h2
        className={cn(
          'mt-12 mb-4 scroll-mt-24 text-2xl font-semibold tracking-tight text-foreground first:mt-0',
          className,
        )}
        {...props}
      />
    ),
    h3: ({ className, ...props }: ComponentPropsWithoutRef<'h3'>) => (
      <h3
        className={cn(
          'mt-8 mb-3 scroll-mt-24 text-lg font-semibold tracking-tight text-foreground',
          className,
        )}
        {...props}
      />
    ),
    h4: ({ className, ...props }: ComponentPropsWithoutRef<'h4'>) => (
      <h4
        className={cn(
          'mt-6 mb-2 text-base font-semibold text-foreground',
          className,
        )}
        {...props}
      />
    ),
    p: ({ className, ...props }: ComponentPropsWithoutRef<'p'>) => (
      <p
        className={cn(
          'my-5 text-base leading-7 text-muted-foreground first:mt-0 last:mb-0',
          className,
        )}
        {...props}
      />
    ),
    a: MarkdownLink,
    strong: ({ className, ...props }: ComponentPropsWithoutRef<'strong'>) => (
      <strong
        className={cn('font-semibold text-foreground', className)}
        {...props}
      />
    ),
    em: ({ className, ...props }: ComponentPropsWithoutRef<'em'>) => (
      <em className={cn('text-foreground/90 italic', className)} {...props} />
    ),
    ul: ({ className, ...props }: ComponentPropsWithoutRef<'ul'>) => (
      <ul
        className={cn(
          'my-6 ml-5 list-disc space-y-2.5 text-base leading-7 text-muted-foreground marker:text-primary',
          className,
        )}
        {...props}
      />
    ),
    ol: ({ className, ...props }: ComponentPropsWithoutRef<'ol'>) => (
      <ol
        className={cn(
          'my-6 ml-5 list-decimal space-y-2.5 text-base leading-7 text-muted-foreground marker:font-mono marker:text-sm marker:text-primary',
          className,
        )}
        {...props}
      />
    ),
    li: ({ className, ...props }: ComponentPropsWithoutRef<'li'>) => (
      <li className={cn('pl-1.5 [&>p]:my-2', className)} {...props} />
    ),
    blockquote: ({
      className,
      ...props
    }: ComponentPropsWithoutRef<'blockquote'>) => (
      <blockquote
        className={cn(
          'my-7 border-l-2 border-primary/50 pl-5 text-base leading-7 text-muted-foreground italic',
          className,
        )}
        {...props}
      />
    ),
    hr: ({ className, ...props }: ComponentPropsWithoutRef<'hr'>) => (
      <hr className={cn('my-10 border-border', className)} {...props} />
    ),
    pre: ({ className, ...props }: ComponentPropsWithoutRef<'pre'>) => (
      <pre
        className={cn(
          'my-7 overflow-x-auto rounded-2xl border border-border bg-foreground p-5 text-sm leading-6 text-background dark:bg-card dark:text-foreground',
          className,
        )}
        {...props}
      />
    ),
    code: ({ className, ...props }: ComponentPropsWithoutRef<'code'>) => (
      <code
        className={cn(
          'rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.875em] font-medium text-foreground in-[pre]:border-0 in-[pre]:bg-transparent in-[pre]:p-0 in-[pre]:text-[0.875rem] in-[pre]:font-normal in-[pre]:text-inherit',
          className,
        )}
        {...props}
      />
    ),
    table: ({ className, ...props }: ComponentPropsWithoutRef<'table'>) => (
      <div className="my-7 overflow-x-auto rounded-xl border border-border">
        <table
          className={cn('w-full border-collapse text-left text-sm', className)}
          {...props}
        />
      </div>
    ),
    thead: ({ className, ...props }: ComponentPropsWithoutRef<'thead'>) => (
      <thead
        className={cn('border-b border-border bg-muted/50', className)}
        {...props}
      />
    ),
    tbody: ({ className, ...props }: ComponentPropsWithoutRef<'tbody'>) => (
      <tbody className={cn('divide-y divide-border', className)} {...props} />
    ),
    tr: ({ className, ...props }: ComponentPropsWithoutRef<'tr'>) => (
      <tr className={cn('transition-colors', className)} {...props} />
    ),
    th: ({ className, ...props }: ComponentPropsWithoutRef<'th'>) => (
      <th
        className={cn('px-4 py-3 font-semibold text-foreground', className)}
        {...props}
      />
    ),
    td: ({ className, ...props }: ComponentPropsWithoutRef<'td'>) => (
      <td
        className={cn('px-4 py-3 text-muted-foreground', className)}
        {...props}
      />
    ),
    img: ({
      src,
      alt = '',
      className,
    }: ComponentPropsWithoutRef<'img'>) => {
      if (typeof src !== 'string') {
        return null
      }

      return (
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={675}
          unoptimized
          className={cn(
            'my-8 h-auto w-full rounded-2xl border border-border',
            className,
          )}
        />
      )
    },
    Image: ({ alt = '', className, ...props }: ImageProps) => (
      <Image
        alt={alt}
        className={cn('my-8 rounded-2xl border border-border', className)}
        {...props}
      />
    ),
  }
}
