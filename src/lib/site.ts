export const SITE_NAME = 'Rizky Ramadhan'
export const SITE_ROLE = 'Full-Stack & Cloud Architect'
export const SITE_DESCRIPTION =
  "I'm Rizky Ramadhan, a Full-Stack & Cloud Architect based in the Jakarta Metropolitan Area, bridging software engineering with Generative AI to build scalable, user-centered digital solutions."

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
