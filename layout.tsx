import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  display: 'swap',
})

const title = 'FRESHHEADS — барбершоп у Хмельницькому | Чоловічі стрижки та догляд'
const description =
  'FRESHHEADS — барбершоп у Хмельницькому на вул. Зарічанській, 11Б. Чоловічі та дитячі стрижки, фейд, стрижка й оформлення бороди, камуфлювання сивини. Онлайн-запис.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title,
  description,
  keywords: ['барбершоп Хмельницький', 'чоловіча стрижка', 'стрижка бороди', 'фейд', 'FRESHHEADS'],
  openGraph: {
    type: 'website',
    locale: 'uk_UA',
    siteName: 'FRESHHEADS',
    title,
    description,
    images: [{ url: '/images/hero.png', width: 1344, height: 756, alt: 'Інтер’єр барбершопу' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/hero.png'],
  },
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = {
  themeColor: '#080808',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uk" className={`${cormorant.variable} ${manrope.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
