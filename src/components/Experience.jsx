import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeading } from './ui/SectionHeading';
import { Education } from './Education';

export function Experience() {
  return (
    <section id="experience" className="relative border-t border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 · Experience & Education"
          title="Practical Development & Academic Foundation"
          subtitle="Hands-on application engineering through independent and academic projects alongside my B.Tech Computer Engineering / IT studies."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                <Briefcase className="h-4 w-4" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-ivory">
                Development Experience
              </h3>
            </div>

            <div className="space-y-6">
              {profile.experience.map((exp, idx) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="relative rounded-2xl border border-white/[0.08] bg-card p-6 transition-colors duration-300 hover:border-gold/40 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-gold">
                      {exp.context}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                      <Calendar className="h-3.5 w-3.5 text-gold" />
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-2xl font-semibold text-ivory">
                    {exp.role}
                  </h4>

                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    <span>{exp.location}</span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.07] pt-5">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ivory/85"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          <Education />
        </div>
      </div>
    </section>
  );
}
