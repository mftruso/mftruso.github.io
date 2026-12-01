import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        createdAt: z.string(),
        img: z.string().optional(),
        alt: z.string().optional(),
        link: z.string().optional(),
      }),
    }),
  },
})
