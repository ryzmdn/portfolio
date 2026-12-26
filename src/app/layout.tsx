import { Layout } from '@/components/Layout'
import { MotionProvider } from '@/components/Motion'
import { cn } from '@/lib/utils'
import { Inter, Space_Grotesk } from 'next/font/google'
import { type Metadata } from 'next'
import { ThemeProvider } from './providers'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: {
    template: '%s - Rizky Ramadhan',
    default: 'Rizky Ramadhan - Full-Stack & Cloud Architect, AI Alchemist',
  },
  description:
    "I'm Rizky Ramadhan, a Full-Stack & Cloud Architect based in the Jakarta Metropolitan Area, bridging software engineering with Generative AI to build scalable, user-centered digital solutions.",
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={cn(
        'h-full font-sans antialiased',
        inter.variable,
        spaceGrotesk.variable,
      )}
      suppressHydrationWarning
    >
      <body className="flex h-full bg-muted/40 text-foreground dark:bg-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            <div className="flex w-full">
              <Layout>{children}</Layout>
            </div>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
