import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { ArrowLeft, Calendar, Clock, Code2, Film, Coffee } from 'lucide-react';
import { getPostBySlug } from '@/lib/actions';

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
            return { icon: Code2, badge: 'badge-forge', href: '/forge', color: 'text-indigo-500' };
        case 'Reel & Play':
            return { icon: Film, badge: 'badge-reel', href: '/reel', color: 'text-rose-500' };
        case 'Byte Rambles':
            return { icon: Coffee, badge: 'badge-rambles', href: '/rambles', color: 'text-teal-500' };
        default:
            return { icon: Code2, badge: 'badge-forge', href: '/forge', color: 'text-indigo-500' };
    }
};

export default async function BlogPostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const categoryInfo = getCategoryInfo(post.category);
    const CategoryIcon = categoryInfo.icon;
    const readTime = calculateReadTime(post.content);

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Back Link */}
            <Link
                href={categoryInfo.href}
                className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8 animate-fade-in"
            >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to {post.category}
            </Link>

            {/* Post Header */}
            <header className="mb-8 animate-fade-in">
                <div className="flex items-center gap-4 mb-4">
                    <span className={`badge ${categoryInfo.badge}`}>
                        <CategoryIcon className="w-3 h-3 mr-1" />
                        {post.category}
                    </span>
                    <span className="flex items-center text-sm text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                    <span className="flex items-center text-sm text-gray-500">
                        <Clock className="w-4 h-4 mr-1" />
                        {readTime}
                    </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {post.title}
                </h1>
                <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                    ))}
                </div>
            </header>

            {/* Post Content */}
            <article className="prose prose-lg max-w-none animate-slide-up">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeRaw]}
                    components={{
                        h1: ({ children }) => (
                            <h1 className="text-3xl font-bold text-gray-900 mt-8 mb-4">{children}</h1>
                        ),
                        h2: ({ children }) => (
                            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-3">{children}</h2>
                        ),
                        h3: ({ children }) => (
                            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-2">{children}</h3>
                        ),
                        p: ({ children }) => (
                            <p className="text-gray-700 leading-relaxed mb-4">{children}</p>
                        ),
                        a: ({ href, children }) => (
                            <a href={href} className="text-indigo-500 hover:text-indigo-600 underline">
                                {children}
                            </a>
                        ),
                        ul: ({ children }) => (
                            <ul className="list-disc list-inside mb-4 space-y-1 text-gray-700">{children}</ul>
                        ),
                        ol: ({ children }) => (
                            <ol className="list-decimal list-inside mb-4 space-y-1 text-gray-700">{children}</ol>
                        ),
                        li: ({ children }) => <li className="text-gray-700">{children}</li>,
                        blockquote: ({ children }) => (
                            <blockquote className="border-l-4 border-indigo-500 pl-4 italic text-gray-600 my-4">
                                {children}
                            </blockquote>
                        ),
                        code: ({ className, children }) => {
                            const isInline = !className;
                            if (isInline) {
                                return (
                                    <code className="bg-gray-100 text-indigo-600 px-1.5 py-0.5 rounded text-sm font-mono">
                                        {children}
                                    </code>
                                );
                            }
                            return (
                                <code className="block bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto font-mono text-sm">
                                    {children}
                                </code>
                            );
                        },
                        pre: ({ children }) => (
                            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4">
                                {children}
                            </pre>
                        ),
                        table: ({ children }) => (
                            <div className="overflow-x-auto my-4">
                                <table className="min-w-full border border-gray-200 rounded-lg">
                                    {children}
                                </table>
                            </div>
                        ),
                        th: ({ children }) => (
                            <th className="bg-gray-50 px-4 py-2 text-left font-semibold text-gray-900 border-b">
                                {children}
                            </th>
                        ),
                        td: ({ children }) => (
                            <td className="px-4 py-2 border-b border-gray-100">{children}</td>
                        ),
                        img: ({ src, alt }) => (
                            <img src={src} alt={alt} className="rounded-lg max-w-full h-auto my-4" />
                        ),
                        hr: () => <hr className="my-8 border-gray-200" />,
                    }}
                >
                    {post.content}
                </ReactMarkdown>
            </article>
        </div>
    );
}
