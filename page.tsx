'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, Wand2, RefreshCw, BookmarkPlus, Instagram } from 'lucide-react';
import { getOutfitPreset } from '@/lib/mockData';
import OutfitBreakdown from '@/components/OutfitBreakdown';

const occasions = ['Party', 'Wedding', 'Casual', 'Office', 'Festival'];
const moods = ['Bold', 'Soft', 'Minimal', 'Romantic', 'Edgy'];
const colors = ['#E8C97A', '#F4A7B9', '#A8C5E8', '#B5EAD7', '#FF6B6B', '#C3B1E1', '#FFFFFF', '#1C1C1C'];

type Step = 'occasion' | 'mood' | 'budget' | 'color' | 'loading' | 'result';

export default function AIStylistPage() {
    const [step, setStep] = useState<Step>('occasion');
    const [occasion, setOccasion] = useState('');
    const [mood, setMood] = useState('');
    const [budget, setBudget] = useState(3000);
    const [color, setColor] = useState('');

    const outfit = occasion && mood ? getOutfitPreset(occasion, mood) : null;

    const handleGenerate = () => {
        setStep('loading');
        setTimeout(() => setStep('result'), 2200);
    };

    const reset = () => {
        setStep('occasion');
        setOccasion('');
        setMood('');
        setBudget(3000);
        setColor('');
    };

    const filteredItems = outfit?.items.filter(
        (item) => item.price <= (budget / outfit.items.length) * 2.5
    ) ?? outfit?.items ?? [];

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
                <div className="inline-flex items-center gap-2 bg-aura-gold/10 border border-aura-gold/30 rounded-full px-4 py-2 mb-4">
                    <Sparkles className="w-4 h-4 text-aura-gold" />
                    <span className="text-aura-gold text-sm font-medium">AI-Powered Styling</span>
                </div>
                <h1 className="font-serif text-4xl md:text-5xl font-bold text-aura-white mb-3">
                    Your Personal <span className="gold-shimmer">AI Stylist</span>
                </h1>
                <p className="text-aura-muted text-base max-w-md mx-auto">
                    Tell us your occasion, mood, and budget. We'll create the perfect look just for you.
                </p>
            </motion.div>

            <AnimatePresence mode="wait">
                {/* Step 1: Occasion */}
                {step === 'occasion' && (
                    <motion.div key="occasion" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                        <h2 className="text-xl font-semibold text-aura-white mb-2">What's the occasion?</h2>
                        <p className="text-aura-muted text-sm mb-6">Choose where you're heading</p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-8">
                            {occasions.map((occ) => (
                                <button
                                    key={occ}
                                    onClick={() => setOccasion(occ)}
                                    className={`py-4 px-3 rounded-2xl border text-center transition-all ${occasion === occ
                                            ? 'border-aura-gold bg-aura-gold/10 text-aura-gold'
                                            : 'border-aura-border bg-aura-surface text-aura-muted hover:border-aura-gold/50 hover:text-aura-white'
                                        }`}
                                >
                                    <div className="text-2xl mb-2">
                                        {occ === 'Party' ? '🎉' : occ === 'Wedding' ? '💍' : occ === 'Casual' ? '☁️' : occ === 'Office' ? '💼' : '✨'}
                                    </div>
                                    <span className="text-sm font-medium">{occ}</span>
                                </button>
                            ))}
                        </div>
                        <button
                            disabled={!occasion}
                            onClick={() => setStep('mood')}
                            className="w-full py-3 rounded-xl bg-aura-gold text-aura-black font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-aura-gold-light transition-colors"
                        >
                            Next: Choose Mood →
                        </button>
                    </motion.div>
                )}

                {/* Step 2: Mood */}
                {step === 'mood' && (
                    <motion.div key="mood" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                        <h2 className="text-xl font-semibold text-aura-white mb-2">What's your vibe?</h2>
                        <p className="text-aura-muted text-sm mb-6">Your mood sets the whole look</p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-8">
                            {moods.map((m) => (
                                <button
                                    key={m}
                                    onClick={() => setMood(m)}
                                    className={`py-4 px-3 rounded-2xl border text-center transition-all ${mood === m
                                            ? 'border-aura-gold bg-aura-gold/10 text-aura-gold'
                                            : 'border-aura-border bg-aura-surface text-aura-muted hover:border-aura-gold/50 hover:text-aura-white'
                                        }`}
                                >
                                    <div className="text-2xl mb-2">
                                        {m === 'Bold' ? '🔥' : m === 'Soft' ? '🌸' : m === 'Minimal' ? '🤍' : m === 'Romantic' ? '💕' : '⚡'}
                                    </div>
                                    <span className="text-sm font-medium">{m}</span>
                                </button>
                            ))}
                        </div>
                        <div className="flex gap-3">
                            <button onClick={() => setStep('occasion')} className="px-6 py-3 rounded-xl border border-aura-border text-aura-muted hover:text-aura-white hover:border-aura-white transition-colors">
                                ← Back
                            </button>
                            <button
                                disabled={!mood}
                                onClick={() => setStep('budget')}
                                className="flex-1 py-3 rounded-xl bg-aura-gold text-aura-black font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-aura-gold-light transition-colors"
                            >
                                Next: Set Budget →
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Step 3: Budget + Color */}
                {step === 'budget' && (
                    <motion.div key="budget" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                        <h2 className="text-xl font-semibold text-aura-white mb-2">Budget & Colour</h2>
                        <p className="text-aura-muted text-sm mb-6">Set your spend limit and favourite hue</p>

                        {/* Budget Slider */}
                        <div className="bg-aura-surface border border-aura-border rounded-2xl p-6 mb-4">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-sm text-aura-muted">Budget</span>
                                <span className="font-serif text-xl text-aura-gold font-bold">₹{budget.toLocaleString('en-IN')}</span>
                            </div>
                            <input
                                type="range"
                                min={500}
                                max={10000}
                                step={250}
                                value={budget}
                                onChange={(e) => setBudget(Number(e.target.value))}
                                className="w-full accent-aura-gold"
                            />
                            <div className="flex justify-between text-xs text-aura-muted mt-1">
                                <span>₹500</span>
                                <span>₹10,000</span>
                            </div>
                        </div>

                        {/* Color Picker */}
                        <div className="bg-aura-surface border border-aura-border rounded-2xl p-6 mb-8">
                            <p className="text-sm text-aura-muted mb-4">Preferred colour (optional)</p>
                            <div className="flex flex-wrap gap-3">
                                {colors.map((c) => (
                                    <button
                                        key={c}
                                        onClick={() => setColor(color === c ? '' : c)}
                                        style={{ backgroundColor: c }}
                                        className={`w-9 h-9 rounded-full transition-all ${color === c ? 'ring-2 ring-offset-2 ring-offset-aura-surface ring-aura-gold scale-110' : 'hover:scale-105'
                                            } ${c === '#FFFFFF' ? 'border border-aura-border' : ''}`}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button onClick={() => setStep('mood')} className="px-6 py-3 rounded-xl border border-aura-border text-aura-muted hover:text-aura-white hover:border-aura-white transition-colors">
                                ← Back
                            </button>
                            <button
                                onClick={handleGenerate}
                                className="flex-1 py-3 rounded-xl bg-aura-gold text-aura-black font-bold hover:bg-aura-gold-light transition-colors flex items-center justify-center gap-2"
                            >
                                <Wand2 className="w-4 h-4" />
                                Generate My Look ✨
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Loading State */}
                {step === 'loading' && (
                    <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center py-24 text-center">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                            className="w-16 h-16 mb-6"
                        >
                            <Sparkles className="w-16 h-16 text-aura-gold" />
                        </motion.div>
                        <h2 className="font-serif text-2xl text-aura-white mb-2">AURA is styling you…</h2>
                        <motion.p
                            className="text-aura-muted"
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            Curating the perfect {occasion.toLowerCase()} look for your {mood.toLowerCase()} energy
                        </motion.p>
                    </motion.div>
                )}

                {/* Result */}
                {step === 'result' && outfit && (
                    <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        {/* Summary Badge */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {[occasion, mood, `₹${budget.toLocaleString('en-IN')}`].map((badge) => (
                                <span key={badge} className="tag-chip active">{badge}</span>
                            ))}
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            {/* Main Look Image */}
                            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                                <Image
                                    src={outfit.mainImage}
                                    alt="Your AURA Look"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <p className="text-white font-serif text-lg font-bold">{occasion} Look</p>
                                    <p className="text-aura-gold text-sm">{mood} Mood ✨</p>
                                </div>
                            </div>

                            {/* Breakdown */}
                            <div className="flex flex-col gap-4">
                                <OutfitBreakdown items={outfit.items} />
                            </div>
                        </div>

                        {/* Caption Card */}
                        <div className="bg-aura-surface border border-aura-border rounded-2xl p-5 mb-6">
                            <div className="flex items-center gap-2 mb-3">
                                <Instagram className="w-4 h-4 text-aura-gold" />
                                <span className="text-sm font-medium text-aura-white">Your Instagram Caption</span>
                            </div>
                            <p className="text-aura-muted text-sm italic leading-relaxed">{outfit.caption}</p>
                            <button
                                onClick={() => navigator.clipboard?.writeText(outfit.caption)}
                                className="mt-3 text-xs text-aura-gold hover:underline"
                            >
                                Copy caption
                            </button>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <button
                                onClick={reset}
                                className="flex items-center justify-center gap-2 flex-1 py-3 rounded-xl border border-aura-border text-aura-muted hover:border-aura-gold hover:text-aura-gold transition-colors"
                            >
                                <RefreshCw className="w-4 h-4" />
                                Try Another Look
                            </button>
                            <button className="flex items-center justify-center gap-2 flex-1 py-3 rounded-xl bg-aura-surface border border-aura-gold text-aura-gold hover:bg-aura-gold hover:text-aura-black transition-colors font-medium">
                                <BookmarkPlus className="w-4 h-4" />
                                Save to Board
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Progress Steps Indicator */}
            {!['loading', 'result'].includes(step) && (
                <div className="flex items-center justify-center gap-2 mt-10">
                    {['occasion', 'mood', 'budget'].map((s, i) => (
                        <div
                            key={s}
                            className={`h-1.5 rounded-full transition-all duration-300 ${step === s ? 'w-8 bg-aura-gold' : ['occasion', 'mood', 'budget'].indexOf(step) > i ? 'w-4 bg-aura-gold/60' : 'w-4 bg-aura-border'
                                }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
