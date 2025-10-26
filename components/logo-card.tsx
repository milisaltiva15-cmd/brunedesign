"use client"

import { Card } from "@/components/ui/card"
import { useState, useEffect, useRef } from "react"
import { ExternalLink } from "lucide-react"

interface LogoCardProps {
  title: string
  category: string
  image: string
  description?: string
  url?: string
  index?: number
}

export function LogoCard({ title, category, image, description, url, index = 0 }: LogoCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible(true)
            }, index * 100)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [index])

  const handleClick = () => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <Card
      ref={cardRef}
      className={`group overflow-hidden border-border cursor-pointer transition-all duration-500 ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-95"
      } hover:border-primary hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className={`w-full h-full object-cover transition-all duration-700 ${
            isHovered ? "scale-110 brightness-110" : "scale-100"
          }`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent transition-all duration-500 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground transform transition-all duration-500">
            <p className="text-sm font-medium mb-1 opacity-90">{category}</p>
            <h3 className="text-xl font-bold text-balance">{title}</h3>
            {description && (
              <p className="text-sm mt-2 opacity-90 line-clamp-2 text-balance animate-in fade-in slide-in-from-bottom-2 duration-500">
                {description}
              </p>
            )}
            {url && (
              <div className="mt-3 flex items-center gap-2 text-sm font-medium animate-in fade-in slide-in-from-right-4 duration-500">
                <span>Ver proyecto</span>
                <ExternalLink className="w-4 h-4 animate-pulse" />
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="p-4 bg-card transition-colors duration-300 group-hover:bg-muted/50">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{category}</p>
        <h3 className="text-lg font-semibold text-card-foreground text-balance group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2 text-balance">{description}</p>
        )}
      </div>
    </Card>
  )
}
