import type { Metadata } from 'next'
import { ProjectsHero } from '@/components/projects/projects-hero'
import { ProjectsGallery } from '@/components/projects/projects-gallery'
import { CTASection } from '@/components/home/cta-section'

export const metadata: Metadata = {
  title: 'Projetos | Center Plan Arquitetura',
  description: 'Conheça nosso portfólio de projetos residenciais, comerciais e institucionais. Arquitetura que transforma espaços.',
}

export default function ProjetosPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsGallery />
      <CTASection />
    </>
  )
}
