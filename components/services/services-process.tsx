"use client"

import { AnimatedSection } from '@/components/animated-section'
import { ArchitecturalLines } from '@/components/architectural-lines'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

const steps = [
  {
    number: '01',
    title: 'Consulta Inicial',
    description: 'Reunião para entender suas necessidades, objetivos e restrições do projeto.',
  },
  {
    number: '02',
    title: 'Análise e Proposta',
    description: 'Estudo de viabilidade técnica e apresentação de proposta comercial detalhada.',
  },
  {
    number: '03',
    title: 'Desenvolvimento',
    description: 'Elaboração do projeto com acompanhamento e validações em cada etapa.',
  },
  {
    number: '04',
    title: 'Aprovação',
    description: 'Protocolo e acompanhamento junto aos órgãos competentes.',
  },
  {
    number: '05',
    title: 'Entrega',
    description: 'Entrega da documentação completa e suporte pós-projeto.',
  },
]

export function ServicesProcess() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 bg-secondary overflow-hidden">
      {/* Background Pattern */}
      <ArchitecturalLines variant="blueprint" className="opacity-30" />

      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <AnimatedSection animation="fade-up">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
                Como Trabalhamos
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight font-[family-name:var(--font-display)]">
              Um processo
              <span className="text-primary"> transparente</span> e eficiente
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Nossa metodologia garante clareza, previsibilidade e excelência 
              em todas as etapas do projeto.
            </p>
          </AnimatedSection>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Connecting Line */}
          <div className={cn(
            "absolute top-[40px] left-0 right-0 h-[1px] bg-border hidden lg:block",
            "transition-all duration-[2s]",
            isInView ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          )} style={{ transformOrigin: 'left' }} />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <AnimatedSection
                key={step.number}
                animation="fade-up"
                delay={300 + index * 100}
              >
                <div className="relative group">
                  {/* Number Circle */}
                  <div className={cn(
                    "relative w-20 h-20 mx-auto lg:mx-0 rounded-full border-2 border-border bg-card flex items-center justify-center mb-6",
                    "transition-all duration-500 group-hover:border-primary group-hover:bg-primary/5"
                  )}>
                    <span className="text-xl font-light font-[family-name:var(--font-display)] text-muted-foreground group-hover:text-primary transition-colors duration-300">
                      {step.number}
                    </span>
                    
                    {/* Connection Dot */}
                    <div className={cn(
                      "absolute -top-[2px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-border hidden lg:block",
                      "group-hover:bg-primary transition-colors duration-300"
                    )} />
                  </div>

                  {/* Content */}
                  <div className="text-center lg:text-left">
                    <h3 className="text-lg font-light font-[family-name:var(--font-display)] mb-2 group-hover:text-primary transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
