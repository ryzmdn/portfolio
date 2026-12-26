import { type Metadata } from 'next'

import { SimpleLayout } from '@/components/SimpleLayout'

export const metadata: Metadata = {
  title: 'You’re on the list',
  description: 'You’re in. Expect thoughtful notes, never inbox clutter.',
}

export default function ThankYou() {
  return (
    <SimpleLayout
      title="You’re on the list."
      intro="When a fresh article or project drops, you’ll get the note. Useful updates only, and you can leave anytime."
    />
  )
}
