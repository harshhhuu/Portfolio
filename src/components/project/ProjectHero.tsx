import Link from 'next/link';
import type { Project } from '@/lib/projects';

export default function ProjectHero({ project }: { project: Project }) {
  return (
    <section className="study-head">
      <div className="study-meta">
        <Link href="/works">← All work</Link>
        <span>{project.client} · {project.year}</span>
      </div>
      <div className="study-intro">
        <h1>{project.title}</h1>
        <div>
          <p>{project.description}</p>
          <nav aria-label="Project links">
            <a href="#architecture">Architecture ↓</a>
            <a href="#screens">Screens ↓</a>
            <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer">Demo ↗</a>}
          </nav>
        </div>
      </div>
      <video key={project.film} src={project.film} poster={project.image}
        aria-label={project.title + ' project film'} controls playsInline preload="none"
        className="w-full aspect-video bg-black cursor-auto" />
    </section>
  );
}
