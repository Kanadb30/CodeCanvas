import { pgTable, serial, text, timestamp, boolean, varchar } from 'drizzle-orm/pg-core';

// Blog post categories
export type Category = 'Code Forge' | 'Reel & Play' | 'Byte Rambles';

// Posts table schema
export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  title: varchar('title', { length: 255 }).notNull(),
  content: text('content').notNull(),
  category: varchar('category', { length: 50 }).notNull().$type<Category>(),
  tags: text('tags').array().notNull().default([]),
  excerpt: text('excerpt'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  pinned: boolean('pinned').notNull().default(false),
});

// TypeScript types derived from schema
export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;
