import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const postsCollection = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/posts',
    // IDは拡張子を除いたパスにする（例: Notion/notion-useful-tips）。
    // 既定のIDは小文字に変換されるので、URLが変わらないように自分で決める
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    // 将来的に追加可能なフィールド
    // description: z.string().optional(),
    // tags: z.array(z.string()).optional(),
    // draft: z.boolean().default(false),
  }),
});

export const collections = {
  posts: postsCollection,
};
