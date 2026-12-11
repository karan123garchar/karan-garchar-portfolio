import { motion } from 'motion/react';
import { Award, Flame, Shield, Trophy } from 'lucide-react';
import { cricketProfile } from '../data/achievements';
import { CountUp } from './ui/CountUp';
import { SectionHeading } from './ui/SectionHeading';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden border-t border-white/[0.06] bg-charcoal/40 py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-gold-radial blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={`05 · ${cricketProfile.sectionLabel}`}
          title={cricketProfile.title}
          subtitle={cricketProfile.summary}
        />

        {/* Athlete & Cricket Profile Banner */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-col justify-between gap-6 rounded-2xl border border-gold/30 bg-gradient-to-r from-card via-charcoal to-card p-6 shadow-gold-sm sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-gold/10 text-gold">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                Personal Sporting Distinction
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-ivory sm:text-3xl">
                {cricketProfile.role} · {cricketProfile.level}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {cricketProfile.badges.map((badge, idx) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-obsidian/80 px-3.5 py-1.5 font-mono text-xs text-ivory"
              >
                {idx === 0 ? (
                  <Flame className="h-3.5 w-3.5 text-gold" />
                ) : idx === 1 ? (
                  <Shield className="h-3.5 w-3.5 text-gold" />
                ) : (
                  <Award className="h-3.5 w-3.5 text-gold" />
                )}
                {badge}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Athletics & Multi-Sport Pillars */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {cricketProfile.athleticsHighlights.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-2xl border border-white/[0.08] bg-card/70 p-6 transition-colors duration-300 hover:border-gold/40"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                Athletic Foundation
              </p>
              <h4 className="mt-2 font-display text-xl font-semibold text-ivory">
                {item.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Cricket Career Statistics Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {cricketProfile.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-gold-sm"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {stat.label}
              </p>
              <p className="mt-3 font-display text-4xl font-bold tracking-tight text-gold-gradient sm:text-5xl">
                <CountUp
                  target={stat.value}
                  suffix={stat.suffix}
                  displayOverride={stat.displayOverride}
                />
              </p>
              <p className="mt-2 text-xs text-muted">{stat.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
