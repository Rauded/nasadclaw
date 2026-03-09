export default function HowItWorks() {
  return (
    <section id="jak-to-funguje" className="py-12 px-6">
      <div className="max-w-xl mx-auto">
        <h2 className="text-base font-semibold text-foreground mb-8 tracking-wide uppercase">
          Jak to funguje
        </h2>

        <div className="grid grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">1</p>
            <p className="text-base text-foreground font-medium mb-1">Úvodní konzultace</p>
            <p className="text-sm text-muted-foreground">
              Seznámíme se s vašimi potřebami
            </p>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">2</p>
            <p className="text-base text-foreground font-medium mb-1">Nasazení</p>
            <p className="text-sm text-muted-foreground">
              Instalace, konfigurace, spuštění

            </p>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">3</p>
            <p className="text-base text-foreground font-medium mb-1">Stabilní provoz</p>
            <p className="text-sm text-muted-foreground">
              14 dní ladění
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
