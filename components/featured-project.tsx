"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ProjectVideoShowcase } from "@/components/project-video-showcase"
import type { PortfolioProject } from "@/components/portfolio-client"
import { ArrowUpRight, Check, Globe2, Smartphone, Sparkles, User } from "lucide-react"

type FeaturedProjectProps = {
  project: PortfolioProject
  isArabic: boolean
}

export function FeaturedProject({ project, isArabic }: FeaturedProjectProps) {
  const copy = isArabic
    ? {
        flagship: "المشروع الرئيسي",
        features: "أهم المميزات",
        tech: "أبرز النقاط التقنية",
        stack: "التقنيات المستخدمة",
        visitWebsite: "زيارة الموقع",
        getApp: "Google Play",
      }
    : {
        flagship: "Flagship Project",
        features: "Key Features",
        tech: "Technical Highlights",
        stack: "Tech Stack",
        visitWebsite: "Visit website",
        getApp: "Google Play",
      }

  return (
    <Card className="overflow-hidden border-border bg-card shadow-sm">
      <div className="p-6 md:p-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Badge className="gap-1.5 px-3 py-1 text-xs uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.flagship}
          </Badge>
          {project.releaseStatus && (
            <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {project.releaseStatus}
            </span>
          )}
          {project.role && (
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <User className="h-4 w-4" aria-hidden="true" />
              {project.role}
            </span>
          )}
        </div>

        <div className="mt-6 flex items-start gap-4">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} app icon`}
              width={84}
              height={84}
              className="h-20 w-20 shrink-0 rounded-2xl object-cover shadow-sm ring-1 ring-border md:h-[84px] md:w-[84px]"
            />
          ) : null}
          <div className="min-w-0">
            <h3 className="text-3xl font-bold tracking-tight text-balance md:text-4xl">{project.title}</h3>
            {project.subtitle && (
              <p className="mt-2 text-base font-medium text-primary text-pretty md:text-lg">{project.subtitle}</p>
            )}
          </div>
        </div>

        {project.description && (
          <p className="mt-5 max-w-4xl leading-relaxed text-muted-foreground text-pretty">{project.description}</p>
        )}

        {(project.playStoreUrl || project.liveUrl) && (
          <div className="mt-7 flex flex-wrap gap-3">
            {project.playStoreUrl && (
              <Button size="lg" className="h-12 rounded-full px-6" asChild>
                <a href={project.playStoreUrl} target="_blank" rel="noopener noreferrer">
                  <Smartphone data-icon="inline-start" aria-hidden="true" />
                  {copy.getApp}
                  <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button size="lg" variant="outline" className="h-12 rounded-full px-6" asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <Globe2 data-icon="inline-start" aria-hidden="true" />
                  {copy.visitWebsite}
                  <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>
        )}
      </div>

      {project.videos?.length ? (
        <div className="px-6 md:px-8 lg:px-10">
          <ProjectVideoShowcase
            projectTitle={project.title}
            videos={project.videos}
            fallbackPoster={project.image}
            isArabic={isArabic}
            featured
          />
        </div>
      ) : null}

      {project.highlights?.length ? (
        <div className="mt-8 border-t border-border bg-muted/30 px-6 py-8 md:px-8 lg:px-10">
          <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-primary">{copy.features}</h4>
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.highlights.map((highlight) => (
              <li key={highlight.title} className="flex gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h5 className="font-semibold text-foreground">{highlight.title}</h5>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{highlight.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {project.techHighlights?.length || project.tags.length ? (
        <div className="grid gap-8 border-t border-border px-6 py-8 md:px-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:px-10">
          {project.techHighlights?.length ? (
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">{copy.tech}</h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.techHighlights.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {project.tags.length ? (
            <div className="rounded-xl border border-border bg-muted/40 p-5">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">{copy.stack}</h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="bg-background">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </Card>
  )
}
