const scheduleItems = [
  {
    badge: 'Každých 30 min',
    description: 'Prochází vaši schránku, označuje urgentní e-maily, připravuje odpovědi ke kontrole',
  },
  {
    badge: '9:00 denně',
    description: 'Posílá briefing: dnešní schůzky, pozadí účastníků, přípravné poznámky',
  },
  {
    badge: 'Na vyžádání',
    description: '„Budu 10 minut pozdě" → bot pošle e-mail na další schůzku a přeplánuje',
  },
  {
    badge: 'Průběžně',
    description: 'Monitoruje Slack kanály, shrnuje vlákna, vytahuje to důležité',
  },
]

export default function AlwaysOn() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-xl mx-auto">
        <h2 className="text-base font-semibold text-foreground mb-4 tracking-wide uppercase">
          Vždy zapnutý, vždy pracuje
        </h2>

        <p className="text-base text-muted-foreground leading-relaxed mb-6 text-justify">
          Na rozdíl od ChatGPT nebo Claude Desktop váš OpenClaw agent běží{' '}
          <span className="text-foreground font-semibold">24/7 na dedikované infrastruktuře</span>.
          Probouzí se každých 30 minut, kontroluje e-mail, kalendář a propojené nástroje –
          a jedná bez toho, abyste ho o to žádali.
        </p>

        <div className="space-y-4 mb-6">
          {scheduleItems.map((item) => (
            <div key={item.badge} className="flex items-start gap-4">
              <span className="shrink-0 w-[140px] text-center bg-white/10 rounded-xl px-3 py-1 text-sm text-muted-foreground">
                {item.badge}
              </span>
              <p className="text-base text-muted-foreground leading-relaxed text-justify">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <p className="text-base text-muted-foreground leading-relaxed text-justify">
          Se svým botem komunikujete přes{' '}
          <span className="text-foreground font-semibold">Telegram</span>{' '}
          (nebo Slack, WhatsApp, Discord) – jako byste psali asistentovi. Žádné technické znalosti nejsou potřeba.
        </p>
      </div>
    </section>
  )
}
