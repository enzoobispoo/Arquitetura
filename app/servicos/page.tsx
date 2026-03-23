import type { Metadata } from 'next'
import { ServicesHero } from '@/components/services/services-hero'
import { ServicesList } from '@/components/services/services-list'
import { ServicesProcess } from '@/components/services/services-process'
import { CTASection } from '@/components/home/cta-section'

export const metadata: Metadata = {
  title: 'Serviços | Center Plan Arquitetura',
  description: 'Conheça nossos serviços de arquitetura, aprovação de projetos, regularização de imóveis, reformas e gerenciamento de obras.',
}

export default function ServicosPage() {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <ServicesProcess />
      <CTASection />
    </>
  )
}
