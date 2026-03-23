"use client"

import Image from 'next/image'
import { Linkedin, Mail } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

const team = [
  {
    name: 'Marina Costa',
    role: 'Arquiteta Fundadora',
    bio: 'Mais de 20 anos de experiência em projetos residenciais e comerciais de alto padrão.',
    image: '/images/team-1.jpg',
    linkedin: '#',
    email: 'marina@centerplan.com.br',
  },
  {
    name: 'Rafael Santos',
    role: 'Diretor de Projetos',
    bio: 'Especialista em gerenciamento de projetos complexos e coordenação multidisciplinar.',
    image: '/images/team-2.jpg',
    linkedin: '#',
    email: 'rafael@centerplan.com.br',
  },
  {
    name: 'Ana Oliveira',
    role: 'Arquiteta Sênior',
    bio: 'Foco em design de interiores e projetos sustentáveis com certificação LEED.',
    image: '/images/team-3.jpg',
    linkedin: '#',
    email: 'ana@centerplan.com.br',
  },
  {
    name: 'Pedro Almeida',
    role: 'Coordenador Técnico',
    bio: 'Responsável pela aprovação e regularização de projetos junto aos órgãos competentes.',
    image: '/images/team-4.jpg',
    linkedin: '#',
    email: 'pedro@centerplan.com.br',
  },
]

export function AboutTeam() {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
      {/* Decorative Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <line
          x1="50%"
          y1="0"
          x2="50%"
          y2="100%"
          stroke="currentColor"
          strokeWidth="1"
          className={cn(
            "text-border transition-all duration-[2s]",
            isInView ? "opacity-100" : "opacity-0"
          )}
        />
      </svg>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <AnimatedSection animation="fade-up">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
                Nossa Equipe
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight font-[family-name:var(--font-display)]">
              Profissionais
              <span className="text-primary"> apaixonados</span> por arquitetura
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Uma equipe multidisciplinar que combina experiência técnica, 
              criatividade e dedicação em cada projeto.
            </p>
          </AnimatedSection>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <AnimatedSection
              key={member.name}
              animation="fade-up"
              delay={300 + index * 100}
            >
              <div className="group">
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Social Links Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <a
                      href={member.linkedin}
                      className="w-10 h-10 bg-background/90 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-background"
                      aria-label={`LinkedIn de ${member.name}`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="w-10 h-10 bg-background/90 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-background"
                      aria-label={`Email de ${member.name}`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Corner Marks */}
                  <div className="absolute inset-3 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-background/50" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-background/50" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-background/50" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-background/50" />
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-lg font-light font-[family-name:var(--font-display)] group-hover:text-primary transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-xs tracking-[0.2em] uppercase text-primary mt-1">
                  {member.role}
                </p>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
