import Image from 'next/image';
import { useRef } from 'react';
import type { Project } from '@/lib/projects';

function Screenshot({ src, caption }: { src: string; caption: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <figure>
      <button className="screen" aria-label={'Enlarge image. ' + caption} onClick={() => dialog.current?.showModal()}>
        <Image src={src} alt={caption} width={1600} height={900} unoptimized />
      </button>
      <figcaption>{caption}</figcaption>
      <dialog ref={dialog} aria-label={caption} data-lenis-prevent onClick={() => dialog.current?.close()}>
        <button aria-label="Close image">Close ×</button>
        <Image src={src} alt={caption} width={1920} height={1080} unoptimized />
      </dialog>
    </figure>
  );
}

function DiagramNode({ label }: { label: Project['input'] }) {
  return <div className="diagram-node"><strong>{label[0]}</strong><span>{label[1]}</span></div>;
}

export default function ProjectContent({ project }: { project: Project }) {
  return (
    <>
      <section className="study-row">
        <h2>{project.question}</h2>
        <p>{project.story}</p>
      </section>
      <section id="screens">
        <h2>Inside {project.title}</h2>
        <div className="screens">
          {project.captions.map((caption, i) => (
            <Screenshot key={caption} caption={caption} src={'/cases/' + project.slug + '-' + i + '.webp'} />
          ))}
        </div>
      </section>
      <section id="architecture">
        <h2>System architecture</h2>
        <figure className="diagram" aria-label={project.title + ' architecture diagram'}>
          <DiagramNode label={project.input} />
          <DiagramNode label={project.core} />
          <div className="branches">
            {project.branches.map(node => <DiagramNode key={node[0]} label={node} />)}
          </div>
        </figure>
        <div className="study-row">
          <div>
            <h3>Built with</h3>
            <p>{project.stack.join(' · ')}</p>
          </div>
          <p>{project.detail}</p>
        </div>
      </section>
    </>
  );
}
