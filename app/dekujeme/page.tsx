import { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Děkujeme za objednávku',
  description: 'Vaše objednávka byla úspěšně přijata.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <CheckCircle className="text-green-500 mx-auto mb-6" size={64} />

        <h1 className="text-3xl font-semibold text-foreground mb-4 tracking-tighter">
          Děkujeme za objednávku!
        </h1>

        <p className="text-base text-muted-foreground mb-8 leading-relaxed">
          Vaše platba byla úspěšně zpracována. Ozveme se vám do 24 hodin s dalšími kroky.
        </p>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Potvrzení o platbě vám bylo zasláno na e-mail.
          </p>

          <Link
            href="/"
            className="inline-block bg-foreground text-background px-6 py-3 rounded-full font-medium hover:opacity-80 transition-opacity"
          >
            Zpět na hlavní stránku
          </Link>
        </div>
      </div>
    </div>
  )
}
