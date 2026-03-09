import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { generateArticleSchema, SITE_CONFIG } from '@/lib/seo'

// Define your articles here - add content when ready
const articles: Record<string, {
  title: string
  description: string
  content?: string
}> = {
  'co-je-openclaw': {
    title: 'Co je OpenClaw?',
    description: 'Průvodce open-source AI asistentem, který běží na vašem vlastním hardwaru.',
    content: undefined // Placeholder - add content later
  },
  'bezpecnost-ai-agentu': {
    title: 'Bezpečnost AI agentů',
    description: 'Jak správně zabezpečit AI asistenta ve firemním prostředí.',
    content: undefined
  },
  'proc-lokalni-ai': {
    title: 'Proč lokální AI?',
    description: 'Výhody spouštění AI asistenta na vlastním hardwaru oproti cloudovým řešením.',
    content: undefined
  },
  'integrace-s-nastroji': {
    title: 'Integrace s nástroji',
    description: 'Jak OpenClaw spolupracuje s Gmail, Slack, Notion a dalšími aplikacemi.',
    content: undefined
  },
  'ai-pro-ceo': {
    title: 'AI asistent pro CEO',
    description: 'Jak může AI asistent pomoci vedoucím pracovníkům být produktivnější.',
    content: undefined
  }
}

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = articles[slug]

  if (!article) {
    return {
      title: 'Článek nenalezen | NasadClaw',
    }
  }

  const canonicalUrl = `${SITE_CONFIG.url}/clanky/${slug}`

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      title: `${article.title} | NasadClaw`,
      description: article.description,
      url: canonicalUrl,
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = articles[slug]

  if (!article) {
    notFound()
  }

  const articleSchema = generateArticleSchema({
    title: article.title,
    description: article.description,
    slug,
  })

  return (
    <>
      <JsonLd data={articleSchema} />
      <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Zpět
          </Link>
        </div>
      </header>

      <article className="max-w-2xl mx-auto px-6 py-16">
        <header className="mb-12">
          <h1 className="text-3xl font-semibold text-foreground mb-4 tracking-tighter">
            {article.title}
          </h1>
          <p className="text-lg text-muted-foreground">
            {article.description}
          </p>
        </header>

        {article.content ? (
          <div className="prose prose-invert max-w-none">
            {/* Article content will go here */}
            <p className="text-muted-foreground">{article.content}</p>
          </div>
        ) : (
          <div className="text-center py-16 border border-dashed border-border rounded-xl">
            <p className="text-muted-foreground mb-4">
              Tento článek je ve vývoji.
            </p>
            <p className="text-sm text-muted-foreground">
              Brzy zde najdete kompletní obsah.
            </p>
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            href="/#sluzby"
            className="inline-block bg-foreground text-background px-6 py-3 rounded-full font-medium hover:opacity-80 transition-opacity"
          >
            Zobrazit naše služby
          </Link>
        </div>
      </article>

      <footer className="border-t border-border py-8">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <Link href="/" className="text-foreground font-semibold tracking-tight">
            NasadClaw
          </Link>
          <p className="text-sm text-muted-foreground mt-2">© 2026</p>
        </div>
      </footer>
      </div>
    </>
  )
}
