"use client"

import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { AnimatedSection } from '@/components/animated-section'
import { cn } from '@/lib/utils'

const serviceOptions = [
  'Projeto Residencial',
  'Projeto Comercial',
  'Projeto Institucional',
  'Regularização de Imóvel',
  'Aprovação de Projeto',
  'Reforma / Ampliação',
  'Gerenciamento de Obra',
  'Outro',
]

export function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (isSubmitted) {
    return (
      <AnimatedSection animation="scale-in">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-2xl font-light font-[family-name:var(--font-display)] mb-4">
            Mensagem Enviada
          </h3>
          <p className="text-muted-foreground max-w-md">
            Obrigado pelo seu contato! Nossa equipe entrará em contato em breve 
            para discutir seu projeto.
          </p>
        </div>
      </AnimatedSection>
    )
  }

  return (
    <div>
      <AnimatedSection animation="fade-up">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-[1px] bg-primary" />
          <span className="text-xs tracking-[0.4em] uppercase text-muted-foreground">
            Solicitar Orçamento
          </span>
        </div>
      </AnimatedSection>

      <AnimatedSection animation="fade-up" delay={100}>
        <h2 className="text-2xl md:text-3xl font-light font-[family-name:var(--font-display)] mb-8">
          Conte-nos sobre seu projeto
        </h2>
      </AnimatedSection>

      <form onSubmit={handleSubmit} className="space-y-6">
        <AnimatedSection animation="fade-up" delay={200}>
          <div className="space-y-2">
            <label htmlFor="name" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
              Nome Completo *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formState.name}
              onChange={handleChange}
              required
              className={cn(
                "w-full px-0 py-4 bg-transparent border-0 border-b border-border",
                "text-foreground placeholder:text-muted-foreground/50",
                "focus:outline-none focus:border-primary transition-colors duration-300"
              )}
              placeholder="Seu nome"
            />
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={300}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                E-mail *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                required
                className={cn(
                  "w-full px-0 py-4 bg-transparent border-0 border-b border-border",
                  "text-foreground placeholder:text-muted-foreground/50",
                  "focus:outline-none focus:border-primary transition-colors duration-300"
                )}
                placeholder="seu@email.com"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="phone" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                Telefone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formState.phone}
                onChange={handleChange}
                className={cn(
                  "w-full px-0 py-4 bg-transparent border-0 border-b border-border",
                  "text-foreground placeholder:text-muted-foreground/50",
                  "focus:outline-none focus:border-primary transition-colors duration-300"
                )}
                placeholder="(11) 99999-9999"
              />
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={400}>
          <div className="space-y-2">
            <label htmlFor="service" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
              Tipo de Serviço *
            </label>
            <select
              id="service"
              name="service"
              value={formState.service}
              onChange={handleChange}
              required
              className={cn(
                "w-full px-0 py-4 bg-transparent border-0 border-b border-border",
                "text-foreground appearance-none cursor-pointer",
                "focus:outline-none focus:border-primary transition-colors duration-300",
                !formState.service && "text-muted-foreground/50"
              )}
            >
              <option value="" disabled>Selecione um serviço</option>
              {serviceOptions.map((option) => (
                <option key={option} value={option} className="text-foreground bg-background">
                  {option}
                </option>
              ))}
            </select>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={500}>
          <div className="space-y-2">
            <label htmlFor="message" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
              Mensagem *
            </label>
            <textarea
              id="message"
              name="message"
              value={formState.message}
              onChange={handleChange}
              required
              rows={4}
              className={cn(
                "w-full px-0 py-4 bg-transparent border-0 border-b border-border resize-none",
                "text-foreground placeholder:text-muted-foreground/50",
                "focus:outline-none focus:border-primary transition-colors duration-300"
              )}
              placeholder="Descreva seu projeto, necessidades e expectativas..."
            />
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" delay={600}>
          <button
            type="submit"
            disabled={isSubmitting}
            className={cn(
              "inline-flex items-center justify-center gap-2 w-full md:w-auto px-10 py-5",
              "bg-foreground text-background text-sm tracking-[0.15em] uppercase",
              "transition-all duration-500 hover:bg-primary group",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            {isSubmitting ? (
              <>
                <span className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                <span>Enviando...</span>
              </>
            ) : (
              <>
                <span>Enviar Mensagem</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </>
            )}
          </button>
        </AnimatedSection>
      </form>
    </div>
  )
}
