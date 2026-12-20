import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Harsh Makwana | AI & Software Developer',
  description: 'Personal tech portfolio of Harsh Makwana, an AI and software developer building intelligent systems, applications, and interactive interfaces.',
  keywords: [
    'Harsh Makwana',
    'AI Developer',
    'Software Developer',
    'Portfolio',
    'Next.js',
    'Three.js',
    'GSAP ScrollTrigger',
    'React Three Fiber',
  ],
  authors: [{ name: 'Harsh Makwana' }],
  metadataBase: new URL('https://harshmakwana.dev'), // Update with actual URL if known
};

import SmoothScroll from '@/components/SmoothScroll';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full bg-background text-foreground selection:bg-accent selection:text-white font-sans relative">
        <SmoothScroll>
          {/* Foreground Content Layer */}
          <div className="relative z-10 w-full min-h-screen flex flex-col pointer-events-auto">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
