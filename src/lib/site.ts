export const SITE_NAME = 'Rizky Ramadhan'
export const SITE_ROLE = 'Full-Stack Engineer & Cloud Architect'
export const SITE_DESCRIPTION =
  "I’m Rizky Ramadhan, a Jakarta-based full-stack engineer and cloud architect building thoughtful digital products with reliable engineering, clean UX, and practical AI."

export const SOCIAL_PROFILES = [
  'https://github.com/ryzmdn',
  'https://www.linkedin.com/in/ryzmdn',
  'https://x.com/ryzmdn',
  'https://instagram.com/ryzmdn',
] as const

export function getSiteUrl(): string {
  const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

  if (!rawUrl) {
    return 'https://ryzmdn.net'
  }

  try {
    return new URL(rawUrl).toString().replace(/\/$/, '')
  } catch {
    return 'https://ryzmdn.net'
  }
}

export function getMetadataBase(): URL {
  return new URL(getSiteUrl())
}
