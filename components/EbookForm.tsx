'use client'

import { useState } from 'react'
import { CheckCircle, Loader2 } from 'lucide-react'
import { analytics } from '@/lib/analytics'

type EbookFormProps = {
  variant: 'section' | 'modal'
  onSuccess?: () => void
}

export default function EbookForm({ variant, onSuccess }: EbookFormProps) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/ebook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (response.ok) {
        analytics.trackEbookDownload()
        setSubmitted(true)
        onSuccess?.()
      } else {
        const data = await response.json()
        setError(data.error || 'Něco se pokazilo. Zkuste to prosím znovu.')
      }
    } catch {
      setError('Něco se pokazilo. Zkuste to prosím znovu.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-6">
        <CheckCircle className="text-foreground mx-auto mb-3" size={24} />
        <h3 className="text-base font-medium text-foreground mb-1">Odesláno!</h3>
        <p className="text-sm text-muted-foreground">
          Odkaz ke stažení jsme vám poslali na e-mail. Zkontrolujte také složku Spam.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className={variant === 'modal' ? 'flex flex-col gap-3' : 'flex gap-3'}>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          className="flex-1 px-3 py-2.5 bg-transparent border border-border rounded-lg text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors disabled:opacity-50"
          placeholder="Váš e-mail *"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-foreground text-background px-5 py-2.5 rounded-lg text-base font-medium hover:opacity-80 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2 whitespace-nowrap"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Odesílám...
            </>
          ) : (
            'Získat zdarma'
          )}
        </button>
      </div>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

    </form>
  )
}
