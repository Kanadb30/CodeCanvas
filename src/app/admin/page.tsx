import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Plus, LayoutDashboard, Code2, Film, Coffee } from 'lucide-react';
import { getAllPosts } from '@/lib/actions';
import AdminPostsTable from './AdminPostsTable';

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

export default async function AdminDashboard() {
    const session = await getServerSession();

    if (!session) {
        redirect('/admin/login');
    }

    const posts = await getAllPosts();
    const pinnedCount = posts.filter((p) => p.pinned).length;

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                        <LayoutDashboard className="w-6 h-6 text-indigo-500" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                        <p className="text-gray-600">Manage your blog posts</p>
                    </div>
                </div>
                <Link href="/admin/new" className="btn-primary">
                    <Plus className="w-5 h-5 mr-2" />
                    New Post
                </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="card text-center">
                    <p className="text-3xl font-bold text-gray-900">{posts.length}</p>
                    <p className="text-gray-600 text-sm">Total Posts</p>
                </div>
                <div className="card text-center">
                    <p className="text-3xl font-bold text-indigo-500">{pinnedCount}</p>
                    <p className="text-gray-600 text-sm">Pinned Posts</p>
                </div>
                <div className="card text-center">
                    <p className="text-3xl font-bold text-teal-500">6</p>
                    <p className="text-gray-600 text-sm">Max Pins</p>
                </div>
            </div>

            {/* Pinned Note */}
            {pinnedCount >= 6 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                    <p className="text-yellow-700 text-sm">
                        <strong>Note:</strong> Maximum of 6 posts can be pinned. Unpin a post to pin another.
                    </p>
                </div>
            )}

            {/* No Posts */}
            {posts.length === 0 ? (
                <div className="card text-center py-12">
                    <p className="text-gray-600 mb-4">No blog posts yet. Create your first post!</p>
                    <Link href="/admin/new" className="btn-primary inline-flex">
                        <Plus className="w-5 h-5 mr-2" />
                        Create Post
                    </Link>
                </div>
            ) : (
                <AdminPostsTable posts={posts} pinnedCount={pinnedCount} />
            )}
        </div>
    );
}
