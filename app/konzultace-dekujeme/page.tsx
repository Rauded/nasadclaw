import { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Calendar, ArrowRight } from 'lucide-react'
import Script from 'next/script'

export const metadata: Metadata = {
    title: 'Děkujeme za rezervaci konzultace',
    description: 'Vaše konzultace byla úspěšně naplánována.',
    robots: {
        index: false,
        follow: false,
    },
}

// Google Ads Conversion Tracking Component
function GoogleAdsConversion() {
    const conversionId = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID
    const conversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONSULTATION_LABEL

    if (!conversionId || !conversionLabel) {
        return null
    }

    return (
        <>
            {/* Global Site Tag (gtag.js) - Google Ads */}
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${conversionId}`}
                strategy="afterInteractive"
            />
            <Script id="google-ads-conversion" strategy="afterInteractive">
                {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${conversionId}');
          
          // Trigger conversion event
          gtag('event', 'conversion', {
            'send_to': '${conversionId}/${conversionLabel}',
            'value': 1.0,
            'currency': 'CZK',
            'transaction_id': ''
          });
        `}
            </Script>
        </>
    )
}

export default function ConsultationThankYouPage() {
    return (
        <>
            <GoogleAdsConversion />

            <div className="min-h-screen bg-background flex items-center justify-center px-6 py-12">
                <div className="max-w-lg w-full text-center">
                    {/* Success Icon */}
                    <div className="mb-8">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 mb-4">
                            <CheckCircle className="text-green-500" size={48} />
                        </div>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-4 tracking-tighter">
                        Konsultace je naplánována!
                    </h1>

                    {/* Description */}
                    <p className="text-base text-muted-foreground mb-8 leading-relaxed">
                        Děkujeme za váš zájem o NasadClaw. Na vaši e-mailovou adresu bylo zasláno potvrzení s odkazem na videocall.
                        Těšíme se na naši konverzaci!
                    </p>

                    {/* Info Card */}
                    <div className="bg-muted/50 rounded-2xl p-6 mb-8 text-left">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0">
                                <Calendar className="text-primary mt-1" size={24} />
                            </div>
                            <div>
                                <h3 className="font-medium text-foreground mb-2">Co se stane dál?</h3>
                                <ul className="text-sm text-muted-foreground space-y-2">
                                    <li>• Zkontrolujte si e-mail s potvrzením rezervace</li>
                                    <li>• Připravte si otázky, které vás zajímají</li>
                                    <li>• V den konzultace klikněte na odkaz v e-mailu</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-foreground text-background px-8 py-4 rounded-full font-medium hover:opacity-80 transition-opacity"
                    >
                        Zpět na hlavní stránku
                        <ArrowRight size={18} />
                    </Link>

                    {/* Additional Help */}
                    <p className="text-sm text-muted-foreground mt-8">
                        Máte dotaz? Napište nám na{' '}
                        <a
                            href="mailto:info@nasadclaw.cz"
                            className="text-primary hover:underline"
                        >
                            info@nasadclaw.cz
                        </a>
                    </p>
                </div>
            </div>
        </>
    )
}