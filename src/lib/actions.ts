'use server';

import { db, posts } from '@/db';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import type { Category } from '@/db/schema';

// Generate slug from title
function generateSlug(title: string): string {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

// Calculate read time
function calculateReadTime(content: string): string {
    const wordsPerMinute = 200;
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min`;
}

// Create new post
export async function createPost(formData: {
    title: string;
    category: Category;
    tags: string;
    content: string;
}) {
    const slug = generateSlug(formData.title);
    const tagsArray = formData.tags
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

    // Generate excerpt from content (first 150 chars of plain text)
    const excerpt = formData.content
        .replace(/[#*`\[\]!]/g, '')
        .replace(/\n+/g, ' ')
        .trim()
        .substring(0, 150) + '...';

    await db.insert(posts).values({
        slug,
        title: formData.title,
        content: formData.content,
        category: formData.category,
        tags: tagsArray,
        excerpt,
        pinned: false,
    });

    revalidatePath('/');
    revalidatePath('/admin');
    revalidatePath(`/${getCategoryPath(formData.category)}`);
}

// Get all posts
export async function getAllPosts() {
    return await db.select().from(posts).orderBy(posts.createdAt);
}

// Get posts by category
export async function getPostsByCategory(category: Category) {
    return await db.select().from(posts).where(eq(posts.category, category));
}

// Get pinned posts (max 6)
export async function getPinnedPosts() {
    return await db.select().from(posts).where(eq(posts.pinned, true)).limit(6);
}

// Get post by slug
export async function getPostBySlug(slug: string) {
    const result = await db.select().from(posts).where(eq(posts.slug, slug));
    return result[0] || null;
}

// Toggle pin status
export async function togglePin(postId: number, currentPinned: boolean) {
    // If trying to pin, check count first
    if (!currentPinned) {
        const pinnedPosts = await db.select().from(posts).where(eq(posts.pinned, true));
        if (pinnedPosts.length >= 6) {
            throw new Error('Maximum of 6 posts can be pinned');
        }
    }

    await db.update(posts)
        .set({ pinned: !currentPinned })
        .where(eq(posts.id, postId));

    revalidatePath('/');
    revalidatePath('/admin');
}

// Delete post
export async function deletePost(postId: number) {
    await db.delete(posts).where(eq(posts.id, postId));

    revalidatePath('/');
    revalidatePath('/admin');
    revalidatePath('/forge');
    revalidatePath('/reel');
    revalidatePath('/rambles');
}

// Search posts
export async function searchPosts(query: string) {
    const allPosts = await db.select().from(posts);

    if (!query) return allPosts;

    const lowerQuery = query.toLowerCase();
    return allPosts.filter(
        (post) =>
            post.title.toLowerCase().includes(lowerQuery) ||
            post.excerpt?.toLowerCase().includes(lowerQuery) ||
            post.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
}

// Helper to get category path
function getCategoryPath(category: Category): string {
    switch (category) {
        case 'Code Forge':
            return 'forge';
        case 'Reel & Play':
            return 'reel';
        case 'Byte Rambles':
            return 'rambles';
        default:
            return 'forge';
    }
}
