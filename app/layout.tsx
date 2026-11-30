import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'സ്നേഹക്കൂട് — Small acts, big impact | NSS Unit 180',
  description: 'Give clothes, toys, stationery, and useful items to people in need through Snehakoodu, the NSS Unit 180 drive at MBCCET Kuttikkanam.',
  openGraph: {
    title: 'സ്നേഹക്കൂട് — Small acts, big impact',
    description: 'Give what you can. Help NSS Unit 180 share kindness with people in need.',
    images: [{ url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bank%20%284%29-Z5tL16iVORn3ocm3OQU3P6e7lFrerZ.png', width: 1200, height: 630, alt: 'Snehakoodu donation drive by NSS Unit 180' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'സ്നേഹക്കൂട് — Small acts, big impact',
    description: 'Give what you can. Help NSS Unit 180 share kindness with people in need.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bank%20%284%29-Z5tL16iVORn3ocm3OQU3P6e7lFrerZ.png'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
