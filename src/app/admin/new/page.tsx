'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import dynamic from 'next/dynamic';
import { ArrowLeft, Save, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { createPost } from '@/lib/actions';
import type { Category } from '@/db/schema';
import '@uiw/react-md-editor/markdown-editor.css';
import '@uiw/react-markdown-preview/markdown.css';

// Dynamic import for the markdown editor (client-side only)
const MDEditor = dynamic(
    () => import('@uiw/react-md-editor'),
    { ssr: false }
);

const categories: { value: Category; label: string }[] = [
    { value: 'Code Forge', label: 'Code Forge - Tech & Studies' },
    { value: 'Reel & Play', label: 'Reel & Play - Entertainment' },
    { value: 'Byte Rambles', label: 'Byte Rambles - Personal' },
];

export default function NewPostPage() {
    const router = useRouter();
    const { data: session, status } = useSession();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [mounted, setMounted] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        category: 'Code Forge' as Category,
        tags: '',
        content: '# Your Blog Post Title\n\nStart writing your amazing content here...\n\n## Introduction\n\nAdd your introduction paragraph.\n\n## Main Content\n\nWrite your main content here.\n\n```javascript\n// Add code examples like this\nconsole.log("Hello, World!");\n```\n\n## Conclusion\n\nWrap up your post with a conclusion.',
    });

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/admin/login');
        }
    }, [status, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Validate
        if (!formData.title.trim()) {
            setError('Title is required');
            setIsLoading(false);
            return;
        }

        if (!formData.content.trim()) {
            setError('Content is required');
            setIsLoading(false);
            return;
        }

        try {
            await createPost({
                title: formData.title,
                category: formData.category,
                tags: formData.tags,
                content: formData.content,
            });

            router.push('/admin');
            router.refresh();
        } catch (err) {
            setError('Failed to save post. Please try again.');
            setIsLoading(false);
        }
    };

    if (status === 'loading' || !mounted) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
            </div>
        );
    }

    if (!session) {
        return null;
    }

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="flex items-center justify-between mb-8 animate-fade-in">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin"
                        className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">New Post</h1>
                        <p className="text-gray-600">Create a new blog post</p>
                    </div>
                </div>
                <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="w-5 h-5 mr-2" />
                            Publish
                        </>
                    )}
                </button>
            </div>

            {/* Error Message */}
            {error && (
                <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 mb-6 animate-fade-in">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Form Fields */}
                    <div className="space-y-6">
                        {/* Title */}
                        <div className="card">
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                                Title *
                            </label>
                            <input
                                id="title"
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                placeholder="Enter post title"
                            />
                        </div>

                        {/* Category */}
                        <div className="card">
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                                Category *
                            </label>
                            <select
                                id="category"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            >
                                {categories.map((cat) => (
                                    <option key={cat.value} value={cat.value}>
                                        {cat.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Tags */}
                        <div className="card">
                            <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
                                Tags
                            </label>
                            <input
                                id="tags"
                                type="text"
                                value={formData.tags}
                                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                placeholder="React, TypeScript, Tutorial"
                            />
                            <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
                        </div>

                        {/* Tips */}
                        <div className="card bg-indigo-50 border-indigo-100">
                            <h3 className="font-medium text-indigo-900 mb-2">Writing Tips</h3>
                            <ul className="text-sm text-indigo-700 space-y-1">
                                <li>• Use headers (##) to structure your content</li>
                                <li>• Add code blocks with language tags</li>
                                <li>• Include images via external URLs</li>
                                <li>• Preview your post before publishing</li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Column - Editor */}
                    <div className="lg:col-span-2">
                        <div className="card" data-color-mode="light">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Content *
                            </label>
                            {mounted && (
                                <MDEditor
                                    value={formData.content}
                                    onChange={(value) => setFormData({ ...formData, content: value || '' })}
                                    height={600}
                                    preview="edit"
                                />
                            )}
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
