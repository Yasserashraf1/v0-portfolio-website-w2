"use client"

import { useState } from "react"

export function ProjectDescription({ text, isArabic }: { text?: string; isArabic: boolean }) {
  const [expanded, setExpanded] = useState(false)
  if (!text) return null
  const isLong = text.length > 260

  return (
    <div className="flex flex-col items-start gap-1">
      <p className={`leading-relaxed text-muted-foreground text-pretty ${!expanded && isLong ? "line-clamp-4" : ""}`}>{text}</p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {expanded ? (isArabic ? "عرض أقل" : "Show less") : (isArabic ? "اقرأ المزيد" : "Read more")}
        </button>
      )}
    </div>
  )
}
