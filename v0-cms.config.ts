import { z } from "zod"
import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: "Portfolio Projects",
      schema: defaultSchema.extend({
        position: z.number().int().nonnegative(),
        descriptor: fields.textarea(),
        featured: z.boolean().optional(),
        subtitle: z.string().optional(),
        role: z.string().optional(),
        releaseStatus: z.string().optional(),
        highlights: z.array(z.object({
          title: z.string().min(1),
          description: z.string().min(1),
        })).optional(),
        techHighlights: z.array(z.string().min(1)).optional(),
        sourceUrl: fields.url().optional(),
        sourceLabel: z.string().optional(),
        liveUrl: fields.url().optional(),
        liveLabel: z.string().optional(),
        playStoreUrl: fields.url().optional(),
        previewUrl: fields.url().optional(),
        videos: z.array(z.object({
          title: z.string().min(1),
          videoUrl: fields.url(),
          poster: fields.image().optional(),
          duration: z.string().optional(),
          orientation: z.enum(["horizontal", "vertical"]).optional(),
          captionsUrl: fields.url().optional(),
          captionsLanguage: z.enum(["ar", "en"]).optional(),
        })).optional(),
        demoAccess: z.object({
          notice: z.string(),
          accounts: z.array(z.object({
            role: z.string(),
            email: z.string().email(),
            password: z.string(),
            accessScope: z.string(),
          })),
        }).optional(),
      }),
    }),
  },
})
