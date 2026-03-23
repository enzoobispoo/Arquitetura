"use client"

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'
import { cn } from '@/lib/utils'

interface Project {
  id: number
  slug: string
  title: string
  category: string
  location: string
  year: string
  area: string
  client: string
  services: string[]
  description: string
  challenge: string
  images: string[]
}

interface ProjectDetailProps {
  project: Project
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % project.images.length)
  }

  const prevImage = () => {
    setActiveImage((prev) => (prev - 1 + project.images.length) % project.images.length)
  }

  return (
    <article className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-end overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            className={cn(
              "object-cover transition-all duration-[2s]",
              isLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"
            )}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>

        {/* Blueprint Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none">
          <defs>
            <pattern id="detail-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-foreground" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#detail-grid)" />
        </svg>

        {/* Content */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full pb-20 pt-40">
          {/* Back Link */}
          <Link
            href="/projetos"
            className={cn(
              "inline-flex items-center gap-2 text-muted-foreground text-sm tracking-[0.15em] uppercase mb-8 transition-all duration-300 hover:text-foreground",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
            style={{ transitionDelay: '200ms' }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar aos projetos</span>
          </Link>

          <div className="max-w-4xl">
            <div 
              className={cn(
                "flex items-center gap-4 mb-6 transition-all duration-1000",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: '300ms' }}
            >
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs tracking-[0.2em] uppercase">
                {project.category}
              </span>
              <span className="text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">{project.year}</span>
            </div>

            <h1 
              className={cn(
                "text-4xl md:text-5xl lg:text-6xl font-light leading-tight font-[family-name:var(--font-display)] transition-all duration-1000",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: '500ms' }}
            >
              {project.title}
            </h1>

            <p 
              className={cn(
                "mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed transition-all duration-1000",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: '700ms' }}
            >
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Project Info */}
      <section className="py-20 border-b border-border">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedSection animation="fade-up">
              <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Localização
              </div>
              <div className="text-lg font-light font-[family-name:var(--font-display)]">
                {project.location}
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Área
              </div>
              <div className="text-lg font-light font-[family-name:var(--font-display)]">
                {project.area}
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Cliente
              </div>
              <div className="text-lg font-light font-[family-name:var(--font-display)]">
                {project.client}
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={300}>
              <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">
                Ano
              </div>
              <div className="text-lg font-light font-[family-name:var(--font-display)]">
                {project.year}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-20 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <AnimatedSection animation="fade-up">
            <div className="relative aspect-[16/9] overflow-hidden group">
              {project.images.map((image, index) => (
                <div
                  key={image}
                  className={cn(
                    "absolute inset-0 transition-all duration-700",
                    index === activeImage 
                      ? "opacity-100 scale-100" 
                      : "opacity-0 scale-105"
                  )}
                >
                  <Image
                    src={image}
                    alt={`${project.title} - Imagem ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}

              {/* Navigation */}
              <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                <button
                  onClick={prevImage}
                  className="w-12 h-12 bg-background/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:bg-background pointer-events-auto"
                  aria-label="Imagem anterior"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="w-12 h-12 bg-background/90 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:bg-background pointer-events-auto"
                  aria-label="Próxima imagem"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {/* Counter */}
              <div className="absolute bottom-4 right-4 px-4 py-2 bg-background/90 backdrop-blur-sm text-sm">
                {activeImage + 1} / {project.images.length}
              </div>

              {/* Corner Marks */}
              <div className="absolute inset-4 pointer-events-none">
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-foreground/20" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-foreground/20" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-foreground/20" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-foreground/20" />
              </div>
            </div>
          </AnimatedSection>

          {/* Thumbnails */}
          <AnimatedSection animation="fade-up" delay={200}>
            <div className="flex gap-4 mt-4 overflow-x-auto pb-2">
              {project.images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setActiveImage(index)}
                  className={cn(
                    "relative w-24 h-16 flex-shrink-0 overflow-hidden border-2 transition-all duration-300",
                    index === activeImage 
                      ? "border-primary" 
                      : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <Image
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Challenge & Services */}
      <section className="py-20 lg:py-32 bg-secondary">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <AnimatedSection animation="fade-up">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1px] bg-primary" />
                <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
                  O Desafio
                </span>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.challenge}
              </p>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={200}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1px] bg-primary" />
                <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
                  Serviços
                </span>
              </div>
              <ul className="space-y-3">
                {project.services.map((service) => (
                  <li key={service} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-primary" />
                    <span className="text-muted-foreground">{service}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contato"
                className="inline-flex items-center gap-2 mt-8 text-foreground text-sm tracking-[0.15em] uppercase group"
              >
                <span className="border-b border-foreground/20 pb-1 transition-all duration-300 group-hover:border-foreground">
                  Iniciar um projeto similar
                </span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </article>
  )
}
