import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Články o AI asistentech',
  description: 'Články o AI asistentech, bezpečnosti a produktivitě. Praktické rady pro nasazení OpenClaw ve firmě.',
  alternates: {
    canonical: 'https://nasadclaw.cz/clanky',
  },
  openGraph: {
    title: 'Články o AI asistentech | NasadClaw',
    description: 'Články o AI asistentech, bezpečnosti a produktivitě. Praktické rady pro nasazení OpenClaw ve firmě.',
    url: 'https://nasadclaw.cz/clanky',
  },
}

const articles = [
  {
    slug: 'co-je-openclaw',
    title: 'Co je OpenClaw?',
    description: 'Průvodce open-source AI asistentem, který běží na vašem vlastním hardwaru.',
  },
  {
    slug: 'bezpecnost-ai-agentu',
    title: 'Bezpečnost AI agentů',
    description: 'Jak správně zabezpečit AI asistenta ve firemním prostředí.',
  },
  {
    slug: 'proc-lokalni-ai',
    title: 'Proč lokální AI?',
    description: 'Výhody spouštění AI asistenta na vlastním hardwaru oproti cloudovým řešením.',
  },
  {
    slug: 'integrace-s-nastroji',
    title: 'Integrace s nástroji',
    description: 'Jak OpenClaw spolupracuje s Gmail, Slack, Notion a dalšími aplikacemi.',
  },
  {
    slug: 'ai-pro-ceo',
    title: 'AI asistent pro CEO',
    description: 'Jak může AI asistent pomoci vedoucím pracovníkům být produktivnější.',
  },
]

export default function ArticlesPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Zpět na hlavní stránku
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-16">
        <header className="mb-12">
          <h1 className="text-3xl font-semibold text-foreground mb-4 tracking-tighter">
            Články
          </h1>
          <p className="text-lg text-muted-foreground">
            Vše o AI asistentech, bezpečnosti a produktivitě.
          </p>
        </header>

        <div className="space-y-3">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/clanky/${article.slug}`}
              className="flex items-center justify-between p-4 border border-border rounded-xl hover:bg-white/5 transition-colors"
            >
              <div>
                <h2 className="text-base font-medium text-foreground mb-1">
                  {article.title}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {article.description}
                </p>
              </div>
              <ArrowRight size={16} className="text-muted-foreground flex-shrink-0 ml-4" />
            </Link>
          ))}
        </div>
      </main>

      <footer className="border-t border-border py-8">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <Link href="/" className="text-foreground font-semibold tracking-tight">
            NasadClaw
          </Link>
          <p className="text-sm text-muted-foreground mt-2">© 2026</p>
        </div>
      </footer>
    </div>
  )
}
