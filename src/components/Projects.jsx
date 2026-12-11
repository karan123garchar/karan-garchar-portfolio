import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, FolderGit2, Layers } from 'lucide-react';
import { projects } from '../data/projects';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';

function ProjectVisual({ project }) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  return (
    <div className="hairline-grid relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-charcoal via-obsidian to-charcoal p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-gold">
          Project {project.index}
        </span>
        <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 font-mono text-[10px] text-gold">
          {project.category}
        </span>
      </div>

      <div className="my-auto flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-card text-gold">
          <Layers className="h-5 w-5" />
        </div>
        <div>
          <p className="font-display text-xl font-semibold text-ivory">{project.title}</p>
          <p className="text-xs text-muted">{project.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[10px] text-muted">
        <span>Add screenshot in public/images/projects/</span>
        <span className="text-gold/80">KG · ARCH</span>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] bg-charcoal/40 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 · Selected Work"
          title="Engineered Applications & Systems"
          subtitle="Practical mobile and full-stack projects built to solve real operational workflows. Links and screenshots are structured for easy updates."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <TiltCard className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-card transition-colors duration-300 hover:border-gold/40">
                <div className="relative h-56 w-full overflow-hidden border-b border-white/[0.07] sm:h-60">
                  <ProjectVisual project={project} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                        {project.index} · {project.subtitle}
                      </span>
                      {project.statusNote && (
                        <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 font-mono text-[10px] text-gold">
                          {project.statusNote}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-ivory">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {project.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-ivory/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-white/[0.07] pt-5">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-obsidian/80 px-2.5 py-1 font-mono text-[11px] text-ivory/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 font-mono text-xs text-gold transition-colors hover:bg-gold hover:text-obsidian"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-obsidian/60 px-3.5 py-1.5 font-mono text-[11px] text-muted">
                          <FolderGit2 className="h-3.5 w-3.5 text-gold/70" />
                          <span>Repository Link Editable in projects.js</span>
                        </span>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-ivory transition-colors hover:border-gold hover:text-gold"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
