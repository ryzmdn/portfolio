import { Feed } from 'feed'

import { getAllArticlesWithHtml } from '@/lib/articles'
import { SITE_NAME } from '@/lib/site'

export async function GET() {
  const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()

  if (!rawSiteUrl) {
    return new Response('Missing NEXT_PUBLIC_SITE_URL environment variable', {
      status: 503,
      headers: {
        'content-type': 'text/plain; charset=utf-8',
      },
    })
  }

  let siteUrl: string
  try {
    siteUrl = new URL(rawSiteUrl).toString().replace(/\/$/, '')
  } catch {
    return new Response('Invalid NEXT_PUBLIC_SITE_URL environment variable', {
      status: 503,
      headers: {
        'content-type': 'text/plain; charset=utf-8',
      },
    })
  }

  const author = {
    name: SITE_NAME,
    email: 'ryzmdn@gmail.com',
  }

  const feed = new Feed({
    title: author.name,
    description:
      'Full-Stack & Cloud Architect bridging software engineering with Generative AI.',
    author,
    id: siteUrl,
    link: siteUrl,
    image: `${siteUrl}/favicon.ico`,
    favicon: `${siteUrl}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}`,
    feedLinks: {
      rss2: `${siteUrl}/feed.xml`,
    },
  })

  const articles = await getAllArticlesWithHtml()

  for (const article of articles) {
    const publicUrl = `${siteUrl}/articles/${article.slug}`

    feed.addItem({
      title: article.title,
      id: publicUrl,
      link: publicUrl,
      description: article.description,
      content: article.contentHtml,
      author: [author],
      contributor: [author],
      date: new Date(article.date),
    })
  }

  return new Response(feed.rss2(), {
    status: 200,
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 's-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
