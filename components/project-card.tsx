"use client"

import { useId, useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ProjectDescription } from "@/components/project-description"
import { ProjectVideoShowcase } from "@/components/project-video-showcase"
import type { PortfolioProject } from "@/components/portfolio-client"
import { ExternalLink, Github, Play, X } from "lucide-react"

type ProjectCardProps = {
  project: PortfolioProject
  isArabic: boolean
}

export function ProjectCard({ project, isArabic }: ProjectCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const videos = project.videos ?? []
  const primaryVideo = videos[0]
  const poster = primaryVideo?.poster || project.image
  const videoCount = videos.length

  const copy = isArabic
    ? {
        watchAria: `شاهد الفيديوهات التوضيحية لمشروع ${project.title}`,
        previewAlt: `معاينة تطبيق ${project.title}`,
        videos: "فيديوهات",
        live: "معاينة مباشرة",
        playStore: "متجر Google Play",
        code: "الكود المصدري",
        preview: "معاينة وتحميل",
        close: "إغلاق",
        dialogSubtitle: "عرض الفيديو التوضيحي",
        demoAccess: "بيانات الدخول التجريبية",
      }
    : {
        watchAria: `Watch ${project.title} demo videos`,
        previewAlt: `${project.title} app preview`,
        videos: "videos",
        live: "Live Demo",
        playStore: "Google Play",
        code: "Source Code",
        preview: "Preview & Download",
        close: "Close",
        dialogSubtitle: "Video walkthrough",
        demoAccess: "Demo Access",
      }

  const actions = [
    ...(project.liveUrl ? [{ href: project.liveUrl, label: project.liveLabel || copy.live, icon: "external" as const }] : []),
    ...(project.playStoreUrl ? [{ href: project.playStoreUrl, label: copy.playStore, icon: "external" as const }] : []),
    ...(project.sourceUrl ? [{ href: project.sourceUrl, label: project.sourceLabel || copy.code, icon: "github" as const }] : []),
    ...(project.previewUrl ? [{ href: project.previewUrl, label: copy.preview, icon: "external" as const }] : []),
  ]

  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
      {primaryVideo ? (
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          aria-haspopup="dialog"
          aria-label={copy.watchAria}
          className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-media focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          {poster ? (
            <>
              <img
                src={poster}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
              />
              <img
                src={poster}
                alt={copy.previewAlt}
                className="relative z-10 h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </>
          ) : null}
          <span className="absolute left-1/2 top-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-primary shadow-lg transition-transform duration-300 group-hover:scale-110">
            <Play className="ms-0.5 h-6 w-6 fill-current" aria-hidden="true" />
          </span>
          <span className="absolute bottom-3 end-3 z-20 rounded-md bg-background/85 px-2 py-0.5 font-mono text-xs font-medium text-foreground backdrop-blur-sm">
            {primaryVideo.duration || (isArabic ? "عرض" : "Demo")}
          </span>
          {videoCount > 1 ? (
            <span className="absolute bottom-3 start-3 z-20 rounded-md bg-background/85 px-2 py-0.5 text-xs font-medium text-foreground backdrop-blur-sm">
              {videoCount} {copy.videos}
            </span>
          ) : null}
        </button>
      ) : null}

      <CardContent className="flex flex-1 flex-col p-6">
        <div className="flex items-start gap-3">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} icon`}
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-border"
            />
          ) : null}
          <div className="min-w-0">
            <h3 className="text-xl font-semibold leading-snug tracking-tight text-card-foreground text-balance">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{project.descriptor}</p>
          </div>
        </div>

        <div className="mt-4">
          <ProjectDescription text={project.description} isArabic={isArabic} />
        </div>

        <div className="mt-auto space-y-4 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="bg-background font-normal">
                {tag}
              </Badge>
            ))}
          </div>
          {actions.length > 0 ? (
            <div className="flex flex-wrap gap-2 border-t border-border pt-4">
              {actions.map((action, index) => (
                <Button key={action.href} size="sm" variant={index === 0 ? "default" : "outline"} asChild>
                  <a href={action.href} target="_blank" rel="noopener noreferrer">
                    {action.icon === "github" ? (
                      <Github className="me-2 h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ExternalLink className="me-2 h-4 w-4" aria-hidden="true" />
                    )}
                    {action.label}
                  </a>
                </Button>
              ))}
            </div>
          ) : null}
        </div>
      </CardContent>

      {primaryVideo ? (
        <dialog
          ref={dialogRef}
          aria-labelledby={titleId}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
          className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(calc(100%-1.5rem),58rem)] overflow-y-auto rounded-2xl border border-border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-media/80 backdrop:backdrop-blur-sm"
        >
          <div className="relative">
            <div className="flex items-start gap-3 border-b border-border p-5 pe-16">
              {project.image ? (
                <img
                  src={project.image}
                  alt=""
                  aria-hidden="true"
                  className="h-10 w-10 shrink-0 rounded-lg object-cover ring-1 ring-border"
                />
              ) : null}
              <div className="min-w-0">
                <h2 id={titleId} className="text-lg font-semibold leading-snug text-balance">
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">{copy.dialogSubtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={copy.close}
              className="absolute end-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="space-y-5 p-5">
              <ProjectVideoShowcase
                projectTitle={project.title}
                videos={videos}
                fallbackPoster={project.image}
                isArabic={isArabic}
                featured
              />

              {project.demoAccess ? (
                <div className="rounded-xl border border-border p-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">{copy.demoAccess}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.demoAccess.notice}</p>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-border text-muted-foreground">
                          <th scope="col" className="px-2 py-2 font-medium">Role</th>
                          <th scope="col" className="px-2 py-2 font-medium">Email</th>
                          <th scope="col" className="px-2 py-2 font-medium">Password</th>
                          <th scope="col" className="px-2 py-2 font-medium">Access scope</th>
                        </tr>
                      </thead>
                      <tbody>
                        {project.demoAccess.accounts.map((account) => (
                          <tr key={account.email} className="border-b border-border last:border-0">
                            <td className="px-2 py-2 align-top">{account.role}</td>
                            <td className="px-2 py-2 align-top">{account.email}</td>
                            <td className="px-2 py-2 align-top"><code>{account.password}</code></td>
                            <td className="px-2 py-2 align-top">{account.accessScope}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}

              {actions.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {actions.map((action, index) => (
                    <Button key={action.href} size="sm" variant={index === 0 ? "default" : "outline"} asChild>
                      <a href={action.href} target="_blank" rel="noopener noreferrer">
                        {action.icon === "github" ? (
                          <Github className="me-2 h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ExternalLink className="me-2 h-4 w-4" aria-hidden="true" />
                        )}
                        {action.label}
                      </a>
                    </Button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </dialog>
      ) : null}
    </Card>
  )
}
