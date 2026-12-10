import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { createPageMetadata } from '@/lib/site-metadata'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  ...createPageMetadata({
    title: 'Akshat Raj — Software Engineer',
    description: "Explore Akshat Raj's software engineering portfolio, with projects in applied AI, backend systems, full-stack development and thoughtful product design.",
    pathname: '/',
  }),
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FCFCFA' },
    { media: '(prefers-color-scheme: dark)', color: '#121211' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background" data-scroll-behavior="smooth"><body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>{children}</body></html>
}
