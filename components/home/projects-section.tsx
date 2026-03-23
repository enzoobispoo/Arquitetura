"use client"

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

const projects = [
  {
    id: 1,
    title: 'Residência Vista Verde',
    category: 'Residencial',
    location: 'São Paulo, SP',
    year: '2024',
    image: '/images/project-1.jpg',
    href: '/projetos/vista-verde',
  },
  {
    id: 2,
    title: 'Edifício Corporativo Alphaville',
    category: 'Comercial',
    location: 'Barueri, SP',
    year: '2024',
    image: '/images/project-2.jpg',
    href: '/projetos/alphaville',
  },
  {
    id: 3,
    title: 'Casa Jardins',
    category: 'Residencial',
    location: 'São Paulo, SP',
    year: '2023',
    image: '/images/project-3.jpg',
    href: '/projetos/jardins',
  },
  {
    id: 4,
    title: 'Centro Médico Morumbi',
    category: 'Institucional',
    location: 'São Paulo, SP',
    year: '2023',
    image: '/images/project-4.jpg',
    href: '/projetos/morumbi',
  },
]

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { ref, isInView } = useInView({ threshold: 0.1 })

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  return (
    <section ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background Decorative Lines */}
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

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <AnimatedSection animation="fade-up">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1px] bg-primary" />
                <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
                  Portfólio
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-light leading-tight font-[family-name:var(--font-display)]">
                Projetos que
                <span className="text-primary"> transformam espaços</span>
              </h2>
            </AnimatedSection>
          </div>

          <AnimatedSection animation="fade-up" delay={200}>
            <Link
              href="/projetos"
              className="inline-flex items-center gap-2 text-foreground text-sm tracking-[0.15em] uppercase group"
            >
              <span className="border-b border-foreground/20 pb-1 transition-all duration-300 group-hover:border-foreground">
                Ver todos os projetos
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </AnimatedSection>
        </div>

        {/* Projects Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Project Display */}
          <AnimatedSection animation="fade-up" delay={200} className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden group">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className={cn(
                    "absolute inset-0 transition-all duration-700",
                    index === activeIndex 
                      ? "opacity-100 scale-100" 
                      : "opacity-0 scale-105"
                  )}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
                </div>
              ))}

              {/* Project Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-background">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs tracking-[0.3em] uppercase text-background/60">
                    {projects[activeIndex].category}
                  </span>
                  <span className="text-background/40">•</span>
                  <span className="text-xs tracking-[0.2em] text-background/60">
                    {projects[activeIndex].year}
                  </span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-light font-[family-name:var(--font-display)]">
                  {projects[activeIndex].title}
                </h3>
                <p className="mt-2 text-sm text-background/70">
                  {projects[activeIndex].location}
                </p>
              </div>

              {/* Navigation Arrows */}
              <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
                <button
                  onClick={prevProject}
                  className="w-12 h-12 bg-background/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:bg-background pointer-events-auto"
                  aria-label="Projeto anterior"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextProject}
                  className="w-12 h-12 bg-background/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:bg-background pointer-events-auto"
                  aria-label="Próximo projeto"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {/* Blueprint Corner Marks */}
              <div className="absolute inset-4 pointer-events-none">
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-background/30" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-background/30" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-background/30" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-background/30" />
              </div>
            </div>
          </AnimatedSection>

          {/* Project List */}
          <div className="lg:col-span-5 space-y-4">
            {projects.map((project, index) => (
              <AnimatedSection
                key={project.id}
                animation="slide-right"
                delay={300 + index * 100}
              >
                <button
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "w-full text-left p-6 border transition-all duration-500",
                    index === activeIndex
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50 hover:bg-card"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={cn(
                          "text-xs tracking-[0.2em] uppercase transition-colors duration-300",
                          index === activeIndex ? "text-primary" : "text-muted-foreground"
                        )}>
                          {project.category}
                        </span>
                        <span className="text-muted-foreground/40">•</span>
                        <span className="text-xs text-muted-foreground">
                          {project.year}
                        </span>
                      </div>
                      <h4 className={cn(
                        "text-lg font-light font-[family-name:var(--font-display)] transition-colors duration-300",
                        index === activeIndex ? "text-foreground" : "text-foreground/70"
                      )}>
                        {project.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {project.location}
                      </p>
                    </div>
                    <div className={cn(
                      "w-10 h-10 flex items-center justify-center border transition-all duration-300",
                      index === activeIndex 
                        ? "border-primary bg-primary text-background" 
                        : "border-border text-muted-foreground"
                    )}>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-2 mt-8 lg:hidden">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "h-1 transition-all duration-300",
                index === activeIndex 
                  ? "w-8 bg-primary" 
                  : "w-2 bg-border"
              )}
              aria-label={`Ir para projeto ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
