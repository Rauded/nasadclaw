'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import EbookForm from '@/components/EbookForm'

const STORAGE_KEY = 'nasadclaw_ebook_dismissed'

export default function EbookPopup() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setVisible(true)
        document.removeEventListener('mouseleave', handleMouseLeave)
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    return () => document.removeEventListener('mouseleave', handleMouseLeave)
  }, [])

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
  }

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      dismiss()
    }
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-card border border-border rounded-xl p-6 w-full max-w-sm relative">
        <button
          type="button"
          onClick={dismiss}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Zavřít"
        >
          <X size={18} />
        </button>

        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
          Zdarma ke stažení
        </p>

        <h2 className="text-base font-semibold text-foreground mb-2 leading-snug">
          98 způsobů využití OpenClaw&nbsp;+ intelligence report e-book
        </h2>

        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
          Zadejte e-mail a odkaz ke stažení vám přijde okamžitě.
        </p>

        <EbookForm variant="modal" onSuccess={dismiss} />
      </div>
    </div>
  )
}
