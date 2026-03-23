"use client"

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, FileCheck, Ruler, Home, Building2, Layers, Settings, Split, Trash2, Expand, Shrink } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

const services = [
  {
    id: 'aprovacao',
    icon: FileCheck,
    title: 'Aprovação de Projetos',
    description: 'Conduzimos todo o processo de aprovação junto aos órgãos competentes, garantindo conformidade técnica e agilidade na obtenção de alvarás e licenças.',
    features: [
      'Análise de viabilidade',
      'Elaboração de projetos técnicos',
      'Protocolo e acompanhamento',
      'Obtenção de alvarás',
    ],
    image: '/images/service-aprovacao.jpg',
  },
  {
    id: 'regularizacao',
    icon: Ruler,
    title: 'Regularização de Imóveis',
    description: 'Regularizamos construções existentes, obtendo toda a documentação necessária para a legalização completa do seu imóvel.',
    features: [
      'Levantamento cadastral',
      'Projeto as-built',
      'Habite-se e averbação',
      'Certidões e registros',
    ],
    image: '/images/service-regularizacao.jpg',
  },
  {
    id: 'residencial',
    icon: Home,
    title: 'Projetos Residenciais',
    description: 'Desenvolvemos projetos residenciais únicos, do conceito à execução, com foco em funcionalidade, estética e valorização do seu investimento.',
    features: [
      'Casas e apartamentos',
      'Design de interiores',
      'Paisagismo',
      'Projetos complementares',
    ],
    image: '/images/service-residencial.jpg',
  },
  {
    id: 'comercial',
    icon: Building2,
    title: 'Projetos Comerciais',
    description: 'Criamos espaços comerciais que potencializam negócios, unindo design estratégico, fluxos funcionais e viabilidade técnica.',
    features: [
      'Lojas e escritórios',
      'Restaurantes e cafés',
      'Clínicas e consultórios',
      'Espaços corporativos',
    ],
    image: '/images/service-comercial.jpg',
  },
  {
    id: 'reformas',
    icon: Layers,
    title: 'Reformas e Ampliações',
    description: 'Transformamos espaços existentes com soluções inteligentes de reforma, ampliação e modernização, preservando o que é essencial.',
    features: [
      'Reforma completa',
      'Ampliação de área',
      'Retrofit',
      'Modernização',
    ],
    image: '/images/service-reformas.jpg',
  },
  {
    id: 'demolicoes',
    icon: Trash2,
    title: 'Demolições',
    description: 'Gerenciamos processos de demolição com segurança, desde a aprovação junto aos órgãos até a execução e destinação de resíduos.',
    features: [
      'Projeto de demolição',
      'Aprovação legal',
      'Execução segura',
      'Gestão de resíduos',
    ],
    image: '/images/service-demolicoes.jpg',
  },
  {
    id: 'desdobro',
    icon: Split,
    title: 'Desdobro e Unificação',
    description: 'Realizamos processos de desdobro e unificação de lotes, com toda a documentação técnica e legal necessária.',
    features: [
      'Análise de viabilidade',
      'Projeto de desmembramento',
      'Aprovação municipal',
      'Registro cartorial',
    ],
    image: '/images/service-desdobro.jpg',
  },
  {
    id: 'gerenciamento',
    icon: Settings,
    title: 'Gerenciamento de Projetos',
    description: 'Coordenamos todas as etapas do projeto, assegurando cumprimento de prazos, qualidade e otimização de recursos.',
    features: [
      'Coordenação de equipes',
      'Controle de cronograma',
      'Gestão de custos',
      'Controle de qualidade',
    ],
    image: '/images/service-gerenciamento.jpg',
  },
]

export function ServicesList() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Services */}
        <div className="space-y-32">
          {services.map((service, index) => (
            <ServiceItem 
              key={service.id} 
              service={service} 
              index={index}
              reversed={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

interface ServiceItemProps {
  service: typeof services[0]
  index: number
  reversed: boolean
}

function ServiceItem({ service, index, reversed }: ServiceItemProps) {
  const { ref, isInView } = useInView({ threshold: 0.2 })

  return (
    <div 
      ref={ref}
      id={service.id}
      className={cn(
        "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center",
        reversed && "lg:[direction:rtl] lg:[&>*]:[direction:ltr]"
      )}
    >
      {/* Image */}
      <AnimatedSection animation={reversed ? "slide-right" : "slide-left"}>
        <div className="relative aspect-[4/3] overflow-hidden group">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
          
          {/* Service Number */}
          <div className="absolute top-6 left-6 text-background">
            <span className="text-6xl font-light font-[family-name:var(--font-display)] opacity-50">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Corner Marks */}
          <div className="absolute inset-4 pointer-events-none">
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-background/30" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-background/30" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-background/30" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-background/30" />
          </div>
        </div>
      </AnimatedSection>

      {/* Content */}
      <div className="space-y-6">
        <AnimatedSection animation="fade-up" delay={200}>
          <div className={cn(
            "w-16 h-16 flex items-center justify-center border border-border",
            "bg-card"
          )}>
            <service.icon className="w-7 h-7 text-primary" />
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={300}>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light font-[family-name:var(--font-display)]">
            {service.title}
          </h2>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={400}>
          <p className="text-muted-foreground leading-relaxed text-lg">
            {service.description}
          </p>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={500}>
          <ul className="grid grid-cols-2 gap-3 pt-4">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-primary flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={600}>
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 mt-4 text-foreground text-sm tracking-[0.15em] uppercase group"
          >
            <span className="border-b border-foreground/20 pb-1 transition-all duration-300 group-hover:border-foreground">
              Solicitar orçamento
            </span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </AnimatedSection>
      </div>
    </div>
  )
}
