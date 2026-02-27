'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingBag, ExternalLink } from 'lucide-react';

interface OutfitItem {
    category: string;
    name: string;
    price: number;
    image: string;
}

interface OutfitBreakdownProps {
    items: OutfitItem[];
}

export default function OutfitBreakdown({ items }: OutfitBreakdownProps) {
    return (
        <div>
            <h3 className="font-serif text-xl text-aura-white mb-4 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-aura-gold" />
                Outfit Breakdown
            </h3>
            <div className="grid grid-cols-2 gap-3">
                {items.map((item, i) => (
                    <motion.div
                        key={item.category}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-aura-surface border border-aura-border rounded-xl p-3 flex gap-3 items-center group hover:border-aura-gold transition-colors cursor-pointer"
                    >
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover"
                                sizes="64px"
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs text-aura-gold font-medium uppercase tracking-wider mb-1">
                                {item.category}
                            </p>
                            <p className="text-sm text-aura-white font-medium truncate">{item.name}</p>
                            <p className="text-sm text-aura-gold-light font-semibold mt-1">
                                ₹{item.price.toLocaleString('en-IN')}
                            </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-aura-muted group-hover:text-aura-gold transition-colors flex-shrink-0" />
                    </motion.div>
                ))}
            </div>
            <div className="mt-4 flex gap-3">
                <button className="flex-1 py-3 rounded-xl bg-aura-gold text-aura-black font-semibold text-sm hover:bg-aura-gold-light transition-colors">
                    Shop This Look
                </button>
                <button className="flex-1 py-3 rounded-xl border border-aura-gold text-aura-gold font-semibold text-sm hover:bg-aura-gold/10 transition-colors">
                    Buy Similar
                </button>
            </div>
        </div>
    );
}
