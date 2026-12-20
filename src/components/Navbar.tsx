'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useScrollStore } from '@/store/useScrollStore';
import { NAV_ITEMS, PERSONAL } from '@/lib/constants';
import Magnetic from './Magnetic';

export default function Navbar() {
  const activeSection = useScrollStore((s) => s.activeSection);
  const setCursorVariant = useScrollStore((s) => s.setCursorVariant);
  const pathname = usePathname();

  const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Only handle scroll anchors when on the home page
    if (pathname !== '/' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      // Navigate to home page with hash
      return; // Let the Link handle it
    }
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth' });
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 md:top-6 z-40 flex justify-center px-4 md:px-6 pointer-events-none">
      <div className="flex items-center justify-between px-3 sm:px-6 py-3 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl backdrop-saturate-150 shadow-[0_10px_35px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.08)] w-full max-w-7xl pointer-events-auto">
        {/* Monogram / Logo */}
        <Magnetic range={40} actionStrength={0.25}>
          <Link
            href="/"
            onClick={() => useScrollStore.getState().setCursor('default', '')}
            className="flex items-center gap-2 group cursor-pointer"
            onMouseEnter={() => useScrollStore.getState().setCursor('action', 'HOME', '#D4A574')}
            onMouseLeave={() => useScrollStore.getState().setCursor('default', '')}
          >
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center font-display font-black text-sm text-background group-hover:scale-105 transition-transform duration-300">
              {PERSONAL.initials}
            </div>
            <span className="font-sans text-sm font-semibold tracking-wide text-text hidden sm:inline-block group-hover:text-accent transition-colors duration-300">
              {PERSONAL.name.toUpperCase()}
            </span>
          </Link>
        </Magnetic>

        {/* Center Nav Items */}
        <nav className="flex items-center gap-4 md:gap-8">
          {NAV_ITEMS.map((item) => {
            // Home button should only appear when we switch to some other page
            if (item.href === '/' && pathname === '/') {
              return null;
            }

            // Determine active state
            const isRoute = item.type === 'route';
            const isActive = isRoute
              ? item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href)
              : pathname === '/' && activeSection === item.href.slice(1);

            if (isRoute) {
              return (
                <Magnetic key={item.href} range={35} actionStrength={0.3}>
                  <Link
                    href={item.href}
                    onClick={() => useScrollStore.getState().setCursor('default', '')}
                    className={`font-sans font-medium text-base transition-all duration-300 relative py-1 cursor-pointer ${
                      isActive ? 'text-accent' : 'text-textMuted hover:text-text'
                    }`}
                    onMouseEnter={() =>
                      useScrollStore.getState().setCursor(
                        'action',
                        item.label.toUpperCase(),
                        item.href === '/' ? '#D4A574' : '#00E5FF'
                      )
                    }
                    onMouseLeave={() => useScrollStore.getState().setCursor('default', '')}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent rounded-full animate-pulse" />
                    )}
                  </Link>
                </Magnetic>
              );
            }

            // Scroll anchor items
            return (
              <Magnetic key={item.href} range={35} actionStrength={0.3}>
                <Link
                  href={pathname === '/' ? item.href : `/${item.href}`}
                  onClick={(e) => handleScrollClick(e, item.href)}
                  className={`font-sans font-medium text-base transition-all duration-300 relative py-1 cursor-pointer ${
                    isActive ? 'text-accent' : 'text-textMuted hover:text-text'
                  }`}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent rounded-full animate-pulse" />
                  )}
                </Link>
              </Magnetic>
            );
          })}
        </nav>

        {/* CTA Contact link */}
        <div className="hidden md:flex items-center">
          <Magnetic range={50} actionStrength={0.25}>
            <Link
              href="/#contact"
              onClick={(e) => handleScrollClick(e, '#contact')}
              className="font-sans text-sm font-medium border border-accent/40 px-4 py-2 rounded-full hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 cursor-pointer"
              onMouseEnter={() => useScrollStore.getState().setCursor('action', 'HELLO', '#00E5FF')}
              onMouseLeave={() => useScrollStore.getState().setCursor('default', '')}
            >
              Get In Touch
            </Link>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}
