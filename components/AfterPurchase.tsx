const steps = [
  {
    badge: 'Do 48 hodin',
    description: 'Ozveme se k naplánování úvodního hovoru a vytvoříme dedikovaný Slack kanál',
  },
  {
    badge: 'Úvodní hovor',
    description: '20–45 min session: vaše integrace, workflow a preference',
  },
  {
    badge: 'Nastavení',
    description: '1–3 hodiny živé stavby: ten samý den jdete do provozu s funkčním botem na Telegramu',
  },
]

export default function AfterPurchase() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-xl mx-auto">
        <h2 className="text-base font-semibold text-foreground mb-6 tracking-wide uppercase">
          Po nákupu
        </h2>

        <div className="space-y-4">
          {steps.map((item) => (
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
      </div>
    </section>
  )
}
