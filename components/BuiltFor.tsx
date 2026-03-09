const audiences = [
  {
    title: 'Zakladatelé a CEO',
    description: 'Tonou v e-mailech, chaos v kalendáři, potřebují páku',
  },
  {
    title: 'Exekutivní týmy',
    description: 'CFO, obchodní ředitel, EA – každý dostane vlastního agenta',
  },
  {
    title: 'Agentury a studia',
    description: 'Klientské workflow, reporting, řízení projektů',
  },
  {
    title: 'Investoři a VC',
    description: 'Sledování deal flow, aktualizace portfolia, komunikace s LP',
  },
]

export default function BuiltFor() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-xl mx-auto">
        <h2 className="text-base font-semibold text-foreground mb-4 tracking-wide uppercase">
          Pro koho je to
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {audiences.map((item) => (
            <div
              key={item.title}
              className="border border-border rounded-xl p-4 hover:bg-white/5 transition-colors"
            >
              <h3 className="text-base font-medium text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
