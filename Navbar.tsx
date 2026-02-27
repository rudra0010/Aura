'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, User, Sparkles, Menu, X } from 'lucide-react';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/explore', label: 'Explore' },
    { href: '/boards', label: 'Boards' },
    { href: '/ai-stylist', label: 'AI Stylist' },
    { href: '/create', label: '+ Create' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-lg shadow-black/50' : 'bg-transparent'
                }`}
        >
            <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 flex-shrink-0 group">
                    <Sparkles className="w-5 h-5 text-aura-gold group-hover:rotate-12 transition-transform duration-300" />
                    <span className="font-serif text-2xl font-bold gold-shimmer tracking-widest">AURA</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${link.label === '+ Create'
                                    ? 'bg-aura-gold text-aura-black hover:bg-aura-gold-light font-semibold'
                                    : 'text-aura-muted hover:text-aura-white hover:bg-white/5'
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Search + Icons */}
                <div className="hidden md:flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-aura-muted" />
                        <input
                            type="text"
                            placeholder="Search styles…"
                            className="bg-aura-surface border border-aura-border rounded-full pl-9 pr-4 py-2 text-sm text-aura-white placeholder-aura-muted focus:outline-none focus:border-aura-gold transition-colors w-52"
                        />
                    </div>
                    <button className="w-9 h-9 rounded-full bg-aura-surface border border-aura-border flex items-center justify-center hover:border-aura-gold transition-colors">
                        <Bell className="w-4 h-4 text-aura-muted" />
                    </button>
                    <Link href="/profile" className="w-9 h-9 rounded-full bg-gradient-to-br from-aura-gold to-aura-gold-dim flex items-center justify-center">
                        <User className="w-4 h-4 text-aura-black" />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden w-9 h-9 flex items-center justify-center"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X className="text-aura-white" /> : <Menu className="text-aura-white" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-aura-border"
                    >
                        <div className="px-4 py-4 flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="px-4 py-3 text-sm text-aura-white hover:text-aura-gold transition-colors border-b border-aura-border/50 last:border-0"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
