import type { Metadata } from 'next'
import { Inter, Noto_Sans_Georgian } from 'next/font/google'
import './globals.css'
import Cursor from '@/components/Cursor'
import Nav from '@/components/Nav'
import { LangProvider } from '@/contexts/LangContext'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const georgian = Noto_Sans_Georgian({
  subsets: ['georgian'],
  variable: '--font-georgian',
  weight: ['400', '500', '700'],
})

export const metadata: Metadata = {
  title: 'Badu Jgenti — Front-End Developer',
  description: 'Building high-performance cross-platform experiences at the intersection of design and engineering.',
  icons: {
    icon: [
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon.ico' },
    ],
    apple: '/favicon/apple-touch-icon.png',
    other: [
      { rel: 'manifest', url: '/favicon/site.webmanifest' },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${georgian.variable} dark`}>
      <body>
        <LangProvider>
          <Cursor />
          <Nav />
          {children}
        </LangProvider>
      </body>
    </html>
  )
}
