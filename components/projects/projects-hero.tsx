"use client"

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function ProjectsHero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-[70vh] flex items-end overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/projects-hero.jpg"
          alt="Portfólio de projetos"
          fill
          className={cn(
            "object-cover transition-all duration-[2s]",
            isLoaded ? "scale-100 opacity-100" : "scale-110 opacity-0"
          )}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      </div>

      {/* Blueprint Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
        <defs>
          <pattern id="projects-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-foreground" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#projects-grid)" />
      </svg>

      {/* Architectural Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <line
          x1="10%"
          y1="0"
          x2="10%"
          y2="100%"
          stroke="currentColor"
          strokeWidth="1"
          className={cn(
            "text-primary/20 transition-all duration-[2s]",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
        />
        <line
          x1="90%"
          y1="0"
          x2="90%"
          y2="100%"
          stroke="currentColor"
          strokeWidth="1"
          className={cn(
            "text-primary/20 transition-all duration-[2s] delay-200",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full pb-20 pt-40">
        <div className="max-w-3xl">
          <div 
            className={cn(
              "flex items-center gap-4 mb-6 transition-all duration-1000",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="w-12 h-[1px] bg-primary" />
            <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
              Portfólio
            </span>
          </div>

          <h1 
            className={cn(
              "text-4xl md:text-5xl lg:text-6xl font-light leading-tight font-[family-name:var(--font-display)] transition-all duration-1000",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
            style={{ transitionDelay: '500ms' }}
          >
            Projetos que
            <span className="block text-primary">transformam espaços</span>
          </h1>

          <p 
            className={cn(
              "mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed transition-all duration-1000",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
            style={{ transitionDelay: '700ms' }}
          >
            Explore nossa curadoria de projetos residenciais, comerciais e 
            institucionais desenvolvidos com excelência técnica e sensibilidade estética.
          </p>
        </div>
      </div>

      {/* Scroll Line */}
      <div className={cn(
        "absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-gradient-to-b from-primary to-transparent transition-all duration-1000",
        isLoaded ? "opacity-100" : "opacity-0"
      )}
      style={{ transitionDelay: '1000ms' }}
      />
    </section>
  )
}
