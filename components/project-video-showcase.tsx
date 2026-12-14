"use client"

import { useId, useState } from "react"
import { PlayCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export type ProjectVideo = {
  title: string
  videoUrl: string
  poster?: string
  duration?: string
  captionsUrl?: string
  captionsLanguage?: "ar" | "en"
}

type ProjectVideoShowcaseProps = {
  projectTitle: string
  videos: ProjectVideo[]
  fallbackPoster?: string
  isArabic: boolean
}

export function ProjectVideoShowcase({ projectTitle, videos, fallbackPoster, isArabic }: ProjectVideoShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const baseId = useId()
  const active = videos[activeIndex]
  const hasMultiple = videos.length > 1
  const panelId = `${baseId}-panel`

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <PlayCircle className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="truncate text-sm font-semibold">
            {hasMultiple
              ? isArabic ? `${videos.length} عروض فيديو` : `${videos.length} video walkthroughs`
              : active.title}
          </p>
        </div>
        {active.duration && (
          <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
            {active.duration}
          </span>
        )}
      </div>

      {hasMultiple && (
        <div
          role="tablist"
          aria-label={isArabic ? `فيديوهات ${projectTitle}` : `${projectTitle} videos`}
          className="flex gap-1 overflow-x-auto border-b border-border bg-muted/40 p-1"
        >
          {videos.map((video, index) => {
            const selected = index === activeIndex
            return (
              <button
                key={video.videoUrl}
                id={`${baseId}-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selected ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {video.title}
              </button>
            )
          })}
        </div>
      )}

      <div id={panelId} role={hasMultiple ? "tabpanel" : undefined} aria-labelledby={hasMultiple ? `${baseId}-tab-${activeIndex}` : undefined}>
        <video
          key={active.videoUrl}
          className="aspect-video w-full bg-foreground object-contain"
          controls
          playsInline
          preload="none"
          poster={active.poster || fallbackPoster}
          aria-label={`${projectTitle}: ${active.title}`}
        >
          <source src={active.videoUrl} type="video/mp4" />
          {active.captionsUrl && (
            <track
              kind="captions"
              src={active.captionsUrl}
              srcLang={active.captionsLanguage || "en"}
              label={active.captionsLanguage === "ar" ? "العربية" : "English"}
              default
            />
          )}
          {isArabic ? "متصفحك لا يدعم تشغيل الفيديو." : "Your browser does not support video playback."}
        </video>
      </div>
    </div>
  )
}
