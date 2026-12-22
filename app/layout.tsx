import { Analytics } from '@vercel/analytics/next'
import { Geist_Mono, Nunito } from 'next/font/google'
import type { Metadata, Viewport } from 'next'

import './globals.css'

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800', '900'],
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'A Little Question',
  description:
    'A cute, interactive love proposal from Vanshu, with a few playful surprises.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/vansh-icon.png',
        type: 'image/png',
        sizes: '512x512',
      },
    ],
    apple: '/vansh-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fff1f4',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${nunito.variable} ${geistMono.variable} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}