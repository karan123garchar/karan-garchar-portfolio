import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { skillCategories, skills } from '../data/skills';
import { SectionHeading } from './ui/SectionHeading';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return skills;
    return skills.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="skills" className="relative border-t border-white/[0.06] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 · Technical Arsenal"
          title="Languages, Frameworks & Foundations"
          subtitle="Organized across mobile, backend, cloud databases, web, and core computer science principles."
        />

        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {skillCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isSelected
                    ? 'text-obsidian'
                    : 'border border-white/10 bg-charcoal text-muted hover:border-gold/40 hover:text-ivory'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gold"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-gold-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                      {skill.categoryLabel}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/40 transition-colors group-hover:bg-gold" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ivory">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {skill.context}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
