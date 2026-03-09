const integrations = [
  { name: 'Gmail', logo: 'https://cdn.svgporn.com/logos/google-gmail.svg' },
  { name: 'Calendar', logo: 'https://cdn.svgporn.com/logos/google-calendar.svg' },
  { name: 'Microsoft', logo: 'https://cdn.svgporn.com/logos/microsoft-icon.svg' },
  { name: 'Slack', logo: 'https://cdn.svgporn.com/logos/slack-icon.svg' },
  { name: 'WhatsApp', logo: 'https://cdn.svgporn.com/logos/whatsapp-icon.svg' },
  { name: 'Notion', logo: 'https://cdn.svgporn.com/logos/notion-icon.svg' },
  { name: 'Drive', logo: 'https://cdn.svgporn.com/logos/google-drive.svg' },
  { name: 'Zoom', logo: 'https://cdn.svgporn.com/logos/zoom-icon.svg' },
  { name: 'Asana', logo: 'https://cdn.svgporn.com/logos/asana-icon.svg' },
  { name: 'Figma', logo: 'https://cdn.svgporn.com/logos/figma.svg' },
  { name: 'Airtable', logo: 'https://cdn.svgporn.com/logos/airtable.svg' },
  { name: 'GitHub', logo: 'https://cdn.svgporn.com/logos/github-icon.svg', invert: true },
]

export default function Hero() {
  return (
    <section className="pt-16 pb-16 px-6">
      <div className="max-w-xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-4 mb-10">
          <span className="text-5xl">🦞</span>
          <span className="text-4xl font-semibold text-foreground tracking-tight">NasadClaw</span>
        </div>

        {/* Main headline */}
        <h1 className="text-xl sm:text-2xl font-semibold text-foreground mb-6 leading-tight tracking-tight">
          Nasazujeme a spravujeme AI asistenta pro váš tým přímo na vašem hardwaru – s bezpečností a kontrolou od prvního dne.
        </h1>

        {/* Description */}
        <p className="text-base text-muted-foreground mb-6 leading-relaxed">
          Profesionální implementace{' '}
          <span className="text-foreground border border-border rounded px-1.5 py-0.5 text-sm">OpenClaw</span>{' '}
          pro zakladatele a výkonné týmy. Neplýtvejte časem svých vývojářů na konfiguraci a bezpečnostní aktualizace. Vytvořeno pro týmy s{' '}
          <span className="text-foreground font-semibold">4–50+ zaměstnanci</span>, kde CEO, CFO nebo vedoucí prodeje potřebují efektivní nástroj bez zvyšování bezpečnostních rizik.
        </p>

        {/* Quote */}
        <div className="border-l-2 border-border pl-5 mb-6">
          <p className="text-base text-muted-foreground italic leading-relaxed mb-1">
            "Skutečně nejneuvěřitelnější sci-fi věc, kterou jsem v poslední době viděl."
          </p>
          <p className="text-sm text-muted-foreground">
            —{' '}
            <a
              href="https://twitter.com/karpathy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 hover:no-underline"
            >
              Andrej Karpathy
            </a>
            , bývalý ředitel AI ve společnosti Tesla
          </p>
        </div>

        {/* Integrations */}
        <div className="flex items-center gap-3 flex-wrap mb-8">
          <span className="text-sm text-muted-foreground uppercase tracking-wide">Propojuje se s</span>
          <div className="flex items-center">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className="w-7 h-7 rounded-full flex items-center justify-center border border-white/20 -ml-1.5 first:ml-0"
                style={{ backgroundColor: '#1a1a1a' }}
              >
                <img
                  src={integration.logo}
                  alt={integration.name}
                  className="h-4 w-4"
                  style={integration.invert ? { filter: 'invert(1)' } : undefined}
                />
              </div>
            ))}
            <span className="text-sm text-muted-foreground bg-white/10 px-2 py-1 rounded-full ml-2 border border-white/20">+10,000</span>
          </div>
        </div>

        {/* CTA Button */}
        <a
          href="https://cal.eu/eduardhv/nasadclaw"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-foreground text-background py-3 rounded-xl text-base font-medium text-center hover:bg-zinc-200 transition-colors"
        >
          Rezervovat bezplatný hovor →
        </a>
      </div>
    </section>
  )
}
