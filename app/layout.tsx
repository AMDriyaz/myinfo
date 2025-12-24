import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Mohamed Riyaz A - Frontend Developer | Portfolio',
  description: 'Frontend Developer skilled in HTML, CSS, JavaScript, React, and Next.js. I build responsive and user-friendly web applications.',
  keywords: 'Frontend Developer, Web Developer, React, Next.js, JavaScript, Portfolio',
  authors: [{ name: 'Mohamed Riyaz A' }],
  openGraph: {
    title: 'Mohamed Riyaz A - Frontend Developer',
    description: 'Frontend Developer skilled in HTML, CSS, JavaScript, React, and Next.js',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}


