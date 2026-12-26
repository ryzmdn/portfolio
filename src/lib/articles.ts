import { readFile } from 'node:fs/promises'
import path from 'node:path'
import glob from 'fast-glob'

interface Article {
  title: string
  description: string
  author: string
  date: string
}

export interface ArticleWithSlug extends Article {
  slug: string
}

export interface ArticleWithHtml extends ArticleWithSlug {
  contentHtml: string
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatInlineMarkdown(text: string): string {
  let formatted = escapeHtml(text)
  formatted = formatted.replace(
    /`([^`]+)`/g,
    (_match, code: string) => `<code>${code}</code>`,
  )
  formatted = formatted.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_match, label: string, url: string) => `<a href="${url}">${label}</a>`,
  )
  formatted = formatted.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  formatted = formatted.replace(/\*([^*]+)\*/g, '<em>$1</em>')
  return formatted
}

function extractMdxBody(source: string): string {
  const lines = source.split(/\r?\n/)
  const defaultExportIndex = lines.findIndex((line) =>
    line.trim().startsWith('export default '),
  )

  if (defaultExportIndex === -1) {
    return source
  }

  return lines
    .slice(defaultExportIndex + 1)
    .join('\n')
    .trim()
}

function markdownToHtml(markdown: string): string {
  const lines = markdown.split(/\r?\n/)
  const htmlParts: string[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]
    const trimmed = line.trim()

    if (!trimmed) {
      index += 1
      continue
    }

    if (trimmed.startsWith('```')) {
      const codeLines: string[] = []
      index += 1
      while (index < lines.length && !lines[index].trim().startsWith('```')) {
        codeLines.push(lines[index])
        index += 1
      }
      index += 1
      htmlParts.push(
        `<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`,
      )
      continue
    }

    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed)
    if (headingMatch) {
      const level = headingMatch[1].length
      htmlParts.push(
        `<h${level}>${formatInlineMarkdown(headingMatch[2])}</h${level}>`,
      )
      index += 1
      continue
    }

    if (trimmed.startsWith('- ')) {
      const items: string[] = []
      while (index < lines.length && lines[index].trim().startsWith('- ')) {
        items.push(
          `<li>${formatInlineMarkdown(lines[index].trim().slice(2))}</li>`,
        )
        index += 1
      }
      htmlParts.push(`<ul>${items.join('')}</ul>`)
      continue
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = []
      while (index < lines.length && /^\d+\.\s+/.test(lines[index].trim())) {
        items.push(
          `<li>${formatInlineMarkdown(lines[index].trim().replace(/^\d+\.\s+/, ''))}</li>`,
        )
        index += 1
      }
      htmlParts.push(`<ol>${items.join('')}</ol>`)
      continue
    }

    if (trimmed.startsWith('> ')) {
      const quoteLines: string[] = []
      while (index < lines.length && lines[index].trim().startsWith('> ')) {
        quoteLines.push(lines[index].trim().slice(2))
        index += 1
      }
      htmlParts.push(
        `<blockquote><p>${formatInlineMarkdown(quoteLines.join(' '))}</p></blockquote>`,
      )
      continue
    }

    const paragraphLines: string[] = []
    while (
      index < lines.length &&
      lines[index].trim() &&
      !lines[index].trim().startsWith('#') &&
      !lines[index].trim().startsWith('```') &&
      !lines[index].trim().startsWith('- ') &&
      !/^\d+\.\s+/.test(lines[index].trim()) &&
      !lines[index].trim().startsWith('> ')
    ) {
      paragraphLines.push(lines[index].trim())
      index += 1
    }
    htmlParts.push(`<p>${formatInlineMarkdown(paragraphLines.join(' '))}</p>`)
  }

  return htmlParts.join('\n')
}

async function importArticle(
  articleFilename: string,
): Promise<ArticleWithSlug> {
  const { article } = (await import(`../app/articles/${articleFilename}`)) as {
    default: React.ComponentType
    article: Article
  }

  return {
    slug: articleFilename.replace(/(\/page)?\.mdx$/, ''),
    ...article,
  }
}

export async function getAllArticles() {
  const articleFilenames = await glob('*/page.mdx', {
    cwd: './src/app/articles',
  })

  const articles = await Promise.all(articleFilenames.map(importArticle))

  return articles.sort((a, z) => +new Date(z.date) - +new Date(a.date))
}

export async function getAllArticlesWithHtml(): Promise<ArticleWithHtml[]> {
  const articles = await getAllArticles()

  return Promise.all(
    articles.map(async (article) => {
      const filePath = path.join(
        process.cwd(),
        'src',
        'app',
        'articles',
        article.slug,
        'page.mdx',
      )
      const source = await readFile(filePath, 'utf8')
      const body = extractMdxBody(source)

      return {
        ...article,
        contentHtml: markdownToHtml(body),
      }
    }),
  )
}
