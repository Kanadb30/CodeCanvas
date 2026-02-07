import Link from 'next/link';
import { Coffee, ArrowLeft, Calendar, Clock } from 'lucide-react';
import { getPostsByCategory } from '@/lib/actions';
import type { Category } from '@/db/schema';

// Calculate read time
function calculateReadTime(content: string): string {
    const wordsPerMinute = 200;
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
}

export default async function RamblesPage() {
    const posts = await getPostsByCategory('Byte Rambles' as Category);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="mb-12 animate-fade-in">
                <Link href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                </Link>
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center">
                        <Coffee className="w-7 h-7 text-teal-500" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Byte Rambles</h1>
                        <p className="text-gray-600">Personal thoughts, reflections, and random musings</p>
                    </div>
                </div>
            </div>

            {/* Posts */}
            {posts.length === 0 ? (
                <div className="card text-center py-12">
                    <p className="text-gray-600">No posts in this category yet. Check back soon!</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {posts.map((post) => (
                        <Link key={post.id} href={`/blog/${post.slug}`} className="card group animate-fade-in">
                            <div className="flex flex-col md:flex-row md:items-start gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="badge badge-rambles">
                                            <Coffee className="w-3 h-3 mr-1" />
                                            Byte Rambles
                                        </span>
                                        <span className="flex items-center text-xs text-gray-500">
                                            <Calendar className="w-3 h-3 mr-1" />
                                            {new Date(post.createdAt).toLocaleDateString()}
                                        </span>
                                        <span className="flex items-center text-xs text-gray-500">
                                            <Clock className="w-3 h-3 mr-1" />
                                            {calculateReadTime(post.content)}
                                        </span>
                                    </div>
                                    <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-teal-500 transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="text-gray-600 mb-3 line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {post.tags.map((tag) => (
                                            <span key={tag} className="tag">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
