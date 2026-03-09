'use client'

import { analytics } from '@/lib/analytics'

export default function SecurityFirst() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-xl mx-auto">
        <h2 className="text-base font-semibold text-foreground mb-4 tracking-wide uppercase">
          Bezpečnost na prvním místě
        </h2>

        <p className="text-base text-muted-foreground leading-relaxed mb-8">
          Váš bot nikdy nevidí surové přihlašovací údaje. Používáme{' '}
          <span className="text-foreground font-semibold">Composio</span> jako bezpečnostní
          middleware vrstvu – všechny OAuth tokeny jsou spravovány zvlášť s kompletním audit trailem
          a možností okamžitého odvolání. Docker sandboxing, hardening firewallu, exec allowlisty
          a oprávnění pouze pro čtení ve výchozím nastavení. Začínáme minimálně a přístup rozšiřujeme
          postupně, jak si budujete důvěru ve svého agenta.
        </p>

        <a
          href="https://cal.eu/eduardhv/nasadclaw"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => analytics.trackBookCall()}
          className="block border border-border rounded-xl p-5 hover:bg-white/5 transition-colors"
        >
          <h3 className="text-base font-medium text-foreground mb-2">
            Už používáte OpenClaw?
          </h3>
          <p className="text-sm text-muted-foreground">
            Mnoho zákazníků k nám přichází s funkční instalací, která má bezpečnostní mezery.
            Zauditujeme vaše nastavení, přidáme Composio pro bezpečný OAuth, zpevníme firewall
            a konfiguraci Dockeru a převedeme vás na řízenou péči. Stejné ceny –{' '}
            <span className="text-foreground underline underline-offset-4 hover:no-underline">
              rezervujte si hovor
            </span>{' '}
            a posoudíme, co je potřeba opravit.
          </p>
        </a>
      </div>
    </section>
  )
}
