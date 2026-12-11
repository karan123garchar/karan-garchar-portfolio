import { motion } from 'motion/react';
import { Code2, Database, Layers, Sparkles } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeading } from './ui/SectionHeading';

const PILLAR_ICONS = [Layers, Database, Code2, Sparkles];

export function About() {
  return (
    <section id="about" className="relative border-t border-white/[0.06] bg-charcoal/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 · About Me"
          title={profile.about.headline}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 lg:col-span-6"
          >
            {profile.about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-muted sm:text-lg">
                {paragraph}
              </p>
            ))}

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-gold">
                  Degree
                </p>
                <p className="mt-1 text-sm font-semibold text-ivory">B.Tech CE / IT</p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-gold">
                  Primary Stack
                </p>
                <p className="mt-1 text-sm font-semibold text-ivory">Flutter &amp; Laravel</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[11px] uppercase tracking-wider text-gold">
                  Target Role
                </p>
                <p className="mt-1 text-sm font-semibold text-ivory">Associate SWE</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {profile.about.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group rounded-2xl border border-white/[0.08] bg-card/80 p-6 transition-all duration-300 hover:border-gold/40 hover:shadow-gold-sm"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-gold transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
