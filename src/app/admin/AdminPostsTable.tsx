'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Pin, PinOff, Edit, Trash2, Code2, Film, Coffee } from 'lucide-react';
import { togglePin, deletePost } from '@/lib/actions';

type Post = {
    id: number;
    slug: string;
    title: string;
    category: string;
    createdAt: Date;
    pinned: boolean;
};

const getCategoryIcon = (category: string) => {
    switch (category) {
        case 'Code Forge':
            return Code2;
        case 'Reel & Play':
            return Film;
        case 'Byte Rambles':
            return Coffee;
        default:
            return Code2;
    }
};

const getCategoryBadge = (category: string) => {
    switch (category) {
        case 'Code Forge':
            return 'badge-forge';
        case 'Reel & Play':
            return 'badge-reel';
        case 'Byte Rambles':
            return 'badge-rambles';
        default:
            return 'badge-forge';
    }
};

export default function AdminPostsTable({
    posts,
    pinnedCount,
}: {
    posts: Post[];
    pinnedCount: number;
}) {
    const [loading, setLoading] = useState<number | null>(null);

    const handleTogglePin = async (postId: number, currentPinned: boolean) => {
        if (!currentPinned && pinnedCount >= 6) {
            alert('Maximum of 6 posts can be pinned. Unpin another post first.');
            return;
        }

        setLoading(postId);
        try {
            await togglePin(postId, currentPinned);
        } catch (error) {
            alert('Failed to update pin status');
        } finally {
            setLoading(null);
        }
    };

    const handleDelete = async (postId: number, title: string) => {
        if (!confirm(`Are you sure you want to delete "${title}"?`)) {
            return;
        }

        setLoading(postId);
        try {
            await deletePost(postId);
        } catch (error) {
            alert('Failed to delete post');
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="card overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Title</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Category</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Date</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status</th>
                            <th className="text-right py-3 px-4 text-sm font-semibold text-gray-900">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map((post) => {
                            const Icon = getCategoryIcon(post.category);
                            const badge = getCategoryBadge(post.category);
                            const isLoading = loading === post.id;

                            return (
                                <tr
                                    key={post.id}
                                    className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${isLoading ? 'opacity-50' : ''}`}
                                >
                                    <td className="py-3 px-4">
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="font-medium text-gray-900 hover:text-indigo-500 transition-colors"
                                        >
                                            {post.title}
                                        </Link>
                                    </td>
                                    <td className="py-3 px-4">
                                        <span className={`badge ${badge}`}>
                                            <Icon className="w-3 h-3 mr-1" />
                                            {post.category}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-gray-600 text-sm">
                                        {new Date(post.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="py-3 px-4">
                                        {post.pinned && (
                                            <span className="inline-flex items-center gap-1 text-indigo-500 text-sm">
                                                <Pin className="w-4 h-4" />
                                                Pinned
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => handleTogglePin(post.id, post.pinned)}
                                                disabled={isLoading || (!post.pinned && pinnedCount >= 6)}
                                                className={`p-2 rounded-lg transition-colors ${post.pinned
                                                        ? 'text-indigo-500 hover:bg-indigo-50'
                                                        : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'
                                                    } ${(!post.pinned && pinnedCount >= 6) || isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                title={post.pinned ? 'Unpin' : 'Pin'}
                                            >
                                                {post.pinned ? <PinOff className="w-4 h-4" /> : <Pin className="w-4 h-4" />}
                                            </button>
                                            <Link
                                                href={`/admin/edit/${post.slug}`}
                                                className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-lg transition-colors"
                                                title="Edit"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(post.id, post.title)}
                                                disabled={isLoading}
                                                className="p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors disabled:opacity-50"
                                                title="Delete"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
