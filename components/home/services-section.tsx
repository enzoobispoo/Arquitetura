"use client"

import Link from 'next/link'
import { ArrowUpRight, Building2, FileCheck, Home, Ruler, Settings, Layers } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'
import { ArchitecturalLines } from '@/components/architectural-lines'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

const services = [
  {
    icon: FileCheck,
    title: 'Aprovação de Projetos',
    description: 'Conduzimos todo o processo de aprovação junto aos órgãos competentes, garantindo conformidade e agilidade.',
    href: '/servicos#aprovacao',
  },
  {
    icon: Ruler,
    title: 'Regularização de Imóveis',
    description: 'Regularizamos construções existentes, obtendo toda documentação necessária para a legalização completa.',
    href: '/servicos#regularizacao',
  },
  {
    icon: Home,
    title: 'Projetos Residenciais',
    description: 'Desenvolvemos projetos residenciais únicos, do conceito à execução, com foco em funcionalidade e estética.',
    href: '/servicos#residencial',
  },
  {
    icon: Building2,
    title: 'Projetos Comerciais',
    description: 'Criamos espaços comerciais que potencializam negócios, unindo design estratégico e viabilidade técnica.',
    href: '/servicos#comercial',
  },
  {
    icon: Layers,
    title: 'Reformas e Ampliações',
    description: 'Transformamos espaços existentes com soluções inteligentes de reforma, ampliação e modernização.',
    href: '/servicos#reformas',
  },
  {
    icon: Settings,
    title: 'Gerenciamento de Projetos',
    description: 'Coordenamos todas as etapas do projeto, assegurando prazos, qualidade e otimização de recursos.',
    href: '/servicos#gerenciamento',
  },
]

export function ServicesSection() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 bg-secondary overflow-hidden">
      {/* Background Pattern */}
      <ArchitecturalLines variant="blueprint" className="opacity-50" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <AnimatedSection animation="fade-up">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
                Nossos Serviços
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight font-[family-name:var(--font-display)]">
              Soluções completas para
              <span className="text-primary"> cada etapa</span> do seu projeto
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Do conceito à regularização, oferecemos expertise técnica e acompanhamento 
              dedicado em todas as fases do processo construtivo.
            </p>
          </AnimatedSection>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {services.map((service, index) => (
            <AnimatedSection
              key={service.title}
              animation="fade-up"
              delay={index * 100}
              className="bg-secondary"
            >
              <Link
                href={service.href}
                className="block p-8 lg:p-10 h-full group transition-all duration-500 hover:bg-card"
              >
                {/* Icon */}
                <div className={cn(
                  "w-14 h-14 flex items-center justify-center border border-border transition-all duration-500",
                  "group-hover:border-primary group-hover:bg-primary/5"
                )}>
                  <service.icon className="w-6 h-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="mt-6 text-xl font-light font-[family-name:var(--font-display)] group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed text-sm">
                  {service.description}
                </p>

                {/* Arrow */}
                <div className="mt-6 flex items-center gap-2 text-sm tracking-[0.1em] uppercase text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  <span>Saiba mais</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                {/* Bottom Line */}
                <div className="mt-6 h-[1px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />
              </Link>
            </AnimatedSection>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection animation="fade-up" delay={600} className="mt-16 text-center">
          <Link
            href="/servicos"
            className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background text-sm tracking-[0.15em] uppercase transition-all duration-500 hover:bg-primary group"
          >
            <span>Ver Todos os Serviços</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  )
}
