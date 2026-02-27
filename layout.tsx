import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
    title: 'AURA – Smart Fashion Discovery',
    description: 'Discover, save, and shop fashion. Get AI-powered outfit suggestions tailored to your mood, occasion, and budget.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="bg-aura-black min-h-screen">
                <Navbar />
                <main className="pt-16">
                    {children}
                </main>
            </body>
        </html>
    );
}
