import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <h1 className="text-6xl font-semibold text-foreground mb-4 tracking-tighter">
          404
        </h1>
        <h2 className="text-xl font-medium text-foreground mb-4">
          Stránka nenalezena
        </h2>
        <p className="text-base text-muted-foreground mb-8">
          Omlouváme se, ale tato stránka neexistuje.
        </p>
        <Link
          href="/"
          className="inline-block bg-foreground text-background px-6 py-3 rounded-full font-medium hover:opacity-80 transition-opacity"
        >
          Zpět na hlavní stránku
        </Link>
      </div>
    </div>
  )
}
