"use client"

import { useId, useRef, useState, type KeyboardEvent } from "react"
import { PlayCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export type ProjectVideo = {
  title: string
  videoUrl: string
  poster?: string
  duration?: string
  orientation?: "horizontal" | "vertical"
  captionsUrl?: string
  captionsLanguage?: "ar" | "en"
}

type ProjectVideoShowcaseProps = {
  projectTitle: string
  videos: ProjectVideo[]
  fallbackPoster?: string
  isArabic: boolean
  featured?: boolean
}

export function ProjectVideoShowcase({ projectTitle, videos, fallbackPoster, isArabic, featured = false }: ProjectVideoShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const active = videos[Math.min(activeIndex, videos.length - 1)]
  const hasMultiple = videos.length > 1
  const panelId = `${baseId}-panel`

  if (!active) return null

  const focusTab = (index: number) => {
    const next = (index + videos.length) % videos.length
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      focusTab(index + 1)
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      focusTab(index - 1)
    } else if (event.key === "Home") {
      event.preventDefault()
      focusTab(0)
    } else if (event.key === "End") {
      event.preventDefault()
      focusTab(videos.length - 1)
    }
  }

  const isVertical = active.orientation === "vertical"

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className={cn("flex items-center justify-between gap-3 border-b border-border", featured ? "px-5 py-4" : "px-4 py-3")}>
        <div className="flex min-w-0 items-center gap-2">
          <PlayCircle className={cn("shrink-0 text-primary", featured ? "h-5 w-5" : "h-4 w-4")} aria-hidden="true" />
          <p className={cn("truncate font-semibold", featured ? "text-base" : "text-sm")}>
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
                ref={(element) => {
                  tabRefs.current[index] = element
                }}
                id={`${baseId}-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "flex-1 whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  featured ? "px-4 py-2 text-sm" : "px-3 py-1.5 text-sm",
                  selected ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {video.title}
              </button>
            )
          })}
        </div>
      )}

      <div
        id={panelId}
        role={hasMultiple ? "tabpanel" : undefined}
        aria-labelledby={hasMultiple ? `${baseId}-tab-${activeIndex}` : undefined}
        className={cn(isVertical && "flex justify-center bg-media")}
      >
        <video
          key={active.videoUrl}
          className={cn(
            "bg-media object-contain",
            isVertical
              ? cn("aspect-[9/16] w-auto max-w-full", featured ? "h-[min(640px,70vh)]" : "h-[min(520px,58vh)]")
              : "aspect-video w-full",
          )}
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
