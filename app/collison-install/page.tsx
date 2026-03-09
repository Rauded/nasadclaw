import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Co je to Collison Install?',
  description: 'Startupová taktika, která se stala celým naším obchodním modelem. Přijdeme a nastavíme vám OpenClaw osobně.',
  alternates: {
    canonical: 'https://nasadclaw.cz/collison-install',
  },
  openGraph: {
    title: 'Co je to Collison Install? | NasadClaw',
    description: 'Startupová taktika, která se stala celým naším obchodním modelem. Přijdeme a nastavíme vám OpenClaw osobně.',
    url: 'https://nasadclaw.cz/collison-install',
  },
}

export default function CollisonInstallPage() {
  return (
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
            Co je to Collison Install?
          </h1>
          <p className="text-lg text-muted-foreground">
            Startupová taktika, která se stala celým naším obchodním modelem.
          </p>
        </header>

        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">Původ</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              V počátcích společnosti Stripe měli Patrick a John Collison problém, který má každý
              startup: přimět lidi, aby věc skutečně používali. Většina zakladatelů by předvedla svůj
              produkt, slyšela "vypadá to skvěle, zkusím to později" a sledovala, jak se tento
              potenciální zákazník ochladí.
            </p>
            <p>
              Collisonové udělali něco jiného. Namísto čekání řekli{' '}
              <span className="text-foreground">"dejte mi svůj notebook"</span> a nastavili
              Stripe na místě. Přímo tam, na schůzce. Žádný následný e-mail, žádný onboardingový
              dokument, žádné "až budete mít čas". Prostě hotovo.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">
            Y Combinator z toho udělal princip
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed mb-6">
            <p>
              Paul Graham a partneři YC to tak milovali, že vytvořili termín "Collison instalace" a
              začali ho učit každé skupině. Myšlenka je součástí širší filozofie YC:{' '}
              <span className="text-foreground">dělejte věci, které se nedají škálovat</span>.
            </p>
            <p>
              Na začátku je ruční onboarding každého uživatele nejen přijatelný – je to konkurenční
              výhoda. Naučíte se, co se kazí, co lidi mate a co je udrží.
            </p>
          </div>

          <blockquote className="border-l-2 border-foreground pl-6 py-2">
            <p className="text-muted-foreground italic mb-3 leading-relaxed">
              "Na YC používáme termín 'Collison instalace' pro techniku, kterou vynalezli. Opatrnější
              zakladatelé se ptají 'Vyzkoušíte naši beta verzi?' a pokud je odpověď ano, řeknou
              'Skvěle, pošleme vám odkaz.' Ale bratři Collisonové nechtěli čekat. Když někdo souhlasil
              s vyzkoušením Stripe, řekli 'Tak dobře, dejte mi svůj notebook' a nastavili je na místě."
            </p>
            <cite className="text-muted-foreground text-sm">
              — Paul Graham,{' '}
              <a
                href="http://www.paulgraham.com/ds.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-4 hover:no-underline"
              >
                Do Things That Don't Scale
              </a>
            </cite>
          </blockquote>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">Proč to funguje</h2>
          <div className="space-y-3 text-muted-foreground">
            <p><span className="text-foreground">Eliminuje tření</span> — Mezera mezi "zájmem" a "používáním" se snižuje na nulu.</p>
            <p><span className="text-foreground">Buduje důvěru</span> — Osobní přítomnost signalizuje závazek a profesionalitu.</p>
            <p><span className="text-foreground">Odhaluje problémy včas</span> — Vidíme problémy v reálném prostředí, ne v testovací laboratoři.</p>
            <p><span className="text-foreground">Vytváří evangelisty</span> — Lidé si pamatují zážitek a říkají to ostatním.</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">
            To je doslova to, co děláme
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              NasadClaw existuje, protože self-hosting AI je výkonný, ale nastavení je
              bolestivé. OpenClaw je open-source, plně lokální a připojuje se k více než 50 službám –
              ale správné nakonfigurování, zabezpečení a připojení k vašemu skutečnému životu vyžaduje
              skutečné úsilí.
            </p>
            <p>
              Oprávnění souborů, síťové vazby, správa pověření, prověřování dovedností. Většina lidí
              buď přeskočí bezpečnostní kroky, nebo se vzdá úplně.
            </p>
            <p>
              Takže přijdeme. Osobně, k vám domů nebo do kanceláře v Praze, Brně nebo Bratislavě.
              Nainstalujeme to, nakonfigurujeme, zabezpečíme a ujistíme se, že to funguje, než
              odejdeme. <span className="text-foreground">Původní Collison instalace, přeměněná na službu.</span>
            </p>
          </div>
        </section>

        <div className="text-center">
          <Link
            href="/#sluzby"
            className="inline-block bg-foreground text-background px-6 py-3 rounded-full font-medium hover:opacity-80 transition-opacity"
          >
            Zobrazit ceník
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
  )
}
