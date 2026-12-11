import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useResumeDownload } from '../hooks/useResumeDownload';
import { MagneticButton } from './ui/MagneticButton';
import { TextReveal } from './ui/TextReveal';
import { TiltCard } from './ui/TiltCard';

gsap.registerPlugin(ScrollTrigger);

const FLOATING_TECH = [
  { label: 'Flutter · Dart', position: '-top-5 left-4 hidden sm:flex', delay: 0.7 },
  { label: 'Firebase · Firestore', position: '-top-5 right-4 hidden md:flex', delay: 0.9 },
  { label: 'Laravel · MySQL', position: '-bottom-5 right-6 hidden sm:flex', delay: 1.1 },
];

const PARTICLES = [
  { left: '8%', top: '20%', delay: 0, size: 'h-1.5 w-1.5' },
  { left: '18%', top: '76%', delay: 1.1, size: 'h-1 w-1' },
  { left: '38%', top: '16%', delay: 0.5, size: 'h-1 w-1' },
  { left: '54%', top: '84%', delay: 1.7, size: 'h-1.5 w-1.5' },
  { left: '76%', top: '14%', delay: 0.9, size: 'h-1 w-1' },
  { left: '90%', top: '68%', delay: 2.1, size: 'h-1.5 w-1.5' },
  { left: '46%', top: '48%', delay: 1.4, size: 'h-1 w-1' },
];

export function Hero() {
  const sectionRef = useRef(null);
  const bgGlowRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { status, triggerDownload } = useResumeDownload();
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !bgGlowRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgGlowRef.current, {
        yPercent: 24,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Architectural hairline grid & parallax gold radial lighting */}
      <div aria-hidden="true" className="hairline-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        ref={bgGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[680px] w-[680px] -translate-x-1/2 rounded-full bg-gold-radial blur-3xl"
      />

      {/* Ambient floating gold particles */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {PARTICLES.map((dot, idx) => (
            <motion.span
              key={idx}
              className={`absolute rounded-full bg-gold/45 ${dot.size}`}
              style={{ left: dot.left, top: dot.top }}
              animate={{
                y: [0, -24, 0],
                x: [0, idx % 2 === 0 ? 10 : -10, 0],
                opacity: [0.2, 0.85, 0.2],
              }}
              transition={{
                duration: 5.5 + idx * 0.7,
                delay: dot.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-gold">
                {profile.availability}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-charcoal/80 px-3 py-1.5 font-mono text-[11px] text-muted">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              <span>{profile.location}</span>
            </div>
          </motion.div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
            <TextReveal text={profile.name} delay={0.15} />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-4 flex items-center gap-3"
          >
            <p className="font-display text-xl font-medium italic text-gold-light sm:text-2xl lg:text-3xl">
              {profile.title}
            </p>
            <motion.span
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { rotate: [0, 12, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="text-gold"
            >
              <Sparkles className="h-5 w-5" />
            </motion.span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light px-7 py-3.5 text-sm font-semibold tracking-wide text-obsidian shadow-gold transition-all duration-300 hover:brightness-110"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={triggerDownload}
              className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-charcoal/80 px-7 py-3.5 text-sm font-semibold tracking-wide text-ivory transition-all duration-300 hover:border-gold hover:text-gold"
            >
              <Download className="h-4 w-4 text-gold" />
              <span>{status === 'checking' ? 'Checking...' : 'Download Resume'}</span>
            </MagneticButton>
          </motion.div>

          {status === 'missing' && (
            <p className="mt-3 font-mono text-xs text-gold">
              Place your resume at <code className="underline">public/resume.pdf</code> to enable
              direct download.
            </p>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.95 }}
            className="mt-10 flex items-center gap-5 border-t border-white/[0.08] pt-6"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Connect
            </span>
            <div className="flex items-center gap-3">
              {[
                { label: 'Email', href: `mailto:${profile.socials.email}`, icon: Mail, external: false },
                { label: 'GitHub', href: profile.socials.github, icon: Github, external: true },
                { label: 'LinkedIn', href: profile.socials.linkedin, icon: Linkedin, external: true },
                { label: 'Instagram', href: profile.socials.instagram, icon: Instagram, external: true },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noreferrer noopener' : undefined}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-charcoal text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:text-gold hover:shadow-gold-sm"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right Column: Animated Luxury Portrait Frame + Orbital Rings + Anchored Tech Pills */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[350px] sm:max-w-[390px]">
            {/* Rotating subtle gold orbital ring behind frame */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-7 rounded-full border border-dashed border-gold/20"
              />
            )}

            {/* Outer decorative offset frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-2xl border border-gold/25"
            />
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-6 -bottom-6 h-40 w-40 rounded-full bg-gold/20 blur-2xl"
            />

            {/* Anchored Floating Tech Pills (never overlap text or clip off-screen) */}
            {FLOATING_TECH.map((item, idx) => (
              <motion.div
                key={item.label}
                aria-hidden="true"
                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        opacity: 1,
                        scale: 1,
                        y: [0, idx % 2 === 0 ? -7 : 7, 0],
                      }
                }
                transition={{
                  opacity: { duration: 0.6, delay: item.delay },
                  scale: { duration: 0.6, delay: item.delay },
                  y: { duration: 5 + idx, repeat: Infinity, ease: 'easeInOut' },
                }}
                className={`pointer-events-none absolute z-20 items-center gap-2 rounded-full border border-gold/35 bg-obsidian/90 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-gold shadow-gold-sm backdrop-blur-md ${item.position}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {item.label}
              </motion.div>
            ))}

            {/* Main 3D Tilt Frame */}
            <TiltCard className="relative z-10 overflow-hidden rounded-2xl border border-gold/45 bg-gradient-to-b from-card to-obsidian p-3 shadow-card">
              {/* Architectural gold corner brackets */}
              <span aria-hidden="true" className="pointer-events-none absolute top-2 left-2 z-20 h-4 w-4 border-t-2 border-l-2 border-gold/80 rounded-tl-md" />
              <span aria-hidden="true" className="pointer-events-none absolute top-2 right-2 z-20 h-4 w-4 border-t-2 border-r-2 border-gold/80 rounded-tr-md" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 z-20 h-4 w-4 border-b-2 border-l-2 border-gold/80 rounded-bl-md" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 z-20 h-4 w-4 border-b-2 border-r-2 border-gold/80 rounded-br-md" />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-obsidian">
                {!imageFailed ? (
                  <img
                    src={profile.profileImage}
                    alt={`${profile.name} — ${profile.title}`}
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-[50%_18%] brightness-[0.95] contrast-[1.06] saturate-[0.92] transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between p-8 text-center">
                    <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-gold/70">
                      <span>Portrait</span>
                      <span>Gujarat, IN</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-gold/40 bg-obsidian/80 shadow-gold">
                        <span className="font-display text-4xl font-bold tracking-wider text-gold">
                          {profile.initials}
                        </span>
                      </div>
                      <p className="mt-5 font-display text-xl font-semibold text-ivory">
                        {profile.name}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted">
                        B.Tech CE / IT · Class of 2028
                      </p>
                    </div>

                    <div className="w-full rounded-lg border border-white/[0.08] bg-obsidian/70 px-3 py-2 font-mono text-[10px] text-muted">
                      Replace with <span className="text-gold">public/images/profile.jpg</span>
                    </div>
                  </div>
                )}

                {/* Luxury studio edge vignette so portrait blends into obsidian theme */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_52%,rgba(11,11,11,0.72)_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent"
                />
              </div>

              <div className="mt-3.5 flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                    Focus
                  </p>
                  <p className="text-xs font-medium text-ivory">{profile.primaryInterest}</p>
                </div>
                <span className="rounded-md border border-gold/30 bg-gold/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-gold">
                  2028 Grad
                </span>
              </div>
            </TiltCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
