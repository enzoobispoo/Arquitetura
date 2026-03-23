"use client"

import Link from 'next/link'
import { ArrowUpRight, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

const footerLinks = {
  navegacao: [
    { href: '/', label: 'Início' },
    { href: '/sobre', label: 'Sobre' },
    { href: '/servicos', label: 'Serviços' },
    { href: '/projetos', label: 'Projetos' },
    { href: '/contato', label: 'Contato' },
  ],
  servicos: [
    { href: '/servicos#aprovacao', label: 'Aprovação de Projetos' },
    { href: '/servicos#regularizacao', label: 'Regularização' },
    { href: '/servicos#residencial', label: 'Projetos Residenciais' },
    { href: '/servicos#comercial', label: 'Projetos Comerciais' },
    { href: '/servicos#gerenciamento', label: 'Gerenciamento' },
  ],
}

export function Footer() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <footer ref={ref} className="relative bg-foreground text-background overflow-hidden">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="footer-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-grid)" />
        </svg>
      </div>

      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-background/30 to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
            {/* Brand Column */}
            <div className={cn(
              "lg:col-span-5 transition-all duration-700",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}>
              <Link href="/" className="inline-block">
                <div className="flex flex-col">
                  <span className="text-3xl lg:text-4xl font-light tracking-[0.2em] font-[family-name:var(--font-display)]">
                    CENTER PLAN
                  </span>
                  <span className="text-xs tracking-[0.4em] text-background/60 uppercase mt-1">
                    Arquitetura e Gerenciamento
                  </span>
                </div>
              </Link>

              <p className="mt-8 text-background/70 leading-relaxed max-w-md">
                Transformamos processos complexos em soluções claras, elegantes e tecnicamente precisas. 
                Cada projeto é uma oportunidade de criar espaços que inspiram.
              </p>

              {/* Social Links */}
              <div className="flex gap-4 mt-8">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 border border-background/20 flex items-center justify-center transition-all duration-300 hover:bg-background hover:text-foreground"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 border border-background/20 flex items-center justify-center transition-all duration-300 hover:bg-background hover:text-foreground"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div className={cn(
              "lg:col-span-2 transition-all duration-700 delay-100",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}>
              <h4 className="text-xs tracking-[0.3em] uppercase text-background/40 mb-6">
                Navegação
              </h4>
              <ul className="space-y-4">
                {footerLinks.navegacao.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-background/70 hover:text-background transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div className={cn(
              "lg:col-span-2 transition-all duration-700 delay-200",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}>
              <h4 className="text-xs tracking-[0.3em] uppercase text-background/40 mb-6">
                Serviços
              </h4>
              <ul className="space-y-4">
                {footerLinks.servicos.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-background/70 hover:text-background transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className={cn(
              "lg:col-span-3 transition-all duration-700 delay-300",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}>
              <h4 className="text-xs tracking-[0.3em] uppercase text-background/40 mb-6">
                Contato
              </h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="tel:+5511999999999"
                    className="flex items-center gap-3 text-background/70 hover:text-background transition-colors duration-300"
                  >
                    <Phone className="w-4 h-4" />
                    <span>+55 11 99999-9999</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contato@centerplan.com.br"
                    className="flex items-center gap-3 text-background/70 hover:text-background transition-colors duration-300"
                  >
                    <Mail className="w-4 h-4" />
                    <span>contato@centerplan.com.br</span>
                  </a>
                </li>
                <li className="flex items-start gap-3 text-background/70">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>
                    Av. Paulista, 1000<br />
                    São Paulo, SP - Brasil
                  </span>
                </li>
              </ul>

              {/* CTA */}
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-background text-foreground text-sm tracking-[0.1em] uppercase transition-all duration-300 hover:bg-primary hover:text-background group"
              >
                <span>Fale Conosco</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-background/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <p className="text-sm text-background/40">
              © {new Date().getFullYear()} Center Plan Arquitetura. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm text-background/40">
              <Link href="/privacidade" className="hover:text-background transition-colors">
                Política de Privacidade
              </Link>
              <Link href="/termos" className="hover:text-background transition-colors">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Large Decorative Text */}
      <div className={cn(
        "absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none transition-all duration-1000 delay-500",
        isInView ? "opacity-[0.03]" : "opacity-0"
      )}>
        <span className="block text-[20vw] font-light tracking-[0.1em] leading-none whitespace-nowrap font-[family-name:var(--font-display)] translate-y-1/3">
          CENTER PLAN
        </span>
      </div>
    </footer>
  )
}
