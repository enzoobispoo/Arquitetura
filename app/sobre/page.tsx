import type { Metadata } from 'next'
import { AboutHero } from '@/components/about/about-hero'
import { AboutStory } from '@/components/about/about-story'
import { AboutValues } from '@/components/about/about-values'
import { AboutTeam } from '@/components/about/about-team'
import { CTASection } from '@/components/home/cta-section'

export const metadata: Metadata = {
  title: 'Sobre | Center Plan Arquitetura',
  description: 'Conheça a Center Plan Arquitetura. Mais de 15 anos transformando espaços com excelência técnica e sensibilidade estética.',
}

export default function SobrePage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutTeam />
      <CTASection />
    </>
  )
}
