const integrations = [
  { name: 'Gmail', logo: 'https://cdn.svgporn.com/logos/google-gmail.svg', alt: 'Gmail integrace pro AI asistenta' },
  { name: 'Calendar', logo: 'https://cdn.svgporn.com/logos/google-calendar.svg', alt: 'Google Calendar integrace' },
  { name: 'Microsoft', logo: 'https://cdn.svgporn.com/logos/microsoft-icon.svg', alt: 'Microsoft 365 integrace' },
  { name: 'Slack', logo: 'https://cdn.svgporn.com/logos/slack-icon.svg', alt: 'Slack integrace pro týmovou komunikaci' },
  { name: 'WhatsApp', logo: 'https://cdn.svgporn.com/logos/whatsapp-icon.svg', alt: 'WhatsApp integrace' },
  { name: 'Notion', logo: 'https://cdn.svgporn.com/logos/notion-icon.svg', alt: 'Notion integrace pro dokumentaci' },
  { name: 'Drive', logo: 'https://cdn.svgporn.com/logos/google-drive.svg', alt: 'Google Drive integrace' },
  { name: 'Zoom', logo: 'https://cdn.svgporn.com/logos/zoom-icon.svg', alt: 'Zoom integrace pro videohovory' },
  { name: 'Asana', logo: 'https://cdn.svgporn.com/logos/asana-icon.svg', alt: 'Asana integrace pro projektové řízení' },
  { name: 'Figma', logo: 'https://cdn.svgporn.com/logos/figma.svg', alt: 'Figma integrace' },
  { name: 'Airtable', logo: 'https://cdn.svgporn.com/logos/airtable.svg', alt: 'Airtable integrace pro databáze' },
  { name: 'GitHub', logo: 'https://cdn.svgporn.com/logos/github-icon.svg', alt: 'GitHub integrace pro vývojáře', invert: true },
]

export default function Integrations() {
  return (
    <section className="py-4 px-6">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-xs text-muted-foreground uppercase tracking-wide">Propojuje se s</span>
          <div className="flex items-center">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className="w-7 h-7 rounded-full flex items-center justify-center border border-white/20 -ml-1.5 first:ml-0"
                style={{ backgroundColor: '#1a1a1a' }}
              >
                <img
                  src={integration.logo}
                  alt={integration.alt}
                  className="h-4 w-4"
                  style={integration.invert ? { filter: 'invert(1)' } : undefined}
                />
              </div>
            ))}
            <span className="text-xs text-muted-foreground bg-white/10 px-2 py-1 rounded-full -ml-1.5 border border-white/20">+10,000</span>
          </div>
        </div>
      </div>
    </section>
  )
}
