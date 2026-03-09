import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Zásady ochrany osobních údajů',
  description: 'Zásady ochrany osobních údajů služeb NasadClaw. Zjistěte, jak shromažďujeme, používáme a chráníme vaše údaje.',
  alternates: {
    canonical: 'https://nasadclaw.cz/ochrana-udaju',
  },
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground-foreground hover:text-foreground transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Zpět
          </Link>
        </div>
      </header>

      <article className="max-w-2xl mx-auto px-6 py-16">
        <header className="mb-12">
          <h1 className="text-3xl font-semibold text-foreground mb-4 tracking-tighter">
            Zásady ochrany osobních údajů
          </h1>
          <p className="text-muted-foreground-foreground">
            Poslední aktualizace: 3. února 2026
          </p>
        </header>

        <div className="space-y-8">
          {/* 1. Introduction */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">1. Úvod</h2>
            <p className="text-muted-foreground leading-relaxed">
              NasadClaw („my", „nás" nebo „naše") respektuje vaše soukromí. Tyto Zásady
              ochrany osobních údajů vysvětlují, jak shromažďujeme, používáme a chráníme informace,
              když používáte naše webové stránky (nasadclaw.cz) a naše služby osobního
              nastavení.
            </p>
          </section>

          {/* 2. Information We Collect */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">
              2. Informace, které shromažďujeme
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Můžeme shromažďovat následující informace:
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground">Informace o rezervaci:</h3>
                <p className="text-muted-foreground">
                  Jméno, e-mailová adresa, telefonní číslo a preference plánování shromažďované
                  prostřednictvím rezervačního systému při objednání schůzky.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Platební informace:</h3>
                <p className="text-muted-foreground">
                  Platební údaje zpracovávané bezpečně prostřednictvím Stripe. Informace o vaší
                  platební kartě neukládáme na našich serverech.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Informace o nastavení:</h3>
                <p className="text-muted-foreground">
                  Síťové přihlašovací údaje, údaje o účtech a informace o zařízení nezbytné k
                  provedení nastavení, ke kterým přistupujeme pouze během schůzky.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Analytika webu:</h3>
                <p className="text-muted-foreground">
                  Anonymní údaje o používání shromažďované prostřednictvím analytických nástrojů
                  pro pochopení návštěvnosti webu a zlepšení webových stránek.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Komunikace:</h3>
                <p className="text-muted-foreground">
                  Zprávy zaslané nám prostřednictvím e-mailu, textových zpráv nebo sociálních médií
                  během období hyperpéče a Řízené péče.
                </p>
              </div>
            </div>
          </section>

          {/* 3. How We Use Your Information */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">
              3. Jak používáme vaše informace
            </h2>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>K naplánování a provedení vaší schůzky k nastavení.</li>
              <li>Ke zpracování plateb.</li>
              <li>
                K poskytování podpory po nastavení během období hyperpéče a případné Řízené péče.
              </li>
              <li>Ke komunikaci s vámi ohledně vaší služby.</li>
              <li>Ke zlepšení našich webových stránek a služeb.</li>
            </ul>
            <p className="text-foreground font-medium">
              Vaše osobní údaje neprodáváme, nepronajímáme ani nesdílíme s třetími stranami pro
              marketingové účely.
            </p>
          </section>

          {/* 4. Third-Party Services */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">4. Služby třetích stran</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Používáme následující služby třetích stran:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2">
              <li>
                <span className="text-foreground font-medium">Stripe</span> pro zpracování plateb.
                Podléhá Zásadám ochrany osobních údajů Stripe.
              </li>
              <li>
                <span className="text-foreground font-medium">Cal Rezervační systém</span> pro
                plánování schůzek. Podléhá příslušným zásadám ochrany osobních údajů.
              </li>
              <li>
                <span className="text-foreground font-medium">Vercel Analytics</span> pro anonymní
                analytiku webu. Podléhá Zásadám ochrany osobních údajů Vercel.
              </li>
            </ul>
          </section>

          {/* 5. Data Handling During Setup */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">
              5. Nakládání s daty během nastavení
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Během osobního nastavení můžeme dočasně přistupovat k vaší síti, zařízením a účtům
              podle potřeby pro instalaci a konfiguraci OpenClaw. Zavazujeme se:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>Přistupovat pouze k informacím nezbytně nutným pro nastavení.</li>
              <li>
                Nekopírovat, neukládat ani neuchovávat žádné z vašich osobních souborů, hesel nebo
                dat po schůzce.
              </li>
              <li>
                Neinstalovat žádný software nad rámec toho, co je vyžadováno pro fungování
                OpenClaw.
              </li>
            </ul>
            <p className="text-foreground">
              Důrazně doporučujeme, abyste změnili všechna hesla nebo přihlašovací údaje
              sdílené s námi ihned po dokončení nastavení.
            </p>
          </section>

          {/* 6. Data Retention */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">6. Uchovávání dat</h2>
            <p className="text-muted-foreground leading-relaxed">
              Vaše rezervační a kontaktní údaje uchováváme po dobu nezbytnou k poskytování našich
              služeb a podpory. Platební záznamy jsou uchovávány podle požadavků platných daňových
              a účetních zákonů. Můžete požádat o vymazání svých údajů tím, že nás kontaktujete.
            </p>
          </section>

          {/* 7. Data Security */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">7. Zabezpečení dat</h2>
            <p className="text-muted-foreground leading-relaxed">
              Přijímáme přiměřená opatření k ochraně vašich informací, ale žádná metoda přenosu
              nebo ukládání není 100% bezpečná. Nemůžeme zaručit absolutní bezpečnost vašich dat.
              OpenClaw je navržen tak, aby běžel lokálně na vašem hardwaru – vaše data zůstávají na
              vašem počítači a po dokončení nastavení nejsou přenášena do NasadClaw.
            </p>
          </section>

          {/* 8. Your Rights */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">8. Vaše práva</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              V souladu s GDPR a dalšími platnými předpisy máte právo:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>Získat přístup k osobním údajům, které o vás uchováváme.</li>
              <li>Požádat o opravu nepřesných údajů.</li>
              <li>Požádat o vymazání vašich údajů.</li>
              <li>Vznést námitku proti zpracování vašich údajů nebo ho omezit.</li>
              <li>Požádat o přenositelnost vašich údajů.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Pro uplatnění kteréhokoli z těchto práv nás kontaktujte pomocí níže uvedených
              informací.
            </p>
          </section>

          {/* 9. Cookies */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">9. Soubory cookie</h2>
            <p className="text-muted-foreground leading-relaxed">
              Naše webové stránky používají minimální množství souborů cookie nezbytných pro
              funkčnost a analytiku. Nepoužíváme reklamní soubory cookie ani sledovací nástroje.
              Analytické nástroje shromažďují anonymní, agregovaná data a nepoužívají soubory
              cookie ke sledování jednotlivých uživatelů.
            </p>
          </section>

          {/* 10. Children's Privacy */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">10. Soukromí dětí</h2>
            <p className="text-muted-foreground leading-relaxed">
              Naše Služby nejsou určeny osobám mladším 18 let. Vědomě neshromažďujeme osobní údaje
              od dětí.
            </p>
          </section>

          {/* 11. Changes to This Policy */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">11. Změny těchto zásad</h2>
            <p className="text-muted-foreground leading-relaxed">
              Tyto Zásady ochrany osobních údajů můžeme čas od času aktualizovat. Změny budou
              zveřejněny na této stránce s aktualizovaným datem. Pokračující používání našich
              Služeb po změnách představuje jejich přijetí.
            </p>
          </section>

          {/* 12. Contact */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">12. Kontakt</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Máte otázky k těmto zásadám? Kontaktujte nás:
            </p>
            <div className="bg-card border border-border rounded-xl p-6">
              <p className="text-muted-foreground mb-2">
                <span className="text-foreground font-medium">E-mail:</span>{' '}
                <a
                  href="mailto:info@nasadclaw.cz"
                  className="text-foreground underline underline-offset-4 hover:no-underline"
                >
                  info@nasadclaw.cz
                </a>
              </p>
              <p className="text-muted-foreground">
                <span className="text-foreground font-medium">Rezervace:</span>{' '}
                <a
                  href="https://cal.eu/eduardhv/nasadclaw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:no-underline"
                >
                  Rezervovat konzultaci
                </a>
              </p>
            </div>
          </section>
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
  )
}
