import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Download, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { useResumeDownload } from '../hooks/useResumeDownload';
import { MagneticButton } from './ui/MagneticButton';
import { SectionHeading } from './ui/SectionHeading';

export function Resume() {
  const { status, triggerDownload } = useResumeDownload();

  return (
    <section id="resume" className="relative border-t border-white/[0.06] py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 · Curriculum Vitae"
          title="Resume & Credentials"
          subtitle="Download a concise overview of my education, technical stack, and independent software projects."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-gold/30 bg-gradient-to-br from-card via-charcoal to-obsidian p-6 shadow-card sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-gold">
              <FileText className="h-3.5 w-3.5" />
              <span>PDF Format · public/resume.pdf</span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold text-ivory sm:text-3xl">
              {profile.name} — {profile.title}
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Includes academic details (B.Tech Computer Engineering / IT, 2028), technical skills
              across Flutter, Dart, Laravel, PHP, MySQL, and Firebase, plus project summaries and
              state-level cricket achievements.
            </p>

            {status === 'missing' && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-gold/40 bg-obsidian/80 p-4 text-xs text-ivory">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold text-gold">Resume PDF Placeholder Active</p>
                  <p className="mt-1 text-muted">
                    No fake resume has been generated. Place your actual PDF at{' '}
                    <code className="text-ivory">public/resume.pdf</code> and this button will
                    download it automatically.
                  </p>
                </div>
              </div>
            )}

            {status === 'downloaded' && (
              <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3.5 text-xs text-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Resume download started.</span>
              </div>
            )}
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <MagneticButton
              onClick={triggerDownload}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light px-8 py-4 text-sm font-semibold tracking-wide text-obsidian shadow-gold transition-all duration-300 hover:brightness-110"
            >
              <Download className="h-4 w-4" />
              <span>{status === 'checking' ? 'Checking File...' : 'Download Resume'}</span>
            </MagneticButton>

            <span className="font-mono text-[11px] text-muted">
              Target file: <code className="text-ivory/80">/resume.pdf</code>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
