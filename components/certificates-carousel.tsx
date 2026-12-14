"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Award } from "lucide-react"
import { Button } from "@/components/ui/button"

const certificates = [
  {
    id: 1,
    title: "Mobile App Developer",
    issuer: "Digital Egypt Pioneers (DEPI)",
    date: "Nov 2024 - May 2025",
    image: "/images/screenshot-202025-12-02-20230931.png",
    description: "Professional Mobile App Developer certification through DEPI program",
  },
  {
    id: 2,
    title: "Data Analytics - Data Analyst Specialist",
    issuer: "Digital Egypt Pioneers (DEPI)",
    date: "Apr - Oct 2024",
    image: "/images/data-analytics-depi-new.png",
    description: "Certified Data Analyst Specialist achieving excellence in Digital Egypt Pioneers Program",
  },
  {
    id: 3,
    title: "Data Science & Machine Learning",
    issuer: "Microsoft Student Club EELU",
    date: "May - Sep 2024",
    image: "/images/screenshot-202025-12-02-20231128.png",
    description:
      "4-month intensive Data Science & Machine Learning course covering Python, pandas, NumPy, PowerBI, and ML fundamentals",
  },
  {
    id: 4,
    title: "Artificial Intelligence (AI)",
    issuer: "NTI (ITIDA)",
    date: "Aug - Sep 2024",
    image: "/images/screenshot-202025-12-02-20231208.png",
    description:
      "AI training covering freelancing essentials, project management, portfolio development, and proposal writing",
  },
  {
    id: 5,
    title: "Business English Track - Round 1",
    issuer: "Digital Egypt Pioneers (DEPI) & SYE English Community",
    date: "Apr - Oct 2024",
    image: "/images/screenshot-202025-12-02-20231256.png",
    description: "Successfully completed Round 1 of Business English training",
  },
  {
    id: 6,
    title: "Business English Track - Round 2",
    issuer: "Digital Egypt Pioneers (DEPI) & Berlitz Egypt",
    date: "Nov 2024 - May 2025",
    image: "/images/screenshot-202025-12-02-20231328.png",
    description: "Advanced Business English training through Berlitz partnership",
  },
]

export function CertificatesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % certificates.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length)
  }, [])

  useEffect(() => {
    if (isHovered) return
    const interval = setInterval(nextSlide, 3000)
    return () => clearInterval(interval)
  }, [isHovered, nextSlide])

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
      <div className="flex items-center justify-center gap-3 mb-12">
        <Award className="w-7 h-7 text-primary" aria-hidden="true" />
        <h2 className="text-4xl font-bold text-center text-balance">Certifications & Training</h2>
        <Award className="w-7 h-7 text-primary" aria-hidden="true" />
      </div>

      <div
        className="relative max-w-5xl mx-auto"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Main carousel container */}
        <div className="relative overflow-hidden rounded-xl bg-background/50 backdrop-blur-sm border shadow-lg">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {certificates.map((cert) => (
              <div key={cert.id} className="w-full flex-shrink-0 p-8">
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  {/* Certificate Image */}
                  <div className="relative w-full lg:w-3/5 aspect-video rounded-lg overflow-hidden shadow-lg bg-muted border border-border/50">
                    <Image
                      src={cert.image || "/placeholder.svg"}
                      alt={cert.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      priority
                    />
                  </div>

                  {/* Certificate Info */}
                  <div className="w-full lg:w-2/5 space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-2xl font-bold text-primary leading-tight">{cert.title}</h4>
                      <p className="text-sm font-semibold text-muted-foreground">{cert.issuer}</p>
                      <p className="text-xs text-muted-foreground/70 font-medium">{cert.date}</p>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed pt-2 border-t border-border/30">
                      {cert.description}
                    </p>

                    {/* Current slide indicator */}
                    <div className="pt-3 text-xs text-muted-foreground/60">
                      {currentIndex + 1} / {certificates.length}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <Button
          variant="outline"
          size="icon"
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background shadow-md z-10"
          onClick={prevSlide}
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background shadow-md z-10"
          onClick={nextSlide}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {certificates.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to certificate ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
