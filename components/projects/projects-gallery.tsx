"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'
import { cn } from '@/lib/utils'

const categories = ['Todos', 'Residencial', 'Comercial', 'Institucional', 'Regularização']

const projects = [
  {
    id: 1,
    slug: 'residencia-vista-verde',
    title: 'Residência Vista Verde',
    category: 'Residencial',
    location: 'São Paulo, SP',
    year: '2024',
    area: '450m²',
    image: '/images/project-1.jpg',
    featured: true,
  },
  {
    id: 2,
    slug: 'edificio-corporativo-alphaville',
    title: 'Edifício Corporativo Alphaville',
    category: 'Comercial',
    location: 'Barueri, SP',
    year: '2024',
    area: '2.800m²',
    image: '/images/project-2.jpg',
    featured: true,
  },
  {
    id: 3,
    slug: 'casa-jardins',
    title: 'Casa Jardins',
    category: 'Residencial',
    location: 'São Paulo, SP',
    year: '2023',
    area: '380m²',
    image: '/images/project-3.jpg',
    featured: false,
  },
  {
    id: 4,
    slug: 'centro-medico-morumbi',
    title: 'Centro Médico Morumbi',
    category: 'Institucional',
    location: 'São Paulo, SP',
    year: '2023',
    area: '1.200m²',
    image: '/images/project-4.jpg',
    featured: true,
  },
  {
    id: 5,
    slug: 'apartamento-itaim',
    title: 'Apartamento Itaim',
    category: 'Residencial',
    location: 'São Paulo, SP',
    year: '2023',
    area: '180m²',
    image: '/images/project-5.jpg',
    featured: false,
  },
  {
    id: 6,
    slug: 'restaurante-pinheiros',
    title: 'Restaurante Pinheiros',
    category: 'Comercial',
    location: 'São Paulo, SP',
    year: '2023',
    area: '320m²',
    image: '/images/project-6.jpg',
    featured: false,
  },
  {
    id: 7,
    slug: 'regularizacao-vila-madalena',
    title: 'Regularização Vila Madalena',
    category: 'Regularização',
    location: 'São Paulo, SP',
    year: '2024',
    area: '250m²',
    image: '/images/project-7.jpg',
    featured: false,
  },
  {
    id: 8,
    slug: 'clinica-estetica-jardins',
    title: 'Clínica Estética Jardins',
    category: 'Institucional',
    location: 'São Paulo, SP',
    year: '2024',
    area: '400m²',
    image: '/images/project-8.jpg',
    featured: false,
  },
]

export function ProjectsGallery() {
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filteredProjects = activeCategory === 'Todos'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Filter Tabs */}
        <AnimatedSection animation="fade-up" className="mb-16">
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-6 py-3 text-sm tracking-[0.15em] uppercase transition-all duration-300 border",
                  activeCategory === category
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-muted-foreground border-border hover:border-foreground hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Projects Grid - Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {filteredProjects.map((project, index) => (
            <AnimatedSection
              key={project.id}
              animation="fade-up"
              delay={index * 100}
              className={cn(
                project.featured && index < 2 && "md:col-span-2 lg:col-span-2 lg:row-span-2"
              )}
            >
              <ProjectCard project={project} featured={project.featured && index < 2} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

interface ProjectCardProps {
  project: typeof projects[0]
  featured?: boolean
}

function ProjectCard({ project, featured }: ProjectCardProps) {
  return (
    <Link
      href={`/projetos/${project.slug}`}
      className="block relative group h-full"
    >
      <div className={cn(
        "relative overflow-hidden",
        featured ? "aspect-[16/10]" : "aspect-[4/3]"
      )}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-105"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Content */}
        <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end text-background">
          {/* Category Tag */}
          <div className="absolute top-6 left-6 lg:top-8 lg:left-8">
            <span className="px-3 py-1 bg-background/10 backdrop-blur-sm text-xs tracking-[0.2em] uppercase">
              {project.category}
            </span>
          </div>

          {/* Project Info */}
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <h3 className={cn(
              "font-light font-[family-name:var(--font-display)] mb-2",
              featured ? "text-2xl lg:text-3xl" : "text-xl lg:text-2xl"
            )}>
              {project.title}
            </h3>
            
            <div className="flex items-center gap-4 text-sm text-background/70 mb-4">
              <span>{project.location}</span>
              <span>•</span>
              <span>{project.area}</span>
              <span>•</span>
              <span>{project.year}</span>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-sm tracking-[0.15em] uppercase">Ver projeto</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </div>
        </div>

        {/* Corner Marks */}
        <div className="absolute inset-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-background/50" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-background/50" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-background/50" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-background/50" />
        </div>
      </div>
    </Link>
  )
}
