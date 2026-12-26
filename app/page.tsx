import Portfolio, { type PortfolioProject } from "@/components/portfolio-client"
import { cms } from "@/lib/cms"

export default async function Page() {
  const entries = await cms.getEntries("projects")
  const projects: PortfolioProject[] = entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => a.data.position - b.data.position)
    .map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      description: entry.data.description,
      tags: entry.data.tags,
      image: entry.data.image,
      descriptor: entry.data.descriptor,
      featured: entry.data.featured,
      subtitle: entry.data.subtitle,
      role: entry.data.role,
      releaseStatus: entry.data.releaseStatus,
      highlights: entry.data.highlights,
      techHighlights: entry.data.techHighlights,
      sourceUrl: entry.data.sourceUrl,
      sourceLabel: entry.data.sourceLabel,
      liveUrl: entry.data.liveUrl,
      liveLabel: entry.data.liveLabel,
      playStoreUrl: entry.data.playStoreUrl,
      previewUrl: entry.data.previewUrl,
      videos: entry.data.videos,
      demoAccess: entry.data.demoAccess,
    }))

  return <Portfolio projects={projects} />
}
