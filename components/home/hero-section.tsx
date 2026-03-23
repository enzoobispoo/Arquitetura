"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px) scale(1.1)`,
          transition: 'transform 0.3s ease-out',
        }}
      >
        <Image
          src="/images/hero-architecture.jpg"
          alt="Arquitetura moderna"
          fill
          className={cn(
            "object-cover transition-all duration-[2s]",
            isLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"
          )}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/60" />
      </div>

      {/* Architectural Grid Overlay */}
      <svg 
        className={cn(
          "absolute inset-0 w-full h-full pointer-events-none z-10 transition-opacity duration-[2s]",
          isLoaded ? "opacity-100" : "opacity-0"
        )}
        style={{ transitionDelay: '500ms' }}
      >
        <defs>
          <pattern id="hero-grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-foreground/5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      {/* Animated Architectural Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        {/* Vertical Lines */}
        <line
          x1="10%"
          y1="0"
          x2="10%"
          y2="100%"
          stroke="currentColor"
          strokeWidth="1"
          className={cn(
            "text-primary/20 transition-all duration-[2s]",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          style={{ transitionDelay: '800ms' }}
        />
        <line
          x1="90%"
          y1="0"
          x2="90%"
          y2="100%"
          stroke="currentColor"
          strokeWidth="1"
          className={cn(
            "text-primary/20 transition-all duration-[2s]",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          style={{ transitionDelay: '1000ms' }}
        />
        
        {/* Blueprint corner marks */}
        <g className={cn("transition-all duration-[1.5s]", isLoaded ? "opacity-100" : "opacity-0")} style={{ transitionDelay: '1200ms' }}>
          {/* Top left */}
          <line x1="8%" y1="12%" x2="15%" y2="12%" stroke="currentColor" strokeWidth="0.5" className="text-primary/40" />
          <line x1="8%" y1="12%" x2="8%" y2="20%" stroke="currentColor" strokeWidth="0.5" className="text-primary/40" />
          
          {/* Top right */}
          <line x1="85%" y1="12%" x2="92%" y2="12%" stroke="currentColor" strokeWidth="0.5" className="text-primary/40" />
          <line x1="92%" y1="12%" x2="92%" y2="20%" stroke="currentColor" strokeWidth="0.5" className="text-primary/40" />
          
          {/* Bottom left */}
          <line x1="8%" y1="88%" x2="15%" y2="88%" stroke="currentColor" strokeWidth="0.5" className="text-primary/40" />
          <line x1="8%" y1="80%" x2="8%" y2="88%" stroke="currentColor" strokeWidth="0.5" className="text-primary/40" />
          
          {/* Bottom right */}
          <line x1="85%" y1="88%" x2="92%" y2="88%" stroke="currentColor" strokeWidth="0.5" className="text-primary/40" />
          <line x1="92%" y1="80%" x2="92%" y2="88%" stroke="currentColor" strokeWidth="0.5" className="text-primary/40" />
        </g>
      </svg>

      {/* Content */}
      <div className="relative z-20 max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[80vh] py-32">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Tagline */}
            <div 
              className={cn(
                "flex items-center gap-4 transition-all duration-1000",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: '400ms' }}
            >
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
                Arquitetura & Gerenciamento
              </span>
            </div>

            {/* Main Headline */}
            <h1 
              className={cn(
                "text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.1] tracking-tight font-[family-name:var(--font-display)] transition-all duration-1000",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: '600ms' }}
            >
              <span className="block text-balance">Soluções completas em</span>
              <span className="block mt-2 text-primary">arquitetura</span>
              <span className="block text-balance">e regularização.</span>
            </h1>

            {/* Subheadline */}
            <p 
              className={cn(
                "text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed transition-all duration-1000",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: '800ms' }}
            >
              Transformamos processos complexos em soluções claras, elegantes e tecnicamente precisas.
            </p>

            {/* CTAs */}
            <div 
              className={cn(
                "flex flex-col sm:flex-row gap-4 pt-4 transition-all duration-1000",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: '1000ms' }}
            >
              <Link
                href="/contato"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background text-sm tracking-[0.15em] uppercase transition-all duration-500 hover:bg-primary group"
              >
                <span>Solicitar Orçamento</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <Link
                href="/projetos"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-foreground/20 text-foreground text-sm tracking-[0.15em] uppercase transition-all duration-500 hover:border-foreground hover:bg-foreground/5"
              >
                <span>Ver Projetos</span>
              </Link>
            </div>
          </div>

          {/* Right Side - Floating Elements */}
          <div className="hidden lg:block lg:col-span-5 relative h-[500px]">
            {/* Floating Card 1 */}
            <div 
              className={cn(
                "absolute top-0 right-0 w-64 h-80 bg-card/80 backdrop-blur-sm border border-border/50 p-6 transition-all duration-1000",
                isLoaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              )}
              style={{ 
                transitionDelay: '1200ms',
                transform: `translate(${mousePosition.x * -0.3}px, ${mousePosition.y * -0.3}px)`,
              }}
            >
              <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Expertise</div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary" />
                  <span className="text-sm">Projetos Residenciais</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary" />
                  <span className="text-sm">Projetos Comerciais</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary" />
                  <span className="text-sm">Regularização</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary" />
                  <span className="text-sm">Gerenciamento</span>
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <div 
              className={cn(
                "absolute bottom-12 left-0 bg-foreground text-background p-8 transition-all duration-1000",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              )}
              style={{ 
                transitionDelay: '1400ms',
                transform: `translate(${mousePosition.x * 0.2}px, ${mousePosition.y * 0.2}px)`,
              }}
            >
              <div className="flex items-end gap-2">
                <span className="text-5xl font-light font-[family-name:var(--font-display)]">15</span>
                <span className="text-lg pb-1">+</span>
              </div>
              <div className="text-xs tracking-[0.2em] uppercase text-background/60 mt-2">
                Anos de Experiência
              </div>
            </div>

            {/* Blueprint Sketch Element */}
            <svg 
              className={cn(
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 transition-all duration-[2s]",
                isLoaded ? "opacity-30" : "opacity-0"
              )}
              style={{ transitionDelay: '1600ms' }}
              viewBox="0 0 200 200"
            >
              <rect x="40" y="40" width="120" height="120" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
              <rect x="60" y="60" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
              <line x1="0" y1="100" x2="200" y2="100" stroke="currentColor" strokeWidth="0.3" className="text-primary" strokeDasharray="4 4" />
              <line x1="100" y1="0" x2="100" y2="200" stroke="currentColor" strokeWidth="0.3" className="text-primary" strokeDasharray="4 4" />
              <circle cx="100" cy="100" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
            </svg>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className={cn(
          "absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 transition-all duration-1000",
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{ transitionDelay: '1800ms' }}
      >
        <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">Explore</span>
        <ChevronDown className="w-5 h-5 text-muted-foreground animate-bounce" />
      </div>
    </section>
  )
}
