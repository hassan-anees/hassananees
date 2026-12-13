// Import utilities from `astro:content`
import { z, defineCollection } from "astro:content";
import { glob } from "astro/loaders";
// Define a `type` and `schema` for each collection
const postsCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/posts/" }),
  schema: z.object({
    title: z.string(),
    pubDate: z.date(),
    description: z.string(),
    author: z.string(),
    image: z
      .object({
        url: z.string(),
        alt: z.string(),
      })
      .optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().optional(),
  }),
});
const workCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/work/" }),
  schema: z.object({
    title: z.string(),
    organization: z.string(),
    period: z.string(),
    category: z.enum(["industry", "research"]),
    startYear: z.number(),
  }),
});

const homeCollection = defineCollection({
  loader: glob({ pattern: "index.md", base: "./src/content/home/" }),
  schema: z.object({
    about: z.array(z.string()),
    educationIntro: z.string(),
    education: z.array(
      z.object({
        date: z.string(),
        degree: z.string(),
        description: z.string(),
      })
    ),
    speakingIntro: z.string(),
    talks: z.array(
      z.object({
        title: z.string(),
        venues: z.array(z.string()),
        description: z.string(),
      })
    ),
  }),
});

// Export a single `collections` object to register your collection(s)
export const collections = {
  posts: postsCollection,
  work: workCollection,
  home: homeCollection,
};
