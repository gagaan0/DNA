import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { AuthProvider } from '@/components/providers/auth-provider'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'GenomeAI — Visualize Your Career Like a Living Genome',
  description:
    'AI-powered career intelligence and skill mapping platform. Turn your GitHub, LinkedIn, resume and skills into a living DNA-style skill genome, gap analysis and personalized roadmap.',
  generator: 'v0.app',
  keywords: ['AI', 'career intelligence', 'skill mapping', 'skill genome', 'roadmap'],
}

export const viewport = {
  themeColor: '#0b0f1f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased bg-background text-foreground">
        <AuthProvider>{children}</AuthProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
