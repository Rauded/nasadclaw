import Link from 'next/link'

export default function WhyUs() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-xl mx-auto">
        <h2 className="text-base font-semibold text-foreground mb-4 tracking-wide uppercase">
          Proč si nás týmy najímají
        </h2>

        <div className="space-y-3 text-base text-muted-foreground leading-relaxed">
          <p>
            <span className="text-foreground font-semibold">OpenClaw je open-source</span> – mohli byste si ho nastavit sami.
            Většina týmů však potřebuje vlastní integrace nad rámec výchozích nastavení a i zkušení
            inženýři stráví několik hodin, než vše propojí.
          </p>

          <p>
            Pak je tu průběžná údržba: aktualizace, odchylky, nefunkční pracovní postupy, bezpečnostní záplaty.
            My se o to vše postaráme – nasadíme bezpečně od prvního dne podle{' '}
            <a
              href="https://docs.openclaw.ai/gateway/security"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 hover:no-underline"
            >
              oficiálního průvodce zabezpečením
            </a>.
          </p>

          <p>
            Děláme{' '}
            <Link href="/collison-install" className="text-foreground underline underline-offset-4 hover:no-underline">
              Collison Install
            </Link>{' '}
            – přijdeme a uděláme to za vás.
          </p>
        </div>
      </div>
    </section>
  )
}
