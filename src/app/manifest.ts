import { type MetadataRoute } from 'next'

import androidChrome192 from '@/images/favicon/android-chrome-192x192.png'
import androidChrome512 from '@/images/favicon/android-chrome-512x512.png'
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#111412',
    theme_color: '#5a9a70',
    icons: [
      {
        src: androidChrome192.src,
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: androidChrome512.src,
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
