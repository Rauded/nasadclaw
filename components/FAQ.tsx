import { ArrowRight } from 'lucide-react'

const faqs = [
  {
    question: "Co je OpenClaw?",
    answer: "Open-source AI asistent, který dokáže třídit e-maily, plánovat schůzky, navrhovat odpovědi a automatizovat pracovní postupy napříč vašimi nástroji – běžící na vašem vlastním hardwaru."
  },
  {
    question: "Co je zahrnuto v implementaci?",
    answer: "Instalace a zabezpečení, integrace e-mailu a kalendáře, až 3 kritické pracovní postupy, dokumentace a 14 dní intenzivní podpory. Pro osobní nastavení (Praha/Brno/Bratislava) přijedeme k vám."
  },
  {
    question: "Jak dlouho trvá nastavení?",
    answer: "Očekávejte 5–8 hodin celkem pro většinu týmů, zejména při nasazení více agentů. Spuštění proběhne tentýž den, obvykle během jedné nebo dvou relací."
  },
  {
    question: "Nabízíte podporu po nastavení?",
    answer: "Každý zákazník získá vyhrazený kanál Slack pro přímou podporu. Implementace zahrnuje 14 dní intenzivní podpory. Pro průběžné monitorování, aktualizace a podporu budete potřebovat plán řízené péče."
  },
  {
    question: "Je OpenClaw bezpečný?",
    answer: "Nikdy to není 100% bezpečné, je to AI s přístupem k vašemu e-mailu a kalendáři. Konfigurujeme ho tak, aby prošel bezpečnostní kontrolou: auditní záznamy, řízení přístupu, zabezpečení podle oficiálního průvodce."
  },
  {
    question: "Jaký přístup potřebujete během nastavení?",
    answer: "Dočasný přístup k zařízení/síti a účtům, které připojujete (e-mail, kalendář, zprávy). Používáme princip nejmenších oprávnění a doporučujeme rotaci pověření po spuštění."
  },
  {
    question: "Provádíte nasazení více agentů?",
    answer: "Ano – to je běžný případ pro týmy s 4–50 zaměstnanci. Pomůžeme rozhodnout, které role potřebují vlastního agenta oproti sdíleným pracovním postupům."
  }
]

export default function FAQ() {
  return (
    <section id="faq" className="py-12 px-6">
      <div className="max-w-xl mx-auto">
        <h2 className="text-base font-semibold text-foreground mb-6 tracking-wide uppercase">
          Často kladené otázky
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index}>
              <div className="flex items-start gap-2 mb-1">
                <ArrowRight size={16} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                <p className="text-base font-medium text-foreground">{faq.question}</p>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed pl-6">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
