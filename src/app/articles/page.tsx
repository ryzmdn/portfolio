import { type Metadata } from 'next'

import { Card } from '@/components/Card'
import { FadeInItem, FadeInStagger } from '@/components/Motion'
import { SimpleLayout } from '@/components/SimpleLayout'
import { type ArticleWithSlug, getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'

function Article({ article }: { article: ArticleWithSlug }) {
  return (
    <article className="md:grid md:grid-cols-4 md:items-baseline">
      <Card className="md:col-span-3">
        <Card.Title href={`/articles/${article.slug}`}>
          {article.title}
        </Card.Title>
        <Card.Eyebrow
          as="time"
          dateTime={article.date}
          className="md:hidden"
          decorate
        >
          {formatDate(article.date)}
        </Card.Eyebrow>
        <Card.Description>{article.description}</Card.Description>
        <Card.Cta>Read article</Card.Cta>
      </Card>
      <Card.Eyebrow
        as="time"
        dateTime={article.date}
        className="mt-1 hidden md:block"
      >
        {formatDate(article.date)}
      </Card.Eyebrow>
    </article>
  )
}

export const metadata: Metadata = {
  title: 'Articles',
  description:
    'All of my long-form thoughts on full-stack architecture, cloud automation, UI/UX, and Generative AI, collected in chronological order.',
}

export default async function ArticlesIndex() {
  const articles = await getAllArticles()

  return (
    <SimpleLayout
      title="Writing on software architecture, cloud automation, and Generative AI."
      intro="All of my long-form thoughts on full-stack engineering, UI/UX design, DevOps, and building intelligent systems, collected in chronological order."
    >
      <div className="md:border-l md:border-border md:pl-6">
        <FadeInStagger immediate className="flex max-w-3xl flex-col space-y-16">
          {articles.map((article) => (
            <FadeInItem key={article.slug}>
              <Article article={article} />
            </FadeInItem>
          ))}
        </FadeInStagger>
      </div>
    </SimpleLayout>
  )
}
