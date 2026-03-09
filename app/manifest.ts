import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NasadClaw - Profesionální nasazení AI asistenta',
    short_name: 'NasadClaw',
    description: 'Nasazujeme a udržujeme AI asistenty pro váš tým – na vašem hardwaru, zabezpečené od prvního dne.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0a',
    theme_color: '#0a0a0a',
    icons: [
      {
        src: '/icon',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
