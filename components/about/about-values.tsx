"use client"

import { AnimatedSection } from '@/components/animated-section'
import { ArchitecturalLines } from '@/components/architectural-lines'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

const values = [
  {
    title: 'Excelência Técnica',
    description: 'Cada projeto é desenvolvido com rigor técnico impecável, garantindo viabilidade, segurança e conformidade com todas as normas.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full">
        <polygon points="30,5 55,45 5,45" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <line x1="30" y1="5" x2="30" y2="45" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" />
        <circle cx="30" cy="32" r="8" fill="none" stroke="currentColor" strokeWidth="0.5" />
      </svg>
    ),
  },
  {
    title: 'Sensibilidade Estética',
    description: 'Unimos funcionalidade e beleza em cada detalhe, criando espaços que emocionam e inspiram seus ocupantes.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full">
        <circle cx="30" cy="30" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="30" cy="30" r="15" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="30" cy="30" r="5" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <line x1="30" y1="0" x2="30" y2="60" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    title: 'Transparência',
    description: 'Mantemos comunicação clara e constante em todas as etapas, sem surpresas ou custos ocultos.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full">
        <rect x="10" y="10" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <rect x="20" y="20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 2" />
        <line x1="0" y1="30" x2="60" y2="30" stroke="currentColor" strokeWidth="0.3" />
        <line x1="30" y1="0" x2="30" y2="60" stroke="currentColor" strokeWidth="0.3" />
      </svg>
    ),
  },
  {
    title: 'Compromisso',
    description: 'Cumprimos prazos e honramos acordos. Nossa palavra é nosso contrato mais importante.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full">
        <circle cx="30" cy="30" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <line x1="30" y1="30" x2="30" y2="15" stroke="currentColor" strokeWidth="0.5" />
        <line x1="30" y1="30" x2="42" y2="35" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="30" cy="30" r="3" fill="currentColor" />
      </svg>
    ),
  },
]

export function AboutValues() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 bg-secondary overflow-hidden">
      {/* Background Pattern */}
      <ArchitecturalLines variant="blueprint" className="opacity-30" />

      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <AnimatedSection animation="fade-up">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
                Nossos Valores
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight font-[family-name:var(--font-display)]">
              Princípios que
              <span className="text-primary"> guiam nossa prática</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Nossa metodologia é fundamentada em valores que garantem a excelência 
              em cada projeto que desenvolvemos.
            </p>
          </AnimatedSection>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <AnimatedSection
              key={value.title}
              animation="fade-up"
              delay={300 + index * 100}
            >
              <div className={cn(
                "relative p-8 lg:p-12 bg-card border border-border group transition-all duration-500",
                "hover:border-primary/50"
              )}>
                {/* Icon */}
                <div className="w-20 h-20 text-primary/40 group-hover:text-primary/60 transition-colors duration-500">
                  {value.icon}
                </div>

                {/* Content */}
                <h3 className="mt-8 text-xl lg:text-2xl font-light font-[family-name:var(--font-display)] group-hover:text-primary transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {value.description}
                </p>

                {/* Corner Marks */}
                <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-border group-hover:border-primary/50 transition-colors duration-500" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-border group-hover:border-primary/50 transition-colors duration-500" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
