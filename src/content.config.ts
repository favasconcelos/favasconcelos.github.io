import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';

import { postFrontmatterSchema, slugFromPath } from './modules/blog/lib/parse-post';

const blog = defineCollection({
  loader: glob({
    base: './src/modules/blog/content/posts',
    pattern: '*.md',
    generateId: ({ entry }) => slugFromPath(entry),
  }),
  schema: postFrontmatterSchema,
});

export const collections = { blog };
