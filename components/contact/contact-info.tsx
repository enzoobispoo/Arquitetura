"use client"

import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'
import { cn } from '@/lib/utils'

const contactInfo = [
  {
    icon: Phone,
    label: 'Telefone',
    value: '+55 11 99999-9999',
    href: 'tel:+5511999999999',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+55 11 99999-9999',
    href: 'https://wa.me/5511999999999',
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'contato@centerplan.com.br',
    href: 'mailto:contato@centerplan.com.br',
  },
  {
    icon: MapPin,
    label: 'Endereço',
    value: 'Av. Paulista, 1000 - Bela Vista\nSão Paulo, SP - 01310-100',
    href: 'https://maps.google.com',
  },
]

const hours = [
  { day: 'Segunda a Sexta', time: '9h às 18h' },
  { day: 'Sábado', time: '9h às 13h' },
  { day: 'Domingo', time: 'Fechado' },
]

export function ContactInfo() {
  return (
    <div className="lg:pl-12 lg:border-l border-border">
      <AnimatedSection animation="fade-up">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-[1px] bg-primary" />
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
            Informações
          </span>
        </div>
      </AnimatedSection>

      <AnimatedSection animation="fade-up" delay={100}>
        <h2 className="text-2xl md:text-3xl font-light font-[family-name:var(--font-display)] mb-8">
          Entre em contato
        </h2>
      </AnimatedSection>

      <AnimatedSection animation="fade-up" delay={200}>
        <p className="text-muted-foreground leading-relaxed mb-12">
          Estamos prontos para atender você. Entre em contato pelo canal de sua 
          preferência ou visite nosso escritório para uma conversa presencial.
        </p>
      </AnimatedSection>

      {/* Contact Methods */}
      <div className="space-y-6 mb-12">
        {contactInfo.map((item, index) => (
          <AnimatedSection key={item.label} animation="fade-up" delay={300 + index * 100}>
            <a
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex items-start gap-4 group"
            >
              <div className={cn(
                "w-12 h-12 flex items-center justify-center border border-border flex-shrink-0",
                "transition-all duration-300 group-hover:border-primary group-hover:bg-primary/5"
              )}>
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-1">
                  {item.label}
                </div>
                <div className="text-foreground whitespace-pre-line group-hover:text-primary transition-colors duration-300">
                  {item.value}
                </div>
              </div>
            </a>
          </AnimatedSection>
        ))}
      </div>

      {/* Business Hours */}
      <AnimatedSection animation="fade-up" delay={700}>
        <div className="p-8 bg-secondary border border-border">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
              Horário de Funcionamento
            </span>
          </div>
          <div className="space-y-3">
            {hours.map((item) => (
              <div key={item.day} className="flex justify-between">
                <span className="text-muted-foreground">{item.day}</span>
                <span className="text-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Map Placeholder */}
      <AnimatedSection animation="fade-up" delay={800}>
        <div className="mt-8 relative aspect-video bg-muted overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
              <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                Ver no Mapa
              </span>
            </div>
          </div>
          {/* Blueprint Grid */}
          <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
            <defs>
              <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.3" className="text-primary" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#map-grid)" />
          </svg>
          {/* Corner Marks */}
          <div className="absolute inset-4 pointer-events-none">
            <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-primary/30" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-primary/30" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-primary/30" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-primary/30" />
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
