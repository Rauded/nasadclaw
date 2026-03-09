import EbookForm from '@/components/EbookForm'

export default function EbookSection() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-xl mx-auto">
        <div className="bg-card border border-border rounded-xl p-6">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            Zdarma ke stažení
          </p>

          <h2 className="text-lg font-semibold text-foreground mb-2 leading-snug">
            98 způsobů využití OpenClaw&nbsp;+ intelligence report e-book
          </h2>

          <p className="text-sm text-muted-foreground leading-relaxed mb-5">
            Praktický přehled reálných použití AI agentů –
            od zákaznické podpory přes fakturaci až po HR. Zašleme vám odkaz ke stažení
            přímo na e-mail.
          </p>

          <EbookForm variant="section" />
        </div>
      </div>
    </section>
  )
}
