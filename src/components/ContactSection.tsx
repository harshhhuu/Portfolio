'use client';

import { useEffect, useRef, useState } from 'react';
import SectionLabel from './SectionLabel';
import { useScrollStore } from '@/store/useScrollStore';
import { PERSONAL, SOCIALS } from '@/lib/constants';
import Magnetic from './Magnetic';

const profiles = [
  { href: SOCIALS.linkedin, label: 'Connect on LinkedIn', color: '#00E5FF' },
  { href: SOCIALS.github, label: 'Visit GitHub', color: '#A855F7' },
].filter(profile => profile.href);

export default function ContactSection() {
  const emailRef = useRef<HTMLAnchorElement>(null);
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    if (!copyStatus) return;
    const timer = window.setTimeout(() => setCopyStatus(''), 3000);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIALS.email);
      setCopyStatus('Copied!');
    } catch {
      if (!emailRef.current) return;
      const range = document.createRange();
      range.selectNodeContents(emailRef.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setCopyStatus('Copy the selected address manually.');
    }
  };

  const setCursor = useScrollStore((s) => s.setCursor);

  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const target = document.querySelector('#hero');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen w-full py-24 md:py-32 px-6 md:px-12 lg:px-24 relative z-10 flex flex-col items-center justify-between bg-background"
    >
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1">
        {/* Left Column Label */}
        <div className="lg:col-span-1">
          <SectionLabel number="03" label="Contact" />
        </div>

        {/* Right Column Content */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-16">
          {/* CTA Header */}
          <div className="flex flex-col gap-6">
            <h2 className="text-5xl sm:text-7xl md:text-8xl font-normal font-serif tracking-tight leading-[1.0] split-text">
              Let&apos;s <span className="italic text-accent">talk.</span>
            </h2>
            <p className="text-textMuted text-lg md:text-xl max-w-lg leading-relaxed mt-4 reveal-on-scroll">
              Email me about internships, collaborations or questions about my projects.
            </p>
          </div>

          {/* Contact Methods */}
          <div className="flex flex-col gap-8 reveal-on-scroll">
            <div className="flex flex-col gap-2">
              <span className="text-base text-textMuted">
                Direct Email
              </span>
              <Magnetic range={50} actionStrength={0.2}>
                <a
                  ref={emailRef}
                  href={`mailto:${SOCIALS.email}`}
                  className="text-[min(7vw,2.25rem)] tracking-tight font-semibold text-white hover:text-accent transition-colors duration-300 cursor-pointer"
                  onMouseEnter={() => setCursor('action', 'EMAIL', '#10B981')}
                  onMouseLeave={() => setCursor('default', '')}
                >
                  {SOCIALS.email}
                </a>
              </Magnetic>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3">
                <button
                  type="button"
                  onClick={copyEmail}
                  onMouseEnter={() => setCursor('hover', '')}
                  onMouseLeave={() => setCursor('default', '')}
                  className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-4 py-2 text-sm font-medium hover:bg-accent hover:text-background transition-colors duration-300"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current" strokeWidth="1.7">
                    <rect x="9" y="9" width="12" height="12" rx="2" />
                    <path d="M15 6V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h1" />
                  </svg>
                  Copy email
                </button>
                <span role="status" className="text-sm text-accent">{copyStatus}</span>
              </div>
            </div>

            {profiles.length > 0 && (
              <div className="flex flex-wrap gap-x-10 gap-y-4">
                {profiles.map(({ href, label, color }) => (
                  <Magnetic key={href} range={35} actionStrength={0.25}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base text-textMuted hover:text-accent transition-colors duration-300 cursor-pointer"
                      onMouseEnter={() => setCursor('action', 'VISIT', color)}
                      onMouseLeave={() => setCursor('default', '')}
                    >
                      {label} <span aria-hidden="true">↗</span>
                    </a>
                  </Magnetic>
                ))}
              </div>
            )}
          </div>

          {/* Empty Space for the 3D Object at the bottom */}
          <div className="h-4" />
        </div>
      </div>

      {/* Footer bottom details */}
      <div className="max-w-6xl w-full mx-auto border-t border-border-custom pt-8 mt-16 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-textMuted">
        <span>© 2026 {PERSONAL.name.toUpperCase()} · ALL RIGHTS RESERVED</span>
        <div className="flex items-center gap-6">
          <span>DESIGNED & BUILT BY ME</span>
          <Magnetic range={45} actionStrength={0.25}>
            <button
              onClick={handleScrollToTop}
              className="text-text hover:text-accent transition-colors duration-300 flex items-center gap-1.5 cursor-pointer"
              onMouseEnter={() => setCursor('action', 'TOP', '#FF6D00')}
              onMouseLeave={() => setCursor('default', '')}
            >
              Back to Top
              <svg className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
