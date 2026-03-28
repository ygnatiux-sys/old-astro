import { defineCollection, z } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    thumbnail: z.string().optional(),
    layout_size: z.enum(['hero', 'medium', 'small']).default('medium'),
    post_type: z.enum(['blog', 'podcast', 'video_yt']).default('blog'),
    font_style: z.enum(['sans', 'inter', 'garamond', 'baskerville', 'cinzel']).default('sans'),
  }),
});

export const collections = {
  'blog': blogCollection,
};