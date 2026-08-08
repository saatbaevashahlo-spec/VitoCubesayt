import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VitoCube — Dori Eslatuvchi Tizim',
  description: 'VitoCube — zamonaviy dori eslatma tizimi. Dorilaringizni o\'z vaqtida ichishni boshqaring, AI yordamchi bilan maslahat oling.',
  keywords: ['dori', 'eslatma', 'sog\'liq', 'vitocube', 'medication', 'reminder'],
  authors: [{ name: 'VitoCube Team' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
