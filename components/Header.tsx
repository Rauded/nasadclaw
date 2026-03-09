'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: 'Služby', href: '#sluzby' },
    { label: 'Jak to funguje', href: '#jak-to-funguje' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl">
      <div className="max-w-3xl mx-auto px-6">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="text-base font-semibold text-foreground tracking-tight">
            NasadClaw
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontakt"
              className="bg-foreground text-background px-4 py-2 rounded-full text-sm font-medium hover:opacity-80 transition-opacity"
            >
              Kontakt
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block py-3 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#kontakt"
              className="block mt-4 bg-foreground text-background px-4 py-3 rounded-full text-sm font-medium text-center hover:opacity-80 transition-opacity"
              onClick={() => setIsOpen(false)}
            >
              Kontakt
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
