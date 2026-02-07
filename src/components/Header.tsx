'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Search, Menu, X, Code2, Film, Coffee, FileText, LogOut } from 'lucide-react';

const publicNavLinks = [
    { name: 'Home', href: '/' },
    { name: 'Code Forge', href: '/forge', icon: Code2, color: 'text-indigo-500' },
    { name: 'Reel & Play', href: '/reel', icon: Film, color: 'text-rose-500' },
    { name: 'Byte Rambles', href: '/rambles', icon: Coffee, color: 'text-teal-500' },
];

const adminNavLinks = [
    { name: 'Docs', href: '/docs', icon: FileText, color: 'text-gray-500' },
];

export default function Header() {
    const { data: session } = useSession();
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Combine links based on auth status
    const navLinks = session ? [...publicNavLinks, ...adminNavLinks] : publicNavLinks;

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
        }
    };

    const handleLogout = async () => {
        await signOut({ redirect: false });
        router.push('/');
        router.refresh();
    };

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <Image
                            src="/logo.svg"
                            alt="CodeCanvas"
                            width={32}
                            height={32}
                            className="rounded-lg"
                        />
                        <span className="font-mono font-bold text-xl gradient-text">
                            CodeCanvas
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 transition-colors font-medium text-sm"
                            >
                                {link.icon && <link.icon className={`w-4 h-4 ${link.color}`} />}
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Search Bar + Logout */}
                    <div className="hidden md:flex items-center gap-4">
                        <form onSubmit={handleSearch}>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search posts..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 pr-4 py-2 w-64 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                />
                            </div>
                        </form>

                        {/* Logout Button - Only visible when logged in */}
                        {session && (
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors font-medium text-sm"
                                title="Logout"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 text-gray-600 hover:text-gray-900"
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-gray-200 animate-slide-up">
                    <div className="px-4 py-4 space-y-3">
                        {/* Mobile Search */}
                        <form onSubmit={handleSearch} className="mb-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search posts..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 pr-4 py-2 w-full bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                            </div>
                        </form>

                        {/* Mobile Nav Links */}
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="flex items-center gap-2 py-2 text-gray-600 hover:text-gray-900 transition-colors font-medium"
                            >
                                {link.icon && <link.icon className={`w-5 h-5 ${link.color}`} />}
                                {link.name}
                            </Link>
                        ))}

                        {/* Mobile Logout Button */}
                        {session && (
                            <button
                                onClick={() => {
                                    setIsMenuOpen(false);
                                    handleLogout();
                                }}
                                className="flex items-center gap-2 py-2 w-full text-red-500 hover:text-red-600 transition-colors font-medium"
                            >
                                <LogOut className="w-5 h-5" />
                                Logout
                            </button>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}
