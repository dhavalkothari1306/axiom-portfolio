import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import { CursorProvider } from '@/components/providers/CursorProvider'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { Nav } from '@/components/ui/Nav'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import { OWNER } from '@/lib/projects'

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const body = Inter({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(OWNER.site),
  title: `${OWNER.name} - Full-Stack Developer (AI/ML)`,
  description:
    'Full-stack developer (AI/ML) building production-grade web apps, APIs, and applied machine learning systems.',
  keywords: ['Full Stack Developer', 'AI/ML', 'React', 'Next.js', 'Node.js', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Docker'],
  authors: [{ name: OWNER.name }],
  openGraph: {
    title: `${OWNER.name} - Full-Stack Developer (AI/ML)`,
    description: 'Portfolio of production-grade full-stack and AI/ML projects.',
    type: 'website',
    url: OWNER.site,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${OWNER.name} - Full-Stack Developer (AI/ML)`,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${GeistMono.variable}`}>
      <body>
        <SmoothScrollProvider>
          <CursorProvider>
            <Nav />
            <ScrollProgress />
            {children}
          </CursorProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
