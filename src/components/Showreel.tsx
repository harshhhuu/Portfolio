'use client';

import { useEffect, useRef, useState } from 'react';
import { INTRO_FILM } from '@/lib/projects';
import styles from './Showreel.module.css';

export default function Showreel() {
  const stage = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const glass = useRef<HTMLCanvasElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = player.current;
    if (!stage.current || !video) return;

    let visible = false;
    const canvas = glass.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { alpha: false });
    const light = document.createElement('canvas');
    light.width = canvas.width;
    light.height = canvas.height;
    const sample = light.getContext('2d', { alpha: false });
    const sideBars = window.matchMedia('(min-aspect-ratio: 16/9)');
    let frame: number | undefined;
    let lastSample = 0;
    let lastPaint = 0;

    // Ease into and out of color changes without reading the video every frame.
    const reflect = (now: number) => {
      if (!sample || !context) return;
      if (!video.paused && video.readyState >= 2) {
        if (now - lastSample >= 75) {
          sample.globalAlpha = 1 - Math.exp(-Math.min(now - lastSample, 100) / 230);
          sample.drawImage(video, 0, 0, light.width, light.height);
          lastSample = now;
        }
        context.globalAlpha = 1 - Math.exp(-Math.min(now - lastPaint, 50) / 180);
        // Extend only the two exposed edges, preserving local colors along each strip.
        const { width: w, height: h } = light;
        if (sideBars.matches) {
          context.drawImage(light, 0, 0, w / 8, h, 0, 0, w / 2, h);
          context.drawImage(light, w * 7 / 8, 0, w / 8, h, w / 2, 0, w / 2, h);
        } else {
          context.drawImage(light, 0, 0, w, h / 5, 0, 0, w, h / 2);
          context.drawImage(light, 0, h * 4 / 5, w, h / 5, 0, h / 2, w, h / 2);
        }
        lastPaint = now;
      }
      frame = requestAnimationFrame(reflect);
    };
    const stop = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      video.pause();
    };
    const sync = () => {
      if (!visible || document.hidden) {
        stop();
        return;
      }
      frame ??= requestAnimationFrame(reflect);
      void video.play().catch(() => {
        // Some browsers require a new gesture to resume with sound.
        if (visible && !document.hidden && !video.muted) {
          video.muted = true;
          void video.play().catch(() => {});
        }
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      // The one-pixel margin accommodates fractional viewport rounding.
      const centered = entry.intersectionRatio >= 1;
      entry.target.toggleAttribute('data-centered', centered);
      const inView = entry.intersectionRatio >= 0.5;
      if (visible === inView) return;
      visible = inView;
      sync();
    }, { threshold: [0.5, 1], rootMargin: '1px 0px' });
    observer.observe(stage.current);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      stop();
    };
  }, []);

  return (
    <section aria-label="On Paper" className="relative z-[45] h-[124dvh] w-full">
      <div ref={stage} className="sticky top-0 grid h-dvh w-full place-items-center overflow-hidden">
        <div aria-hidden="true" className={styles.glass}>
          <canvas ref={glass} width="40" height="20" />
        </div>
        <div className="relative aspect-video w-full max-w-[177.7778dvh] bg-black">
          <video
            ref={player}
            aria-label="On Paper by Harsh Makwana"
            className="pointer-events-none absolute inset-0 size-full object-contain"
            src={INTRO_FILM}
            poster="/images/on-paper.jpg"
            preload="none"
            loop
            muted={muted}
            playsInline
            disablePictureInPicture
            disableRemotePlayback
            onVolumeChange={event => setMuted(event.currentTarget.muted)}
          />
          <button
            type="button"
            aria-label={muted ? 'Unmute On Paper' : 'Mute On Paper'}
            onClick={() => {
              const video = player.current;
              if (!video) return;
              video.muted = !video.muted;
              if (video.paused) void video.play().catch(() => {});
            }}
            className="absolute bottom-1 right-1 grid size-11 place-items-center rounded-full text-white focus-visible:outline-accent sm:bottom-4 sm:right-4 hover:[&>svg]:bg-black/90 hover:[&>svg]:ring-1 hover:[&>svg]:ring-white/70"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-8 rounded-full bg-black/65 p-2">
              <path d="M11 4 5 9H2v6h3l6 5Z" />
              {muted ? <path d="m16 9 6 6m0-6-6 6" /> : <path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" />}
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
