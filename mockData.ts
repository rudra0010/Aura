export interface Post {
    id: string;
    image: string;
    title: string;
    category: string;
    tags: string[];
    likes: number;
    saves: number;
    creator: string;
    creatorAvatar: string;
    height: 'tall' | 'medium' | 'short';
}

export interface Product {
    id: string;
    name: string;
    category: 'top' | 'bottom' | 'shoes' | 'jewellery' | 'bag' | 'outerwear';
    price: number;
    image: string;
    brand: string;
    buyLink: string;
}

export interface Board {
    id: string;
    name: string;
    postCount: number;
    images: string[];
    emoji: string;
}

export interface OutfitLook {
    id: string;
    occasion: string;
    mood: string;
    mainImage: string;
    caption: string;
    items: {
        category: string;
        name: string;
        price: number;
        image: string;
    }[];
}

// ─── Inspiration Posts ────────────────────────────────────────────────────────
export const mockPosts: Post[] = [
    {
        id: '1',
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
        title: 'Dark Academia Evening Gown',
        category: 'Formal',
        tags: ['#darkacademia', '#eveningwear', '#luxury'],
        likes: 2341,
        saves: 892,
        creator: 'Aria Styles',
        creatorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
        height: 'tall',
    },
    {
        id: '2',
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
        title: 'Soft Girl Pastel Moment',
        category: 'Casual',
        tags: ['#softgirl', '#pastel', '#aesthetic'],
        likes: 1876,
        saves: 654,
        creator: 'Luna Rose',
        creatorAvatar: 'https://images.unsplash.com/photo-1503185912284-5271ff81b9a8?w=100&q=80',
        height: 'medium',
    },
    {
        id: '3',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
        title: 'Golden Hour Bridal',
        category: 'Wedding',
        tags: ['#bridalstyle', '#weddinginspo', '#goldenhour'],
        likes: 4523,
        saves: 2341,
        creator: 'Meera Kapoor',
        creatorAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80',
        height: 'tall',
    },
    {
        id: '4',
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80',
        title: 'Street Chic Monochrome',
        category: 'Street',
        tags: ['#streetstyle', '#monochrome', '#urban'],
        likes: 987,
        saves: 345,
        creator: 'Zara Khan',
        creatorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
        height: 'short',
    },
    {
        id: '5',
        image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80',
        title: 'Festival Boho Goddess',
        category: 'Festival',
        tags: ['#festivallook', '#boho', '#SneakerStyle'],
        likes: 3201,
        saves: 1205,
        creator: 'Priya S.',
        creatorAvatar: 'https://images.unsplash.com/photo-1502766793782-92b65aada3aa?w=100&q=80',
        height: 'medium',
    },
    {
        id: '6',
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80',
        title: 'Royal Blue Drama',
        category: 'Royal',
        tags: ['#royalstyle', '#dramatic', '#blue'],
        likes: 5678,
        saves: 3421,
        creator: 'Divya R.',
        creatorAvatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&q=80',
        height: 'tall',
    },
    {
        id: '7',
        image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80',
        title: 'Minimal Luxe Afternoon',
        category: 'Minimal',
        tags: ['#minimal', '#luxe', '#quiet'],
        likes: 2109,
        saves: 876,
        creator: 'Aisha M.',
        creatorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&q=80',
        height: 'medium',
    },
    {
        id: '8',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80',
        title: 'Corporate Power Look',
        category: 'Formal',
        tags: ['#officestyle', '#powersuit', '#boss'],
        likes: 1543,
        saves: 678,
        creator: 'Sofia Chen',
        creatorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80',
        height: 'short',
    },
    {
        id: '9',
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
        title: 'Summer Blossom Fit',
        category: 'Casual',
        tags: ['#summervibes', '#floral', '#breezy'],
        likes: 2876,
        saves: 1102,
        creator: 'Noor Ali',
        creatorAvatar: 'https://images.unsplash.com/photo-1484684096794-03e905c3e73e?w=100&q=80',
        height: 'tall',
    },
    {
        id: '10',
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
        title: 'Indie Street Grunge',
        category: 'Street',
        tags: ['#grunge', '#indie', '#streetcore'],
        likes: 1234,
        saves: 456,
        creator: 'Mia Torres',
        creatorAvatar: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=100&q=80',
        height: 'medium',
    },
    {
        id: '11',
        image: 'https://images.unsplash.com/photo-1511685104851-ef19d6c92f8c?w=600&q=80',
        title: 'Bride in Ivory',
        category: 'Wedding',
        tags: ['#bridaltradition', '#ivory', '#glam'],
        likes: 6789,
        saves: 4523,
        creator: 'Komal S.',
        creatorAvatar: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=100&q=80',
        height: 'tall',
    },
    {
        id: '12',
        image: 'https://images.unsplash.com/photo-1594938298603-d5814e5f1d4d?w=600&q=80',
        title: 'Neon Night Out',
        category: 'Festival',
        tags: ['#neon', '#nightout', '#party'],
        likes: 3456,
        saves: 1678,
        creator: 'Riya Shah',
        creatorAvatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=100&q=80',
        height: 'short',
    },
    {
        id: '13',
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
        title: 'Timeless Trench Coat',
        category: 'Casual',
        tags: ['#trenchcoat', '#classic', '#parisian'],
        likes: 3910,
        saves: 1890,
        creator: 'Lena Berg',
        creatorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
        height: 'medium',
    },
    {
        id: '14',
        image: 'https://images.unsplash.com/photo-1585914924626-15adac1e6402?w=600&q=80',
        title: 'Ethnic Royal Ensemble',
        category: 'Royal',
        tags: ['#ethnic', '#royal', '#FestiveLook'],
        likes: 7123,
        saves: 5001,
        creator: 'Ananya P.',
        creatorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80',
        height: 'tall',
    },
    {
        id: '15',
        image: 'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?w=600&q=80',
        title: 'Athleisure Gold Rush',
        category: 'Casual',
        tags: ['#athleisure', '#sporty', '#gold'],
        likes: 1890,
        saves: 734,
        creator: 'Keiko Tan',
        creatorAvatar: 'https://images.unsplash.com/photo-1474978528675-4a50a4508dc6?w=100&q=80',
        height: 'short',
    },
    {
        id: '16',
        image: 'https://images.unsplash.com/photo-1614251055880-ee96e4803393?w=600&q=80',
        title: 'Desert Dusk Silhouette',
        category: 'Minimal',
        tags: ['#desert', '#dusk', '#silhouette'],
        likes: 4201,
        saves: 2109,
        creator: 'Isabelle V.',
        creatorAvatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&q=80',
        height: 'tall',
    },
];

// ─── Products ─────────────────────────────────────────────────────────────────
export const mockProducts: Product[] = [
    { id: 'p1', name: 'Velvet Blazer', category: 'top', price: 2499, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80', brand: 'Zara', buyLink: '#' },
    { id: 'p2', name: 'High-waist Trousers', category: 'bottom', price: 1799, image: 'https://images.unsplash.com/photo-1594938235150-50c9e5db0e6f?w=400&q=80', brand: 'H&M', buyLink: '#' },
    { id: 'p3', name: 'Platform Heels', category: 'shoes', price: 3299, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80', brand: 'Steve Madden', buyLink: '#' },
    { id: 'p4', name: 'Gold Layered Necklace', category: 'jewellery', price: 899, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80', brand: 'Tanishq', buyLink: '#' },
    { id: 'p5', name: 'Silk Slip Dress', category: 'top', price: 4199, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80', brand: 'MANGO', buyLink: '#' },
    { id: 'p6', name: 'Wide-leg Palazzo', category: 'bottom', price: 1299, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80', brand: 'ONLY', buyLink: '#' },
    { id: 'p7', name: 'Block Heel Boots', category: 'shoes', price: 3999, image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&q=80', brand: 'Aldo', buyLink: '#' },
    { id: 'p8', name: 'Diamond Studs', category: 'jewellery', price: 1499, image: 'https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=400&q=80', brand: 'Kalyan', buyLink: '#' },
    { id: 'p9', name: 'Crop Linen Top', category: 'top', price: 799, image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?w=400&q=80', brand: 'Westside', buyLink: '#' },
    { id: 'p10', name: 'Pleated Midi Skirt', category: 'bottom', price: 1599, image: 'https://images.unsplash.com/photo-1583496661160-fb5886a773e1?w=400&q=80', brand: 'Vero Moda', buyLink: '#' },
    { id: 'p11', name: 'Chunky Sneakers', category: 'shoes', price: 4499, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80', brand: 'Nike', buyLink: '#' },
    { id: 'p12', name: 'Pearl Drop Earrings', category: 'jewellery', price: 649, image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&q=80', brand: 'Tribe Amrapali', buyLink: '#' },
];

// ─── Boards ───────────────────────────────────────────────────────────────────
export const mockBoards: Board[] = [
    {
        id: 'b1',
        name: 'Wedding Inspo',
        postCount: 47,
        emoji: '💍',
        images: [
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80',
            'https://images.unsplash.com/photo-1511685104851-ef19d6c92f8c?w=300&q=80',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80',
            'https://images.unsplash.com/photo-1585914924626-15adac1e6402?w=300&q=80',
        ],
    },
    {
        id: 'b2',
        name: 'Street Style',
        postCount: 34,
        emoji: '🧥',
        images: [
            'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&q=80',
            'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&q=80',
            'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=300&q=80',
            'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&q=80',
        ],
    },
    {
        id: 'b3',
        name: 'Minimal Luxe',
        postCount: 21,
        emoji: '🤍',
        images: [
            'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=300&q=80',
            'https://images.unsplash.com/photo-1614251055880-ee96e4803393?w=300&q=80',
            'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&q=80',
            'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?w=300&q=80',
        ],
    },
    {
        id: 'b4',
        name: 'Festival Looks',
        postCount: 58,
        emoji: '✨',
        images: [
            'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&q=80',
            'https://images.unsplash.com/photo-1594938298603-d5814e5f1d4d?w=300&q=80',
            'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=300&q=80',
            'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&q=80',
        ],
    },
    {
        id: 'b5',
        name: 'Royal Collection',
        postCount: 29,
        emoji: '👑',
        images: [
            'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=300&q=80',
            'https://images.unsplash.com/photo-1585914924626-15adac1e6402?w=300&q=80',
            'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&q=80',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80',
        ],
    },
    {
        id: 'b6',
        name: 'Casual Chic',
        postCount: 43,
        emoji: '☁️',
        images: [
            'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&q=80',
            'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&q=80',
            'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&q=80',
            'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?w=300&q=80',
        ],
    },
];

// ─── AI Stylist Outfit Presets ─────────────────────────────────────────────────
export const outfitPresets: Record<string, OutfitLook> = {
    'party-bold': {
        id: 'ol1',
        occasion: 'Party',
        mood: 'Bold',
        mainImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&q=80',
        caption: 'Walking in like the main character I always was ✨🔥 #BoldAndBeautiful #PartyVibes #AURA',
        items: [
            { category: 'Top', name: 'Sequin Halter Top', price: 1899, image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?w=300&q=80' },
            { category: 'Bottom', name: 'High-Slit Midi Skirt', price: 2299, image: 'https://images.unsplash.com/photo-1583496661160-fb5886a773e1?w=300&q=80' },
            { category: 'Shoes', name: 'Strappy Stilettos', price: 3499, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&q=80' },
            { category: 'Jewellery', name: 'Statement Gold Hoops', price: 999, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&q=80' },
        ],
    },
    'party-soft': {
        id: 'ol2',
        occasion: 'Party',
        mood: 'Soft',
        mainImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
        caption: 'Soft girl era loading... 🌸💕 Floating through the night like a dream #SoftGirlVibes #AURA',
        items: [
            { category: 'Top', name: 'Blush Satin Cami Dress', price: 3199, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&q=80' },
            { category: 'Bottom', name: 'Organza Overlay Skirt', price: 1499, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80' },
            { category: 'Shoes', name: 'Block Heel Mules', price: 2799, image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=300&q=80' },
            { category: 'Jewellery', name: 'Rose Quartz Pendant', price: 749, image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=300&q=80' },
        ],
    },
    'wedding-romantic': {
        id: 'ol3',
        occasion: 'Wedding',
        mood: 'Romantic',
        mainImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        caption: 'A love story dressed in gold and pearls 💍🌹 #BridalDreams #WeddingInspo #AURA',
        items: [
            { category: 'Top', name: 'Embroidered Lehenga Blouse', price: 4999, image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?w=300&q=80' },
            { category: 'Bottom', name: 'Bridal Lehenga Skirt', price: 12999, image: 'https://images.unsplash.com/photo-1583496661160-fb5886a773e1?w=300&q=80' },
            { category: 'Shoes', name: 'Gold Juttis', price: 1999, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&q=80' },
            { category: 'Jewellery', name: 'Kundan Bridal Set', price: 5499, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&q=80' },
        ],
    },
    'casual-minimal': {
        id: 'ol4',
        occasion: 'Casual',
        mood: 'Minimal',
        mainImage: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=800&q=80',
        caption: 'Less is more, darling 🤍 Clean lines, quiet confidence. #MinimalistFashion #AURA',
        items: [
            { category: 'Top', name: 'Oversized White Shirt', price: 1299, image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?w=300&q=80' },
            { category: 'Bottom', name: 'Straight-leg Trousers', price: 1799, image: 'https://images.unsplash.com/photo-1594938235150-50c9e5db0e6f?w=300&q=80' },
            { category: 'Shoes', name: 'White Leather Sneakers', price: 3499, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80' },
            { category: 'Jewellery', name: 'Gold Stacking Rings', price: 599, image: 'https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=300&q=80' },
        ],
    },
    'office-minimal': {
        id: 'ol5',
        occasion: 'Office',
        mood: 'Minimal',
        mainImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80',
        caption: 'Board meetings hit different when you look this good 💼✨ #WorkWear #PowerDressing #AURA',
        items: [
            { category: 'Top', name: 'Tailored Blazer', price: 2499, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&q=80' },
            { category: 'Bottom', name: 'Pencil Skirt', price: 1499, image: 'https://images.unsplash.com/photo-1583496661160-fb5886a773e1?w=300&q=80' },
            { category: 'Shoes', name: 'Block Heel Pumps', price: 2999, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&q=80' },
            { category: 'Jewellery', name: 'Pearl Stud Earrings', price: 849, image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=300&q=80' },
        ],
    },
    'festival-edgy': {
        id: 'ol6',
        occasion: 'Festival',
        mood: 'Edgy',
        mainImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80',
        caption: 'Festival mode: activated 🎪🔥 Dancing till the stars go home #FestivalFashion #AURA',
        items: [
            { category: 'Top', name: 'Embellished Crop Top', price: 1299, image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?w=300&q=80' },
            { category: 'Bottom', name: 'Sequin Mini Skirt', price: 1799, image: 'https://images.unsplash.com/photo-1594938235150-50c9e5db0e6f?w=300&q=80' },
            { category: 'Shoes', name: 'Studded Ankle Boots', price: 4299, image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=300&q=80' },
            { category: 'Jewellery', name: 'Layered Chain Necklace', price: 799, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&q=80' },
        ],
    },
};

export function getOutfitPreset(occasion: string, mood: string): OutfitLook {
    const key = `${occasion.toLowerCase()}-${mood.toLowerCase()}`;
    return outfitPresets[key] || outfitPresets['casual-minimal'];
}

export const categories = ['All', 'Casual', 'Formal', 'Wedding', 'Street', 'Royal', 'Festival', 'Minimal'];
export const trendingTags = ['#SoftGirl', '#FestiveLook', '#SneakerStyle', '#BridalChic', '#PowerDressing', '#Boho', '#Minimal', '#DarkAcademia', '#StreetCore', '#RoyalVibes'];
