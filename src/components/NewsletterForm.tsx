'use client'

import { useActionState } from 'react'
import { MailIcon } from 'lucide-react'

import { subscribe, type SubscribeState } from '@/app/actions/subscribe'
import { Button } from '@/components/ui/button'

const initialState: SubscribeState = {
  status: 'idle',
  message: '',
}

export function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(subscribe, initialState)
  const hasError = state.status === 'error' && state.message.length > 0

  return (
    <form
      action={formAction}
      noValidate
      className="rounded-2xl border border-border bg-card/40 p-6"
    >
      <h2 className="flex text-sm font-semibold text-foreground">
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">The good stuff, in your inbox</span>
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Fresh thinking on software, cloud, and AI. No noise, just useful ideas.
      </p>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />
      <div className="mt-6 flex">
        <input
          type="email"
          name="email"
          placeholder="Your email address"
          aria-label="Your email address"
          aria-invalid={hasError}
          aria-describedby={hasError ? 'newsletter-error' : undefined}
          required
          disabled={isPending}
          className="min-w-0 flex-auto appearance-none rounded-md border border-input bg-card px-3 py-[calc(--spacing(2)-1px)] shadow-xs placeholder:text-muted-foreground focus:border-ring focus:ring-4 focus:ring-ring/20 focus:outline-hidden disabled:opacity-60 sm:text-sm"
        />
        <Button type="submit" disabled={isPending} className="ml-3 flex-none">
          {isPending ? 'Joining...' : 'Join'}
        </Button>
      </div>
      {hasError && (
        <p
          id="newsletter-error"
          role="alert"
          className="mt-3 text-xs font-medium text-destructive"
        >
          {state.message}
        </p>
      )}
    </form>
  )
}
