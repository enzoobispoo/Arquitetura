"use client"

import Image from 'next/image'
import { AnimatedSection } from '@/components/animated-section'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

export function AboutStory() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
      {/* Decorative Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={cn(
          "absolute top-0 left-[20%] w-[1px] h-full bg-border transition-all duration-[2s]",
          isInView ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
        )} style={{ transformOrigin: 'top' }} />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Images */}
          <div className="relative order-2 lg:order-1">
            <AnimatedSection animation="fade-up" className="relative">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/about-story-1.jpg"
                  alt="Nosso escritório"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Decorative Frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border border-primary/30 -z-10" />
            </AnimatedSection>

            {/* Floating Stats Card */}
            <AnimatedSection 
              animation="scale-in" 
              delay={400}
              className="absolute -bottom-12 -left-6 lg:left-auto lg:-right-12 bg-foreground text-background p-8 z-10"
            >
              <div className="flex items-end gap-2">
                <span className="text-5xl font-light font-[family-name:var(--font-display)]">15</span>
                <span className="text-lg pb-1">+</span>
              </div>
              <div className="text-xs tracking-[0.2em] uppercase text-background/60 mt-2">
                Anos de Experiência
              </div>
            </AnimatedSection>

            {/* Small Detail Image */}
            <AnimatedSection 
              animation="slide-left" 
              delay={300}
              className="absolute top-1/4 -right-8 w-32 h-40 hidden lg:block"
            >
              <Image
                src="/images/about-detail-2.jpg"
                alt="Detalhe"
                fill
                className="object-cover"
              />
            </AnimatedSection>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2 lg:pt-20">
            <AnimatedSection animation="fade-up">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1px] bg-primary" />
                <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
                  Nossa História
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <h2 className="text-3xl md:text-4xl font-light leading-tight font-[family-name:var(--font-display)]">
                Uma trajetória de
                <span className="text-primary"> excelência e dedicação</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
                A Center Plan nasceu da paixão por criar espaços que transformam a vida das pessoas. 
                Fundada em 2009, nossa empresa surgiu com a missão de simplificar processos 
                complexos e entregar projetos que superam expectativas.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Ao longo dos anos, desenvolvemos uma metodologia própria que une rigor técnico 
                à sensibilidade estética. Nossa equipe multidisciplinar domina desde a 
                concepção criativa até a regularização documental, oferecendo uma experiência 
                completa e sem complicações.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={400}>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Hoje, com mais de 200 projetos entregues e uma taxa de satisfação de 98%, 
                seguimos comprometidos com nosso propósito original: transformar sonhos 
                em espaços que inspiram.
              </p>
            </AnimatedSection>

            {/* Key Numbers */}
            <AnimatedSection animation="fade-up" delay={500}>
              <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-border">
                <div>
                  <div className="text-3xl font-light font-[family-name:var(--font-display)] text-primary">
                    200+
                  </div>
                  <div className="text-xs tracking-[0.1em] uppercase text-muted-foreground mt-2">
                    Projetos
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-light font-[family-name:var(--font-display)] text-primary">
                    98%
                  </div>
                  <div className="text-xs tracking-[0.1em] uppercase text-muted-foreground mt-2">
                    Satisfação
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-light font-[family-name:var(--font-display)] text-primary">
                    12
                  </div>
                  <div className="text-xs tracking-[0.1em] uppercase text-muted-foreground mt-2">
                    Especialistas
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
