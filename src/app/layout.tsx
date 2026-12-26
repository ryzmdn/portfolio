import { Layout } from '@/components/Layout'
import { MotionProvider } from '@/components/Motion'
import appleTouchIcon from '@/images/favicon/apple-touch-icon.png'
import favicon16 from '@/images/favicon/favicon-16x16.png'
import favicon32 from '@/images/favicon/favicon-32x32.png'
import {
  getMetadataBase,
  getSiteUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_ROLE,
  SOCIAL_PROFILES,
} from '@/lib/site'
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

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    template: `%s - ${SITE_NAME}`,
    default: `${SITE_NAME} - ${SITE_ROLE}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': `${siteUrl}/feed.xml`,
    },
  },
  icons: {
    icon: [
      { url: favicon16.src, sizes: '16x16', type: 'image/png' },
      { url: favicon32.src, sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: appleTouchIcon.src, sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: SITE_NAME,
    title: `${SITE_NAME} - ${SITE_ROLE}`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@ryzmdn',
    title: `${SITE_NAME} - ${SITE_ROLE}`,
    description: SITE_DESCRIPTION,
  },
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  jobTitle: SITE_ROLE,
  description: SITE_DESCRIPTION,
  url: siteUrl,
  email: 'mailto:ryzmdn@gmail.com',
  sameAs: [...SOCIAL_PROFILES],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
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
