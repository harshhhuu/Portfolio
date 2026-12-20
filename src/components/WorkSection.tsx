'use client';

import { useCallback, useEffect } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_PROJECTS, PROJECTS } from '@/lib/projects';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import FilmPreview from './project/FilmPreview';
import { useScrollStore } from '@/store/useScrollStore';
import Magnetic from '@/components/Magnetic';

export default function WorkSection() {
  const setTargetPosition = useScrollStore((s) => s.setTargetPosition);
  const setTargetScale = useScrollStore((s) => s.setTargetScale);
  const setMaterialTargets = useScrollStore((s) => s.setMaterialTargets);

  // Helper to update background WebGL 3D object state based on current active project index
  const update3DScene = useCallback((index: number) => {
    const colors = ['#A8C5DA', '#B5C9A8', '#D4A574'];
    const side = index % 2 === 0 ? 1 : -1;

    setTargetPosition([1.8 * side, 0, -1]);
    setTargetScale(0.65);
    setMaterialTargets({
      color: colors[index % colors.length],
      roughness: 0.25,
      metalness: 0.85,
      emissiveIntensity: 0.1,
      wireframe: false,
      transmission: 0,
    });
  }, [setMaterialTargets, setTargetPosition, setTargetScale]);

  useEffect(() => {
    // Safely register ScrollTrigger on mount
    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Default 3D state on mount
    update3DScene(0);

    const containers = gsap.utils.toArray<HTMLElement>('.project-container');
    const triggers: ScrollTrigger[] = [];

    // Bind triggers to update the 3D scene as projects scroll past
    containers.forEach((container, index) => {
      const trigger = ScrollTrigger.create({
        trigger: container,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => update3DScene(index),
        onEnterBack: () => update3DScene(index),
      });
      triggers.push(trigger);
    });

    // When scrolling down to the View All CTA, center the 3D wireframe object
    const viewAllEl = document.querySelector('.view-all-cta');
    if (viewAllEl) {
      const trigger = ScrollTrigger.create({
        trigger: viewAllEl,
        start: 'top 75%',
        end: 'bottom 25%',
        onEnter: () => {
          setTargetPosition([0, 0, -2]);
          setTargetScale(0.55);
          setMaterialTargets({
            color: '#D4A574',
            roughness: 0.15,
            metalness: 0.5,
            emissiveIntensity: 0.3,
            wireframe: true,
            transmission: 0.4,
          });
        },
        onEnterBack: () => {
          setTargetPosition([0, 0, -2]);
          setTargetScale(0.55);
          setMaterialTargets({
            color: '#D4A574',
            roughness: 0.15,
            metalness: 0.5,
            emissiveIntensity: 0.3,
            wireframe: true,
            transmission: 0.4,
          });
        },
      });
      triggers.push(trigger);
    }

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [setMaterialTargets, setTargetPosition, setTargetScale, update3DScene]);

  return (
    <section id="work" className="w-full relative z-10 py-20 md:py-28 bg-transparent">
      
      {/* Section Introduction Header */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-2 text-center sm:text-left">
          <span className="font-mono text-sm text-accent uppercase tracking-widest font-bold">
            01 / SELECTED WORK
          </span>
          <h2 className="text-4xl md:text-8xl font-normal font-serif tracking-tight text-text">
            Featured
          </h2>
        </div>

        <Link
          href="/works"
          onClick={() => useScrollStore.getState().setCursor('default', '')}
          className="group inline-flex items-center gap-2 font-mono text-sm text-textMuted hover:text-accent tracking-widest uppercase transition-colors duration-300 pb-2 cursor-pointer"
          onMouseEnter={() => useScrollStore.getState().setCursor('action', 'ALL', '#D4A574')}
          onMouseLeave={() => useScrollStore.getState().setCursor('default', '')}
        >
          <span>View All ({PROJECTS.length})</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>

      {/* Projects vertical stack */}
      <div className="flex flex-col w-full gap-8 md:gap-12 items-center justify-center">
        {FEATURED_PROJECTS.map((project) => (
          <div key={project.id} className="project-container w-full flex flex-col items-center justify-center relative">
            
            {/* Scroll tilt animation component */}
            <ContainerScroll>
              <Link
                href={'/works/' + project.slug}
                aria-label={'View ' + project.title}
                className="relative block w-full h-full group overflow-hidden"
                onClick={() => useScrollStore.getState().setCursor('default', '')}
                onMouseEnter={() => useScrollStore.getState().setCursor('project', 'VIEW', project.color)}
                onMouseLeave={() => useScrollStore.getState().setCursor('default', '')}
              >
                <FilmPreview src={project.preview} poster={project.image} />
              </Link>
            </ContainerScroll>
            <Link href={'/works/' + project.slug}
              className="w-[85vw] lg:w-[80vw] max-w-6xl grid md:grid-cols-[2fr_3fr_auto] md:items-center gap-3 md:gap-10 mt-5 md:mt-8 group">
              <h3 className="text-4xl lg:text-6xl font-serif tracking-tight group-hover:text-accent">{project.title}</h3>
              <p className="text-lg md:text-xl text-text leading-relaxed max-w-[48ch]">{project.description}</p>
              <span className="text-accent text-base">View project ↗</span>
            </Link>
          </div>
        ))}
      </div>

      {/* View All Works CTA — dedicated, spacious closing section */}
      <div className="view-all-cta w-full min-h-[60vh] md:min-h-[75vh] flex flex-col items-center justify-center text-center relative z-20 px-6 py-24 md:py-36">
        <Magnetic range={90} actionStrength={0.3}>
          <Link
            href="/works"
            onClick={() => useScrollStore.getState().setCursor('default', '')}
            className="group relative inline-flex flex-col items-center cursor-pointer select-none py-4 px-8"
            onMouseEnter={() => useScrollStore.getState().setCursor('action', 'EXPLORE', '#D4A574')}
            onMouseLeave={() => useScrollStore.getState().setCursor('default', '')}
          >
            {/* Dynamic Royal Italic Typography + Kinetic Arrow */}
            <div
              className="flex items-center gap-3 sm:gap-5 text-[7vw] sm:text-6xl md:text-7xl lg:text-8xl font-normal italic tracking-tight"
              style={{
                fontFamily: "var(--font-cormorant), 'Cormorant Garamond', 'Playfair Display', Georgia, serif",
              }}
            >
              {/* Dual-layer rolling royal italic text */}
              <span className="relative overflow-hidden inline-block h-[1.22em] leading-[1.22] pb-1">
                <span className="block text-[#EDE8E3]/90 transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                  View All Works
                </span>
                <span className="absolute top-full inset-x-0 text-center block text-accent transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full drop-shadow-[0_0_30px_rgba(212,165,116,0.7)] whitespace-nowrap">
                  Ayee!
                </span>
              </span>

              {/* Kinetic Diagonal Flying Arrow */}
              <span className="relative overflow-hidden inline-block w-[0.75em] h-[0.75em] text-textMuted/60 group-hover:text-accent transition-colors duration-400 not-italic">
                <span className="block transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full group-hover:-translate-y-full">
                  ↗
                </span>
                <span className="absolute inset-0 block -translate-x-full translate-y-full transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0 text-accent">
                  ↗
                </span>
              </span>
            </div>

            {/* Dynamic Expanding Underline Accent */}
            <div className="w-full mt-2 h-[1.5px] bg-white/10 relative overflow-hidden rounded-full">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent to-transparent transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center scale-x-0 group-hover:scale-x-100" />
            </div>
          </Link>
        </Magnetic>

        <p className="mt-6 font-mono text-sm text-textMuted tracking-[0.22em] uppercase">
          All projects and films ({PROJECTS.length})
        </p>
      </div>

      {/* Smooth gradient fade into About section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 md:h-56 bg-gradient-to-b from-transparent to-background pointer-events-none z-10" />

    </section>
  );
}
