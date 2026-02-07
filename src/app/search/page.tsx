import Link from 'next/link';
import { Search, Code2, Film, Coffee, Calendar, Clock } from 'lucide-react';
import { searchPosts, getAllPosts } from '@/lib/actions';

// Calculate read time
function calculateReadTime(content: string): string {
    const wordsPerMinute = 200;
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
}

const getCategoryInfo = (category: string) => {
    switch (category) {
        case 'Code Forge':
            return { icon: Code2, badge: 'badge-forge' };
        case 'Reel & Play':
            return { icon: Film, badge: 'badge-reel' };
        case 'Byte Rambles':
            return { icon: Coffee, badge: 'badge-rambles' };
        default:
            return { icon: Code2, badge: 'badge-forge' };
    }
};

export default async function SearchPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const { q: query = '' } = await searchParams;
    const posts = query ? await searchPosts(query) : await getAllPosts();

    // Get all unique tags from posts
    const allTags = [...new Set(posts.flatMap((post) => post.tags))].slice(0, 10);

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="mb-8 animate-fade-in">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                        <Search className="w-6 h-6 text-indigo-500" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Search Posts</h1>
                        <p className="text-gray-600">Find articles by title, content, or tags</p>
                    </div>
                </div>
            </div>

            {/* Search Form */}
            <form action="/search" method="GET" className="mb-8">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        name="q"
                        defaultValue={query}
                        placeholder="Search for posts..."
                        className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    />
                </div>
            </form>

            {/* Popular Tags */}
            {allTags.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-sm font-medium text-gray-600 mb-3">Popular Tags</h2>
                    <div className="flex flex-wrap gap-2">
                        {allTags.map((tag) => (
                            <Link
                                key={tag}
                                href={`/search?q=${encodeURIComponent(tag)}`}
                                className={`tag ${query === tag ? 'bg-indigo-500 text-white' : ''}`}
                            >
                                {tag}
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* Results */}
            <div className="space-y-6">
                {query && (
                    <p className="text-gray-600">
                        {posts.length} result{posts.length !== 1 ? 's' : ''} for &quot;{query}&quot;
                    </p>
                )}

                {posts.length === 0 ? (
                    <div className="card text-center py-12">
                        <p className="text-gray-600">
                            {query ? 'No posts found. Try a different search term.' : 'No posts yet.'}
                        </p>
                    </div>
                ) : (
                    posts.map((post) => {
                        const categoryInfo = getCategoryInfo(post.category);
                        const CategoryIcon = categoryInfo.icon;

                        return (
                            <Link key={post.id} href={`/blog/${post.slug}`} className="card group block animate-fade-in">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className={`badge ${categoryInfo.badge}`}>
                                        <CategoryIcon className="w-3 h-3 mr-1" />
                                        {post.category}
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
                                <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-indigo-500 transition-colors">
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
                            </Link>
                        );
                    })
                )}
            </div>
        </div>
    );
}
