'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <h1 className="text-3xl font-semibold text-foreground mb-4 tracking-tighter">
          Něco se pokazilo
        </h1>
        <p className="text-base text-muted-foreground mb-8">
          Omlouváme se, došlo k neočekávané chybě.
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="bg-foreground text-background px-6 py-3 rounded-full font-medium hover:opacity-80 transition-opacity"
          >
            Zkusit znovu
          </button>
          <Link
            href="/"
            className="border border-border px-6 py-3 rounded-full font-medium hover:bg-white/5 transition-colors"
          >
            Zpět domů
          </Link>
        </div>
      </div>
    </div>
  )
}
