import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-border">
      <div className="max-w-xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <Link href="/" className="text-base text-foreground font-semibold tracking-tight">
            NasadClaw
          </Link>

          <nav className="flex flex-wrap justify-center gap-5 text-sm">
            <Link href="/collison-install" className="text-muted-foreground hover:text-foreground transition-colors">
              Collison Install
            </Link>
            <Link href="/clanky" className="text-muted-foreground hover:text-foreground transition-colors">
              Články
            </Link>
            <a href="#sluzby" className="text-muted-foreground hover:text-foreground transition-colors">
              Ceník
            </a>
            <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </a>
          </nav>
        </div>

        <div className="mb-6 text-sm text-muted-foreground">
          <p className="mb-1">
            Podpora:{' '}
            <a
              href="https://cal.eu/eduardhv/nasadclaw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 hover:no-underline"
            >
              Zarezervovat hovor
            </a>
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <p>© 2026 NasadClaw</p>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-muted-foreground">Přijímáme nové klienty</span>
            </div>
          </div>
          <div className="flex gap-5">
            <Link href="/podminky" className="hover:text-foreground transition-colors">
              Podmínky
            </Link>
            <Link href="/ochrana-udaju" className="hover:text-foreground transition-colors">
              Ochrana údajů
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
