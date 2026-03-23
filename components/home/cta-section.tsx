"use client"

import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

export function CTASection() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cta-background.jpg"
          alt="Arquitetura"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/80" />
      </div>

      {/* Blueprint Pattern Overlay */}
      <div className="absolute inset-0 z-10 opacity-10">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="cta-pattern" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-background" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-pattern)" />
        </svg>
      </div>

      {/* Animated Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        <line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="currentColor"
          strokeWidth="0.5"
          className={cn(
            "text-background/20 transition-all duration-[2s]",
            isInView ? "opacity-100" : "opacity-0"
          )}
        />
        <line
          x1="25%"
          y1="0"
          x2="25%"
          y2="100%"
          stroke="currentColor"
          strokeWidth="0.5"
          className={cn(
            "text-background/10 transition-all duration-[2s] delay-300",
            isInView ? "opacity-100" : "opacity-0"
          )}
        />
        <line
          x1="75%"
          y1="0"
          x2="75%"
          y2="100%"
          stroke="currentColor"
          strokeWidth="0.5"
          className={cn(
            "text-background/10 transition-all duration-[2s] delay-500",
            isInView ? "opacity-100" : "opacity-0"
          )}
        />
      </svg>

      <div className="relative z-20 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center text-background">
          <AnimatedSection animation="fade-up">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs tracking-[0.4em] uppercase text-background/60">
                Vamos Conversar
              </span>
              <div className="w-12 h-[1px] bg-primary" />
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-light leading-tight font-[family-name:var(--font-display)]">
              Pronto para transformar
              <span className="block text-primary mt-2">seu projeto em realidade?</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="mt-8 text-lg md:text-xl text-background/70 leading-relaxed max-w-2xl mx-auto">
              Entre em contato conosco e descubra como podemos ajudar a materializar 
              sua visão com excelência técnica e sensibilidade estética.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 px-10 py-5 bg-background text-foreground text-sm tracking-[0.15em] uppercase transition-all duration-500 hover:bg-primary hover:text-background group"
              >
                <span>Solicitar Orçamento</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
              <Link
                href="/projetos"
                className="inline-flex items-center gap-2 px-10 py-5 border border-background/30 text-background text-sm tracking-[0.15em] uppercase transition-all duration-500 hover:border-background hover:bg-background/10"
              >
                <span>Ver Projetos</span>
              </Link>
            </div>
          </AnimatedSection>

          {/* Contact Info */}
          <AnimatedSection animation="fade-up" delay={400}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-16 pt-12 border-t border-background/10">
              <a
                href="tel:+5511999999999"
                className="text-background/60 hover:text-background transition-colors duration-300"
              >
                +55 11 99999-9999
              </a>
              <span className="hidden sm:block text-background/30">|</span>
              <a
                href="mailto:contato@centerplan.com.br"
                className="text-background/60 hover:text-background transition-colors duration-300"
              >
                contato@centerplan.com.br
              </a>
              <span className="hidden sm:block text-background/30">|</span>
              <span className="text-background/60">
                São Paulo, SP
              </span>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className={cn(
        "absolute bottom-8 left-8 text-background/10 transition-all duration-1000 delay-500",
        isInView ? "opacity-100" : "opacity-0"
      )}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          <rect x="10" y="10" width="100" height="100" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <rect x="30" y="30" width="60" height="60" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <line x1="60" y1="0" x2="60" y2="120" stroke="currentColor" strokeWidth="0.3" strokeDasharray="4 4" />
          <line x1="0" y1="60" x2="120" y2="60" stroke="currentColor" strokeWidth="0.3" strokeDasharray="4 4" />
        </svg>
      </div>

      <div className={cn(
        "absolute top-8 right-8 text-background/10 transition-all duration-1000 delay-700",
        isInView ? "opacity-100" : "opacity-0"
      )}>
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="40" cy="40" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <line x1="40" y1="0" x2="40" y2="80" stroke="currentColor" strokeWidth="0.3" />
          <line x1="0" y1="40" x2="80" y2="40" stroke="currentColor" strokeWidth="0.3" />
        </svg>
      </div>
    </section>
  )
}
