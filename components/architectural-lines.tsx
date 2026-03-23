"use client"

import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/utils'

interface ArchitecturalLinesProps {
  className?: string
  variant?: 'grid' | 'blueprint' | 'perspective' | 'minimal'
}

export function ArchitecturalLines({ className, variant = 'grid' }: ArchitecturalLinesProps) {
  const { ref, isInView } = useInView({ threshold: 0.1 })

  if (variant === 'blueprint') {
    return (
      <div ref={ref} className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="blueprint-pattern" width="80" height="80" patternUnits="userSpaceOnUse">
              <path 
                d="M 80 0 L 0 0 0 80" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="0.5" 
                className="text-primary/10"
              />
            </pattern>
          </defs>
          <rect 
            width="100%" 
            height="100%" 
            fill="url(#blueprint-pattern)" 
            className={cn(
              "transition-opacity duration-1000",
              isInView ? "opacity-100" : "opacity-0"
            )}
          />
        </svg>
      </div>
    )
  }

  if (variant === 'perspective') {
    return (
      <div ref={ref} className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
        <svg className="w-full h-full" viewBox="0 0 1000 600" preserveAspectRatio="none">
          {/* Vanishing point lines */}
          {[...Array(12)].map((_, i) => (
            <line
              key={i}
              x1="500"
              y1="300"
              x2={i * 100}
              y2="600"
              stroke="currentColor"
              strokeWidth="0.5"
              className={cn(
                "text-primary/20 transition-all duration-1000",
                isInView ? "opacity-100" : "opacity-0"
              )}
              style={{ 
                transitionDelay: `${i * 50}ms`,
                strokeDasharray: isInView ? '0' : '1000',
                strokeDashoffset: isInView ? '0' : '1000',
              }}
            />
          ))}
          {/* Horizontal perspective lines */}
          {[...Array(5)].map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={350 + i * 50}
              x2="1000"
              y2={350 + i * 50}
              stroke="currentColor"
              strokeWidth="0.5"
              className={cn(
                "text-primary/10 transition-all duration-1000",
                isInView ? "opacity-100" : "opacity-0"
              )}
              style={{ transitionDelay: `${600 + i * 100}ms` }}
            />
          ))}
        </svg>
      </div>
    )
  }

  if (variant === 'minimal') {
    return (
      <div ref={ref} className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
        <svg className="w-full h-full">
          {/* Vertical line left */}
          <line
            x1="15%"
            y1="0"
            x2="15%"
            y2="100%"
            stroke="currentColor"
            strokeWidth="0.5"
            className={cn(
              "text-border transition-all duration-1500",
              isInView ? "opacity-100" : "opacity-0"
            )}
          />
          {/* Vertical line right */}
          <line
            x1="85%"
            y1="0"
            x2="85%"
            y2="100%"
            stroke="currentColor"
            strokeWidth="0.5"
            className={cn(
              "text-border transition-all duration-1500",
              isInView ? "opacity-100" : "opacity-0"
            )}
            style={{ transitionDelay: '200ms' }}
          />
          {/* Horizontal line */}
          <line
            x1="0"
            y1="50%"
            x2="100%"
            y2="50%"
            stroke="currentColor"
            strokeWidth="0.5"
            className={cn(
              "text-border transition-all duration-1500",
              isInView ? "opacity-100" : "opacity-0"
            )}
            style={{ transitionDelay: '400ms' }}
          />
        </svg>
      </div>
    )
  }

  // Default grid
  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      <svg className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <pattern id="grid-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
            <path 
              d="M 60 0 L 0 0 0 60" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="0.3" 
              className="text-border"
            />
          </pattern>
        </defs>
        <rect 
          width="100%" 
          height="100%" 
          fill="url(#grid-pattern)" 
          className={cn(
            "transition-opacity duration-1000",
            isInView ? "opacity-100" : "opacity-0"
          )}
        />
      </svg>
    </div>
  )
}
