'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Bookmark, Share2 } from 'lucide-react';
import type { Post } from '@/lib/mockData';

interface InspirationCardProps {
    post: Post;
    index?: number;
}

function formatNumber(n: number): string {
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
    return String(n);
}

export default function InspirationCard({ post, index = 0 }: InspirationCardProps) {
    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);

    const heightClass =
        post.height === 'tall' ? 'h-80' : post.height === 'medium' ? 'h-60' : 'h-44';

    return (
        <motion.div
            className="masonry-item group relative cursor-pointer card-hover"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
        >
            <Link href={`/product/${post.id}`}>
                <div className={`relative ${heightClass} rounded-2xl overflow-hidden bg-aura-surface`}>
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Top action buttons */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                        <button
                            onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
                            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${liked ? 'bg-red-500 text-white' : 'bg-black/50 text-white hover:bg-red-500'
                                }`}
                        >
                            <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                        </button>
                        <button
                            onClick={(e) => { e.preventDefault(); setSaved(!saved); }}
                            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${saved ? 'bg-aura-gold text-aura-black' : 'bg-black/50 text-white hover:bg-aura-gold hover:text-aura-black'
                                }`}
                        >
                            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                        </button>
                        <button
                            onClick={(e) => e.preventDefault()}
                            className="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-white/20 backdrop-blur-sm"
                        >
                            <Share2 className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Bottom info */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-white text-sm font-medium leading-tight mb-1 font-serif">{post.title}</p>
                        <div className="flex items-center justify-between">
                            <div className="flex gap-1 flex-wrap">
                                {post.tags.slice(0, 2).map((tag) => (
                                    <span key={tag} className="text-xs text-aura-gold">{tag}</span>
                                ))}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-white/70">
                                <span className="flex items-center gap-1">
                                    <Heart className="w-3 h-3" /> {formatNumber(post.likes + (liked ? 1 : 0))}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </Link>

            {/* Creator row */}
            <div className="flex items-center gap-2 mt-2 px-1">
                <Image
                    src={post.creatorAvatar}
                    alt={post.creator}
                    width={20}
                    height={20}
                    className="rounded-full object-cover"
                />
                <span className="text-xs text-aura-muted truncate">{post.creator}</span>
                <span className="ml-auto text-xs text-aura-border">{post.category}</span>
            </div>
        </motion.div>
    );
}
