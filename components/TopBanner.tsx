import { ArrowRight } from 'lucide-react'

export default function TopBanner() {
  return (
    <div
      className="py-1.5 px-4 text-center text-xs text-white"
      style={{ backgroundColor: '#131316' }}
    >
      <a
        href="https://cal.eu/eduardhv/nasadclaw"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity"
      >
        <span className="font-medium">3 místa dostupná tento týden</span>
        <span className="text-white/70">— Rezervujte si své</span>
        <ArrowRight size={12} />
      </a>
    </div>
  )
}
