import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Code2, Film, Coffee, Pin } from 'lucide-react';
import { getPinnedPosts } from '@/lib/actions';

const categories = [
  {
    name: 'Code Forge',
    description: 'Tech tutorials & CS concepts',
    href: '/forge',
    icon: Code2,
    color: 'from-indigo-500 to-purple-500',
  },
  {
    name: 'Reel & Play',
    description: 'Movies & game reviews',
    href: '/reel',
    icon: Film,
    color: 'from-rose-500 to-pink-500',
  },
  {
    name: 'Byte Rambles',
    description: 'Random thoughts & musings',
    href: '/rambles',
    icon: Coffee,
    color: 'from-teal-500 to-emerald-500',
  },
];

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

export default async function HomePage() {
  const pinnedPosts = await getPinnedPosts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="text-center py-16 animate-fade-in">
        <div className="mb-6">
          <Image
            src="https://avatars.githubusercontent.com/u/121463644"
            alt="Kanad Bajpai"
            width={120}
            height={120}
            className="rounded-full mx-auto ring-4 ring-indigo-100"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          <span className="text-gray-500">~$</span>{' '}
          <span className="gradient-text">whoami</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          <span className="font-semibold text-gray-900">Kanad Bajpai</span> – Technology enthusiast
          passionate about AI/ML, Cybersecurity, and building efficient algorithms and secure systems.
        </p>
      </section>

      {/* Pinned Posts */}
      <section className="py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Pin className="w-6 h-6 text-indigo-500" />
            Pinned Posts
          </h2>
        </div>

        {pinnedPosts.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-600">No pinned posts yet. Pin some posts from the admin dashboard!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pinnedPosts.map((post) => {
              const Icon = getCategoryIcon(post.category);
              return (
                <Link key={post.id} href={`/blog/${post.slug}`} className="card group animate-fade-in">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`badge ${getCategoryBadge(post.category)}`}>
                      <Icon className="w-3 h-3 mr-1" />
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-indigo-500 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Explore Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                href={category.href}
                className="card group relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{category.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                <span className="inline-flex items-center text-sm text-indigo-500 group-hover:gap-2 transition-all">
                  Browse posts <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
