'use client';

import SectionLabel from './SectionLabel';
import { PERSONAL } from '@/lib/constants';

export default function AboutSection() {

  const skills = {
    webApps: ['React, Next.js & Vite', 'HTML, CSS & Tailwind', 'TypeScript & Flutter'],
    aiServices: [
      'Python, FastAPI & REST APIs',
      'Node.js, Express & Fastify',
      'Gemini, OpenAI & Hugging Face',
      'LangChain, AI agents & prompt engineering',
      'RAG, embeddings & vector databases',
      'Java, Spring Boot & microservices',
    ],
    toolsPlatforms: [
      'Git & GitHub',
      'Firebase, MongoDB & Supabase',
      'SQLite, PostgreSQL & MySQL',
      'Docker',
      'GSAP & Adobe Creative Suite',
      'Blender & WebGL',
    ],
  };

  const experience = [
    {
      role: 'Full-Stack Developer (Projects & Freelance)',
      period: 'Jan 2023 – Present',
      description: 'I design databases, build APIs and develop interfaces for web apps, retail software and AI assistants.',
    },
  ];

  const education = [
    {
      school: 'NMIMS University, Mumbai',
      degree: 'Master of Computer Applications (MCA)',
      period: '2024 – 2026',
    },
    {
      school: 'GLS University, Ahmedabad',
      degree: 'Bachelor of Computer Applications (BCA)',
      period: '2021 – 2024',
    },
  ];

  const certifications = [
    'AWS Academy Graduate - Cloud Architecting',
    'Microsoft Applied Skills: Develop generative AI apps with Azure OpenAI and Semantic Kernel',
    'Microsoft Applied Skills: Build a natural language processing solution with Azure AI Language',
  ];

  return (
    <section
      id="about"
      className="min-h-screen w-full py-24 md:py-32 px-6 md:px-12 lg:px-24 relative z-10 bg-background flex flex-col items-center justify-center"
    >
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column Label */}
        <div className="lg:col-span-1">
          <SectionLabel number="02" label="About" />
        </div>

        {/* Right Column Content */}
        <div className="lg:col-span-3 flex flex-col gap-16 md:gap-24">
          {/* Main Statement */}
          <div className="flex flex-col gap-6 max-w-2xl">
            <h2 className="text-3xl md:text-5xl leading-[1.15] tracking-tight text-text font-serif split-text">
              I am a developer who cares about <span className="text-accent italic">what&apos;s under the hood</span> as much as <span className="italic font-light">what&apos;s on the screen</span>.
            </h2>
            <p className="text-textMuted text-lg md:text-xl leading-relaxed reveal-on-scroll">
              {PERSONAL.bio}
            </p>
            <p className="text-textMuted text-lg md:text-xl leading-relaxed reveal-on-scroll">
              I enjoy working through problems with a team and communicating clearly. I bring a thoughtful eye to details, step up to lead when needed and keep projects organized from the first conversation through delivery.
            </p>
          </div>

          {/* Skills 3-Column Grid */}
          <div className="flex flex-col gap-8 reveal-on-scroll">
            <h3 className="text-base font-semibold tracking-wide text-textMuted uppercase border-b border-border-custom pb-2">
              Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {/* Web and apps column */}
              <div className="flex flex-col gap-4">
                <span className="text-lg font-semibold text-accent">
                  Web & Apps
                </span>
                <ul className="flex flex-col gap-2 text-base text-textMuted">
                  {skills.webApps.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* AI and connected services column */}
              <div className="flex flex-col gap-4">
                <span className="text-lg font-semibold text-accent">
                  AI & Connected Services
                </span>
                <ul className="flex flex-col gap-2 text-base text-textMuted">
                  {skills.aiServices.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools and platforms column */}
              <div className="flex flex-col gap-4">
                <span className="text-lg font-semibold text-accent">
                  Tools & Platforms
                </span>
                <ul className="flex flex-col gap-2 text-base text-textMuted">
                  {skills.toolsPlatforms.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Experience & Education Block */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Experience */}
            <div className="flex flex-col gap-6 reveal-on-scroll">
              <h3 className="text-base font-semibold tracking-wide text-textMuted uppercase border-b border-border-custom pb-2">
                Experience
              </h3>
              <div className="flex flex-col gap-6">
                {experience.map((item) => (
                  <div key={item.role} className="flex flex-col gap-2">
                    <span className="text-base text-accent font-bold">
                      {item.period}
                    </span>
                    <h4 className="text-xl font-semibold tracking-tight text-text">
                      {item.role}
                    </h4>
                    <p className="text-base text-textMuted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="flex flex-col gap-6 reveal-on-scroll">
              <h3 className="text-base font-semibold tracking-wide text-textMuted uppercase border-b border-border-custom pb-2">
                Education
              </h3>
              <div className="flex flex-col gap-6">
                {education.map((item) => (
                  <div key={item.school} className="flex flex-col gap-2">
                    <span className="text-base text-accent font-bold">
                      {item.period}
                    </span>
                    <h4 className="text-xl font-semibold tracking-tight text-text">
                      {item.degree}
                    </h4>
                    <p className="text-base text-textMuted">
                      {item.school}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications Block */}
          <div className="flex flex-col gap-6 reveal-on-scroll">
            <h3 className="text-base font-semibold tracking-wide text-textMuted uppercase border-b border-border-custom pb-2">
              Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="bg-card border border-border-custom p-4 rounded-xl flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                    <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span className="text-base text-text">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
