'use client'

import { useState } from 'react'
import { CheckCircle, Loader2 } from 'lucide-react'
import { analytics } from '@/lib/analytics'

export default function Waitlist() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('')
  const [useCase, setUseCase] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, city, useCase }),
      })

      if (response.ok) {
        analytics.trackWaitlistSignup(city)
        setSubmitted(true)
      } else {
        setError('Něco se pokazilo. Zkuste to prosím znovu.')
      }
    } catch {
      setError('Něco se pokazilo. Zkuste to prosím znovu.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="kontakt" className="py-12 px-6">
      <div className="max-w-xl mx-auto">
        <div className="mb-6">
          <h2 className="text-base font-semibold text-foreground mb-2 tracking-wide uppercase">
            Nejste v Praze, Brně ani Bratislavě?
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Rozšiřujeme osobní instalace do dalších měst prostřednictvím licencovaných partnerů.
            Připojte se na čekací listinu a dáme vám vědět, až budeme ve vašem městě.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-10">
            <CheckCircle className="text-foreground mx-auto mb-3" size={24} />
            <h3 className="text-base font-medium text-foreground mb-1">Děkujeme!</h3>
            <p className="text-sm text-muted-foreground">
              Ozveme se vám, až budeme ve vašem městě.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="flex-1 px-3 py-2.5 bg-transparent border border-border rounded-lg text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors disabled:opacity-50"
                placeholder="E-mail *"
              />
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                disabled={loading}
                className="w-32 px-3 py-2.5 bg-transparent border border-border rounded-lg text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors disabled:opacity-50"
                placeholder="Město *"
              />
            </div>

            <textarea
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
              rows={2}
              disabled={loading}
              className="w-full px-3 py-2.5 bg-transparent border border-border rounded-lg text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors resize-none disabled:opacity-50"
              placeholder="Na co byste to používali? (volitelné)"
            />

            {error && (
              <p className="text-sm text-red-500">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-foreground text-background py-2.5 rounded-lg text-base font-medium hover:opacity-80 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Odesílám...
                </>
              ) : (
                'Připojit se na čekací listinu'
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
