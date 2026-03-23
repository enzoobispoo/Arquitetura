"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

interface SmoothScrollContextType {
  scrollY: number
  scrollDirection: 'up' | 'down'
  isScrolling: boolean
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({
  scrollY: 0,
  scrollDirection: 'down',
  isScrolling: false,
})

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [scrollY, setScrollY] = useState(0)
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('down')
  const [isScrolling, setIsScrolling] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      setScrollY(currentScrollY)
      setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up')
      setLastScrollY(currentScrollY)
      setIsScrolling(true)

      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false)
      }, 150)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(scrollTimeout)
    }
  }, [lastScrollY])

  return (
    <SmoothScrollContext.Provider value={{ scrollY, scrollDirection, isScrolling }}>
      {children}
    </SmoothScrollContext.Provider>
  )
}
