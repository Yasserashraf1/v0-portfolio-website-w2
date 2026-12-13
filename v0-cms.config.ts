import { z } from "zod"
import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config"

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: "Portfolio Projects",
      schema: defaultSchema.extend({
        position: z.number().int().nonnegative(),
        descriptor: fields.textarea(),
        sourceUrl: fields.url().optional(),
        sourceLabel: z.string().optional(),
        liveUrl: fields.url().optional(),
        liveLabel: z.string().optional(),
        playStoreUrl: fields.url().optional(),
        previewUrl: fields.url().optional(),
      }),
    }),
  },
})
