'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Grid3X3, Plus } from 'lucide-react';
import type { Board } from '@/lib/mockData';

interface BoardCardProps {
    board: Board;
    index?: number;
    onCreateClick?: () => void;
    isCreate?: boolean;
}

export function BoardCard({ board, index = 0 }: BoardCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            className="group cursor-pointer card-hover"
        >
            <Link href={`/boards`}>
                {/* 4-image collage */}
                <div className="relative rounded-2xl overflow-hidden aspect-square bg-aura-surface border border-aura-border group-hover:border-aura-gold transition-colors">
                    <div className="grid grid-cols-2 gap-0.5 h-full">
                        {board.images.slice(0, 4).map((img, i) => (
                            <div key={i} className="relative overflow-hidden">
                                <Image
                                    src={img}
                                    alt=""
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="200px"
                                />
                            </div>
                        ))}
                    </div>
                    {/* Overlay tint */}
                    <div className="absolute inset-0 bg-aura-black/20 group-hover:bg-transparent transition-colors duration-300" />
                    {/* Emoji badge */}
                    <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-xl">
                        {board.emoji}
                    </div>
                </div>
                <div className="mt-2 px-1">
                    <h3 className="text-sm font-semibold text-aura-white group-hover:text-aura-gold transition-colors">
                        {board.name}
                    </h3>
                    <p className="text-xs text-aura-muted mt-0.5 flex items-center gap-1">
                        <Grid3X3 className="w-3 h-3" />
                        {board.postCount} posts
                    </p>
                </div>
            </Link>
        </motion.div>
    );
}

export function CreateBoardCard({ onClick }: { onClick: () => void }) {
    return (
        <motion.button
            onClick={onClick}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group cursor-pointer card-hover w-full text-left"
        >
            <div className="rounded-2xl aspect-square bg-aura-surface border-2 border-dashed border-aura-border group-hover:border-aura-gold transition-colors flex flex-col items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-aura-gold/10 border border-aura-gold/30 flex items-center justify-center group-hover:bg-aura-gold/20 transition-colors">
                    <Plus className="w-6 h-6 text-aura-gold" />
                </div>
                <span className="text-sm text-aura-muted group-hover:text-aura-gold transition-colors font-medium">
                    Create Board
                </span>
            </div>
            <div className="mt-2 px-1">
                <h3 className="text-sm font-semibold text-aura-muted group-hover:text-aura-gold transition-colors">New Board</h3>
            </div>
        </motion.button>
    );
}
