'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="cs">
      <body style={{ backgroundColor: '#0a0a0a', color: '#fafafa' }}>
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem'
        }}>
          <div style={{ maxWidth: '28rem', width: '100%', textAlign: 'center' }}>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 600, marginBottom: '1rem' }}>
              Kritická chyba
            </h1>
            <p style={{ color: '#a1a1aa', marginBottom: '2rem' }}>
              Omlouváme se, aplikace narazila na vážný problém.
            </p>
            <button
              onClick={reset}
              style={{
                backgroundColor: '#fafafa',
                color: '#0a0a0a',
                padding: '0.75rem 1.5rem',
                borderRadius: '9999px',
                fontWeight: 500,
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Zkusit znovu
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
