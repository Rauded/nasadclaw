import { ImageResponse } from 'next/og'
import { readFile } from 'fs/promises'
import { join } from 'path'

export const runtime = 'nodejs'
export const alt = 'NasadClaw - Profesionální nasazení AI asistenta'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  // Load Geist fonts from local files
  const geistSemiBold = await readFile(
    join(process.cwd(), 'public/fonts/Geist-SemiBold.ttf')
  )
  const geistRegular = await readFile(
    join(process.cwd(), 'public/fonts/Geist-Regular.ttf')
  )

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0f0f0f',
          position: 'relative',
          fontFamily: 'Geist',
        }}
      >
        {/* Dot pattern with center fade */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            flexWrap: 'wrap',
            alignContent: 'flex-start',
          }}
        >
          {Array.from({ length: 26 }).map((_, row) => {
            const y = row * 24
            return (
              <div
                key={row}
                style={{
                  display: 'flex',
                  width: '100%',
                  justifyContent: 'space-around',
                  marginTop: row === 0 ? 0 : 20,
                }}
              >
                {Array.from({ length: 50 }).map((_, col) => {
                  const x = col * 24
                  // Distance from center (600, 315)
                  const dx = (x - 600) / 600
                  const dy = (y - 315) / 315
                  const dist = Math.sqrt(dx * dx + dy * dy)

                  // No dots in center zone
                  if (dist < 0.4) return <div key={col} style={{ width: 4, height: 4 }} />

                  // Scale size: starts at 1px at dist=0.4, grows to 4px at dist=1+
                  const scale = Math.min(1, (dist - 0.4) / 0.6)
                  const dotSize = 1 + scale * 3

                  return (
                    <div
                      key={col}
                      style={{
                        width: dotSize,
                        height: dotSize,
                        borderRadius: '50%',
                        backgroundColor: '#dc2626',
                        opacity: 0.5 + scale * 0.3,
                      }}
                    />
                  )
                })}
              </div>
            )
          })}
        </div>

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          {/* Logo box */}
          <div
            style={{
              width: 120,
              height: 120,
              backgroundColor: '#1f1f1f',
              borderRadius: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
            }}
          >
            <span style={{ fontSize: 64 }}>🦞</span>
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: 82,
              fontWeight: 600,
              color: '#ffffff',
              marginBottom: 8,
              letterSpacing: '-0.03em',
            }}
          >
            NasadClaw
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontSize: 24,
              fontWeight: 400,
              color: '#9ca3af',
              textAlign: 'center',
              marginBottom: 28,
            }}
          >
            OpenClaw nasazení, správa a péče
          </div>

          {/* Pricing bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(23, 23, 23, 0.95)',
              borderRadius: 50,
              padding: '14px 28px',
              gap: 12,
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <span style={{ fontSize: 18, color: '#ffffff' }}>
              Od 4 900 Kč vzdáleně
            </span>
            <span style={{ fontSize: 18, color: '#4b5563' }}>·</span>
            <span style={{ fontSize: 18, color: '#ffffff' }}>
              7 490 Kč osobně
            </span>
            <span style={{ fontSize: 18, color: '#4b5563' }}>·</span>
            <span style={{ fontSize: 18, color: '#ffffff' }}>
              Péče od 2 490 Kč/měs
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Geist',
          data: geistSemiBold,
          style: 'normal',
          weight: 600,
        },
        {
          name: 'Geist',
          data: geistRegular,
          style: 'normal',
          weight: 400,
        },
      ],
    }
  )
}
