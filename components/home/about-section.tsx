"use client"

import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

export function AboutSection() {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={cn(
          "absolute top-0 left-[15%] w-[1px] h-full bg-border transition-all duration-[2s]",
          isInView ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
        )} style={{ transformOrigin: 'top' }} />
        <div className={cn(
          "absolute top-0 right-[15%] w-[1px] h-full bg-border transition-all duration-[2s] delay-300",
          isInView ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
        )} style={{ transformOrigin: 'top' }} />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Left Content */}
          <div className="lg:col-span-5 space-y-8">
            <AnimatedSection animation="fade-up">
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-primary" />
                <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
                  Sobre Nós
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight font-[family-name:var(--font-display)]">
                Arquitetura com
                <span className="block text-primary">propósito e precisão</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A Center Plan nasceu da paixão por transformar espaços e simplificar processos. 
                Com mais de 15 anos de experiência, unimos excelência técnica e sensibilidade 
                estética para entregar projetos que superam expectativas.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <p className="text-muted-foreground leading-relaxed">
                Nossa equipe multidisciplinar domina desde a concepção criativa até a 
                regularização documental, oferecendo uma experiência completa e sem 
                complicações para nossos clientes.
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={400}>
              <Link
                href="/sobre"
                className="inline-flex items-center gap-2 text-foreground text-sm tracking-[0.15em] uppercase group"
              >
                <span className="border-b border-foreground/20 pb-1 transition-all duration-300 group-hover:border-foreground">
                  Conheça nossa história
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </AnimatedSection>
          </div>

          {/* Right Images */}
          <div className="lg:col-span-7 relative">
            <div className="relative grid grid-cols-12 gap-4">
              {/* Main Image */}
              <AnimatedSection 
                animation="slide-right" 
                delay={200}
                className="col-span-8 relative aspect-[4/5]"
              >
                <div className="relative w-full h-full overflow-hidden">
                  <Image
                    src="/images/about-architecture.jpg"
                    alt="Projeto arquitetônico"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
                </div>
                {/* Decorative Frame */}
                <div className="absolute -top-4 -left-4 w-full h-full border border-primary/30 -z-10" />
              </AnimatedSection>

              {/* Secondary Image */}
              <AnimatedSection 
                animation="fade-up" 
                delay={400}
                className="col-span-6 col-start-6 relative aspect-[3/4] -mt-32 lg:-mt-48"
              >
                <div className="relative w-full h-full overflow-hidden bg-secondary">
                  <Image
                    src="/images/about-detail.jpg"
                    alt="Detalhe arquitetônico"
                    fill
                    className="object-cover"
                  />
                </div>
              </AnimatedSection>

              {/* Stats Overlay */}
              <AnimatedSection 
                animation="scale-in" 
                delay={600}
                className="absolute -bottom-8 left-8 bg-card border border-border p-6 shadow-xl"
              >
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-3xl lg:text-4xl font-light font-[family-name:var(--font-display)] text-primary">
                      200+
                    </div>
                    <div className="text-xs tracking-[0.15em] uppercase text-muted-foreground mt-1">
                      Projetos Entregues
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl lg:text-4xl font-light font-[family-name:var(--font-display)] text-primary">
                      98%
                    </div>
                    <div className="text-xs tracking-[0.15em] uppercase text-muted-foreground mt-1">
                      Clientes Satisfeitos
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
