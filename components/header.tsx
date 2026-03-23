"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useSmoothScroll } from './smooth-scroll-provider'

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/projetos', label: 'Projetos' },
  { href: '/contato', label: 'Contato' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [isAtTop, setIsAtTop] = useState(true)
  const pathname = usePathname()
  const { scrollY, scrollDirection } = useSmoothScroll()

  useEffect(() => {
    setIsAtTop(scrollY < 50)
    
    if (scrollY > 100) {
      setIsVisible(scrollDirection === 'up')
    } else {
      setIsVisible(true)
    }
  }, [scrollY, scrollDirection])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
          isVisible ? "translate-y-0" : "-translate-y-full",
          isAtTop 
            ? "bg-transparent" 
            : "bg-background/90 backdrop-blur-md border-b border-border/50"
        )}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <nav className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link 
              href="/" 
              className="relative z-10 group"
            >
              <div className="flex flex-col">
                <span className="text-xl lg:text-2xl font-light tracking-[0.2em] text-foreground font-[family-name:var(--font-display)]">
                  CENTER PLAN
                </span>
                <span className="text-[10px] lg:text-xs tracking-[0.3em] text-muted-foreground uppercase">
                  Arquitetura
                </span>
              </div>
              <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-500 group-hover:w-full" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-12">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-sm tracking-[0.15em] uppercase transition-colors duration-300",
                    pathname === link.href 
                      ? "text-foreground" 
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <span className="absolute -bottom-2 left-0 right-0 h-[1px] bg-primary" />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <Link
              href="/contato"
              className="hidden lg:flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm tracking-[0.1em] uppercase transition-all duration-300 hover:bg-primary group"
            >
              <span>Solicitar Orçamento</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden relative z-10 p-2"
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              <div className="relative w-6 h-6">
                <span
                  className={cn(
                    "absolute left-0 w-6 h-[1px] bg-foreground transition-all duration-300",
                    isMenuOpen ? "top-3 rotate-45" : "top-1"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-3 w-6 h-[1px] bg-foreground transition-all duration-300",
                    isMenuOpen ? "opacity-0" : "opacity-100"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 w-6 h-[1px] bg-foreground transition-all duration-300",
                    isMenuOpen ? "top-3 -rotate-45" : "top-5"
                  )}
                />
              </div>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-500",
          isMenuOpen 
            ? "opacity-100 pointer-events-auto" 
            : "opacity-0 pointer-events-none"
        )}
      >
        {/* Background */}
        <div className="absolute inset-0 bg-background" />
        
        {/* Architectural Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none">
          <line x1="20%" y1="0" x2="20%" y2="100%" stroke="currentColor" strokeWidth="0.5" className={cn(isMenuOpen && "animate-draw-line")} />
          <line x1="80%" y1="0" x2="80%" y2="100%" stroke="currentColor" strokeWidth="0.5" className={cn(isMenuOpen && "animate-draw-line")} style={{ animationDelay: '0.2s' }} />
          <line x1="0" y1="30%" x2="100%" y2="30%" stroke="currentColor" strokeWidth="0.5" className={cn(isMenuOpen && "animate-draw-line")} style={{ animationDelay: '0.4s' }} />
          <line x1="0" y1="70%" x2="100%" y2="70%" stroke="currentColor" strokeWidth="0.5" className={cn(isMenuOpen && "animate-draw-line")} style={{ animationDelay: '0.6s' }} />
        </svg>

        {/* Navigation Links */}
        <nav className="relative h-full flex flex-col items-center justify-center gap-8 px-6">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-3xl md:text-4xl font-light tracking-[0.2em] uppercase transition-all duration-300 font-[family-name:var(--font-display)]",
                pathname === link.href 
                  ? "text-primary" 
                  : "text-foreground hover:text-primary",
                isMenuOpen ? "animate-fade-up" : "opacity-0"
              )}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {link.label}
            </Link>
          ))}
          
          <Link
            href="/contato"
            className={cn(
              "mt-8 px-8 py-4 border border-foreground text-foreground text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:bg-foreground hover:text-background",
              isMenuOpen ? "animate-fade-up" : "opacity-0"
            )}
            style={{ animationDelay: '0.5s' }}
          >
            Solicitar Orçamento
          </Link>
        </nav>

        {/* Contact Info */}
        <div className={cn(
          "absolute bottom-12 left-6 right-6 flex flex-col gap-2 text-sm text-muted-foreground",
          isMenuOpen ? "animate-fade-up" : "opacity-0"
        )}
        style={{ animationDelay: '0.7s' }}
        >
          <a href="tel:+5511999999999" className="hover:text-foreground transition-colors">
            +55 11 99999-9999
          </a>
          <a href="mailto:contato@centerplan.com.br" className="hover:text-foreground transition-colors">
            contato@centerplan.com.br
          </a>
        </div>
      </div>
    </>
  )
}
