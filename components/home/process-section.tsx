"use client"

import { AnimatedSection } from '@/components/animated-section'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

const steps = [
  {
    number: '01',
    title: 'Conceito',
    description: 'Entendemos suas necessidades, analisamos o terreno e desenvolvemos o conceito inicial do projeto.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full">
        <circle cx="30" cy="30" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="30" cy="30" r="15" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <line x1="30" y1="0" x2="30" y2="60" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" />
        <line x1="0" y1="30" x2="60" y2="30" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Projeto',
    description: 'Desenvolvemos todos os detalhes técnicos, plantas, cortes e especificações necessárias.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full">
        <rect x="10" y="10" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <rect x="20" y="20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <line x1="10" y1="10" x2="20" y2="20" stroke="currentColor" strokeWidth="0.3" />
        <line x1="50" y1="10" x2="40" y2="20" stroke="currentColor" strokeWidth="0.3" />
        <line x1="10" y1="50" x2="20" y2="40" stroke="currentColor" strokeWidth="0.3" />
        <line x1="50" y1="50" x2="40" y2="40" stroke="currentColor" strokeWidth="0.3" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Aprovação',
    description: 'Cuidamos de toda a documentação e acompanhamento junto aos órgãos competentes.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full">
        <rect x="15" y="5" width="30" height="50" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <line x1="20" y1="15" x2="40" y2="15" stroke="currentColor" strokeWidth="0.3" />
        <line x1="20" y1="22" x2="40" y2="22" stroke="currentColor" strokeWidth="0.3" />
        <line x1="20" y1="29" x2="35" y2="29" stroke="currentColor" strokeWidth="0.3" />
        <polyline points="22,38 27,43 38,32" fill="none" stroke="currentColor" strokeWidth="0.5" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Execução',
    description: 'Gerenciamos e acompanhamos todas as etapas da obra até a entrega final.',
    icon: (
      <svg viewBox="0 0 60 60" className="w-full h-full">
        <polygon points="30,5 55,20 55,50 30,55 5,50 5,20" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <line x1="30" y1="5" x2="30" y2="55" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" />
        <line x1="5" y1="20" x2="55" y2="20" stroke="currentColor" strokeWidth="0.3" />
        <line x1="5" y1="35" x2="55" y2="35" stroke="currentColor" strokeWidth="0.3" />
      </svg>
    ),
  },
]

export function ProcessSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 bg-foreground text-background overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="process-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#process-grid)" />
        </svg>
      </div>

      {/* Decorative Lines */}
      <div className={cn(
        "absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-background/20 to-transparent transition-opacity duration-1000",
        isInView ? "opacity-100" : "opacity-0"
      )} />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <AnimatedSection animation="fade-up">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs tracking-[0.4em] uppercase text-background/60">
                Nosso Processo
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight font-[family-name:var(--font-display)]">
              Do conceito à
              <span className="text-primary"> materialização</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="mt-6 text-lg text-background/70 leading-relaxed">
              Um processo transparente e colaborativo que transforma suas ideias em espaços 
              que superam expectativas.
            </p>
          </AnimatedSection>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className={cn(
            "absolute top-[60px] left-0 right-0 h-[1px] bg-background/10 hidden lg:block transition-all duration-1000",
            isInView ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          )} style={{ transformOrigin: 'left' }} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <AnimatedSection
                key={step.number}
                animation="fade-up"
                delay={300 + index * 150}
              >
                <div className="relative group">
                  {/* Step Number & Icon */}
                  <div className="relative mb-8">
                    <div className={cn(
                      "w-[120px] h-[120px] mx-auto lg:mx-0 text-primary/40 transition-all duration-500",
                      "group-hover:text-primary/60"
                    )}>
                      {step.icon}
                    </div>
                    <div className="absolute top-1/2 left-1/2 lg:left-[60px] -translate-x-1/2 -translate-y-1/2">
                      <span className="text-4xl font-light font-[family-name:var(--font-display)] text-background/20 group-hover:text-background/40 transition-colors duration-500">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center lg:text-left">
                    <h3 className="text-xl font-light font-[family-name:var(--font-display)] mb-3 group-hover:text-primary transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-background/60 leading-relaxed text-sm">
                      {step.description}
                    </p>
                  </div>

                  {/* Connection Dot */}
                  <div className={cn(
                    "hidden lg:block absolute top-[60px] left-[60px] w-3 h-3 rounded-full border border-background/30 bg-foreground transition-all duration-500",
                    "group-hover:border-primary group-hover:bg-primary"
                  )} />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
