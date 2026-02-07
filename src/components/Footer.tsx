'use client';

import Link from 'next/link';
import { Github, Heart } from 'lucide-react';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        // Subtle animation on scroll into view
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in');
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (footerRef.current) {
            observer.observe(footerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <footer ref={footerRef} className="bg-gray-50 border-t border-gray-200 mt-auto opacity-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <Image
                                src="/logo.svg"
                                alt="CodeCanvas Logo"
                                width={32}
                                height={32}
                                className="rounded-lg"
                            />
                            <span className="font-mono font-bold text-xl gradient-text">
                                CodeCanvas
                            </span>
                        </Link>
                        <p className="text-gray-600 text-sm">
                            A personal blog exploring technology, entertainment, and random thoughts.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="font-mono font-semibold text-gray-900">Categories</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/forge" className="text-gray-600 hover:text-indigo-500 transition-colors text-sm">
                                    Code Forge
                                </Link>
                            </li>
                            <li>
                                <Link href="/reel" className="text-gray-600 hover:text-rose-500 transition-colors text-sm">
                                    Reel & Play
                                </Link>
                            </li>
                            <li>
                                <Link href="/rambles" className="text-gray-600 hover:text-teal-500 transition-colors text-sm">
                                    Byte Rambles
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div className="space-y-4">
                        <h3 className="font-mono font-semibold text-gray-900">Connect</h3>
                        <div className="flex items-center gap-4">
                            <a
                                href="https://github.com/Kanadb30"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 bg-gray-100 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-200 transition-all"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} CodeCanvas. All rights reserved.
                    </p>
                    <p className="flex items-center gap-1 text-gray-500 text-sm">
                        Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> by{' '}
                        <span className="font-cursive text-lg text-indigo-500">Kanad</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
