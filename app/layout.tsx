import type { Metadata } from 'next'
import { PostHogProvider } from '@/components/PostHogProvider'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://nasadclaw.cz'),
  title: {
    default: 'NasadClaw - Profesionální nasazení AI asistenta',
    template: '%s | NasadClaw',
  },
  description: 'Nasazujeme a udržujeme AI asistenty pro váš tým – na vašem hardwaru, zabezpečené od prvního dne. Praha, Brno, Bratislava.',
  keywords: ['OpenClaw', 'AI asistent', 'automatizace', 'Praha', 'Brno', 'Bratislava', 'lokální AI', 'self-hosting AI'],
  authors: [{ name: 'NasadClaw', url: 'https://nasadclaw.cz' }],
  creator: 'NasadClaw',
  publisher: 'NasadClaw',
  category: 'technology',
  openGraph: {
    title: 'NasadClaw - Profesionální nasazení AI asistenta',
    description: 'Nasazujeme a udržujeme AI asistenty pro váš tým – na vašem hardwaru, zabezpečené od prvního dne. Praha, Brno, Bratislava.',
    type: 'website',
    locale: 'cs_CZ',
    url: 'https://nasadclaw.cz',
    siteName: 'NasadClaw',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'NasadClaw - Profesionální nasazení AI asistenta OpenClaw',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NasadClaw - Profesionální nasazení AI asistenta',
    description: 'Nasazujeme a udržujeme AI asistenty pro váš tým – na vašem hardwaru, zabezpečené od prvního dne.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://nasadclaw.cz',
  },
  other: {
    'theme-color': '#0a0a0a',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="cs">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased font-geist">
        <PostHogProvider>
          {children}
        </PostHogProvider>
        <Analytics />
      </body>
    </html>
  )
}
