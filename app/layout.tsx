import type { Metadata, Viewport } from 'next'
import { Poppins, Lora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider'

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans'
});

const lora = Lora({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display'
});

export const metadata: Metadata = {
  title: 'Center Plan | Arquitetura e Gerenciamento de Projetos',
  description: 'Soluções completas em arquitetura, projetos e regularização de imóveis. Transformamos processos complexos em soluções claras, elegantes e tecnicamente precisas.',
  keywords: ['arquitetura', 'projetos', 'regularização', 'imóveis', 'gerenciamento', 'São Paulo'],
  authors: [{ name: 'Center Plan Arquitetura' }],
  openGraph: {
    title: 'Center Plan | Arquitetura e Gerenciamento de Projetos',
    description: 'Soluções completas em arquitetura, projetos e regularização de imóveis.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#5B7A9D',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${lora.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">
        <SmoothScrollProvider>
          <Header />
          <main>
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
        <Analytics />
      </body>
    </html>
  )
}
