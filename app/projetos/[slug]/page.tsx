import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectDetail } from '@/components/projects/project-detail'
import { CTASection } from '@/components/home/cta-section'

const projects = [
  {
    id: 1,
    slug: 'residencia-vista-verde',
    title: 'Residência Vista Verde',
    category: 'Residencial',
    location: 'São Paulo, SP',
    year: '2024',
    area: '450m²',
    client: 'Família Silva',
    services: ['Projeto Arquitetônico', 'Design de Interiores', 'Paisagismo', 'Gerenciamento'],
    description: 'Uma residência contemporânea que integra natureza e arquitetura. O projeto prioriza a iluminação natural e a conexão com a área verde circundante, criando espaços fluidos e acolhedores.',
    challenge: 'O terreno em aclive apresentava desafios topográficos significativos. A solução envolveu a criação de patamares que acompanham o desnível natural, minimizando movimentação de terra e integrando a construção à paisagem.',
    images: ['/images/project-1.jpg', '/images/project-1-2.jpg', '/images/project-1-3.jpg', '/images/project-1-4.jpg'],
  },
  {
    id: 2,
    slug: 'edificio-corporativo-alphaville',
    title: 'Edifício Corporativo Alphaville',
    category: 'Comercial',
    location: 'Barueri, SP',
    year: '2024',
    area: '2.800m²',
    client: 'Grupo Empresarial XYZ',
    services: ['Projeto Arquitetônico', 'Projetos Complementares', 'Aprovação', 'Gerenciamento'],
    description: 'Edifício corporativo de alto padrão projetado para abrigar a sede de um grupo empresarial. A arquitetura une funcionalidade, sustentabilidade e design sofisticado.',
    challenge: 'A demanda por flexibilidade de layouts e eficiência energética direcionou as decisões de projeto, resultando em uma estrutura modular com sistemas de automação integrados.',
    images: ['/images/project-2.jpg', '/images/project-2-2.jpg', '/images/project-2-3.jpg', '/images/project-2-4.jpg'],
  },
  {
    id: 3,
    slug: 'casa-jardins',
    title: 'Casa Jardins',
    category: 'Residencial',
    location: 'São Paulo, SP',
    year: '2023',
    area: '380m²',
    client: 'Família Mendes',
    services: ['Projeto Arquitetônico', 'Design de Interiores', 'Aprovação'],
    description: 'Reforma completa de uma residência dos anos 70 no bairro Jardins. O projeto preservou elementos originais enquanto modernizou completamente a funcionalidade dos espaços.',
    challenge: 'A integração entre o antigo e o novo foi o principal desafio. Preservamos a fachada original e elementos estruturais significativos, criando um diálogo harmônico com as intervenções contemporâneas.',
    images: ['/images/project-3.jpg', '/images/project-3-2.jpg', '/images/project-3-3.jpg', '/images/project-3-4.jpg'],
  },
  {
    id: 4,
    slug: 'centro-medico-morumbi',
    title: 'Centro Médico Morumbi',
    category: 'Institucional',
    location: 'São Paulo, SP',
    year: '2023',
    area: '1.200m²',
    client: 'Clínica Saúde Integral',
    services: ['Projeto Arquitetônico', 'Projetos Complementares', 'Aprovação', 'Gerenciamento'],
    description: 'Centro médico multiespecialidade com foco em humanização do atendimento. O projeto cria ambientes acolhedores que contribuem para o bem-estar de pacientes e profissionais.',
    challenge: 'As exigências técnicas da Vigilância Sanitária e a necessidade de criar um ambiente que reduzisse a ansiedade dos pacientes guiaram todas as decisões de projeto.',
    images: ['/images/project-4.jpg', '/images/project-4-2.jpg', '/images/project-4-3.jpg', '/images/project-4-4.jpg'],
  },
]

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  
  if (!project) {
    return {
      title: 'Projeto não encontrado | Center Plan Arquitetura',
    }
  }

  return {
    title: `${project.title} | Center Plan Arquitetura`,
    description: project.description,
  }
}

export default async function ProjetoDetalhe({ params }: PageProps) {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)

  if (!project) {
    notFound()
  }

  return (
    <>
      <ProjectDetail project={project} />
      <CTASection />
    </>
  )
}
