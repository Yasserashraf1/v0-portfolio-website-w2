"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ProjectVideoShowcase } from "@/components/project-video-showcase"
import type { PortfolioProject } from "@/components/portfolio-client"
import { Check, ExternalLink, Github, Sparkles, User } from "lucide-react"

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
        playStore: "متجر Google Play",
        live: "زيارة الموقع",
        code: "الكود المصدري",
      }
    : {
        flagship: "Flagship Project",
        features: "Key Features",
        tech: "Technical Highlights",
        stack: "Tech Stack",
        playStore: "Google Play",
        live: "Visit Website",
        code: "Source Code",
      }

  const actions = [
    ...(project.playStoreUrl ? [{ href: project.playStoreUrl, label: copy.playStore, icon: "external" as const }] : []),
    ...(project.liveUrl ? [{ href: project.liveUrl, label: project.liveLabel || copy.live, icon: "external" as const }] : []),
    ...(project.sourceUrl ? [{ href: project.sourceUrl, label: project.sourceLabel || copy.code, icon: "github" as const }] : []),
  ]

  return (
    <Card className="overflow-hidden border-primary/30 bg-background shadow-lg">
      <CardContent className="p-6 md:p-8 lg:p-10">
        <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2">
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

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
          {project.videos?.length ? (
            <ProjectVideoShowcase
              projectTitle={project.title}
              videos={project.videos}
              fallbackPoster={project.image}
              isArabic={isArabic}
              featured
            />
          ) : null}

          <div className="flex flex-col">
            <div className="flex items-start gap-4">
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} app icon`}
                  width={76}
                  height={76}
                  className="h-[76px] w-[76px] shrink-0 rounded-2xl object-cover shadow-sm"
                />
              ) : null}
              <div className="min-w-0">
                <h3 className="text-3xl font-bold tracking-tight md:text-4xl">{project.title}</h3>
                {project.subtitle && (
                  <p className="mt-1.5 text-base font-medium text-primary text-pretty">{project.subtitle}</p>
                )}
              </div>
            </div>

            {project.description && (
              <p className="mt-5 leading-relaxed text-muted-foreground text-pretty">{project.description}</p>
            )}

            {actions.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {actions.map((action, index) => (
                  <Button key={action.href} variant={index === 0 ? "default" : "outline"} asChild>
                    <a href={action.href} target="_blank" rel="noopener noreferrer">
                      {action.icon === "github" ? (
                        <Github className="mr-2 h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
                      )}
                      {action.label}
                    </a>
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>

        {project.highlights?.length ? (
          <div className="mt-10 border-t border-border pt-8">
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
          <div className="mt-8 grid gap-8 border-t border-border pt-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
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
      </CardContent>
    </Card>
  )
}
