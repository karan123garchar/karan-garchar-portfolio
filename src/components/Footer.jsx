import { ArrowUp, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { MagneticButton } from './ui/MagneticButton';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-obsidian py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/40 bg-charcoal font-display text-base font-bold text-gold">
            {profile.initials}
          </span>
          <div>
            <p className="text-sm font-semibold text-ivory">{profile.name}</p>
            <p className="font-mono text-[11px] text-muted">
              {profile.title} · {profile.location}
            </p>
          </div>
        </div>

        <p className="text-center font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, JavaScript &amp; Tailwind CSS.
        </p>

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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-charcoal text-muted transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}

          <MagneticButton
            onClick={scrollToTop}
            ariaLabel="Back to top"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold transition-colors hover:bg-gold hover:text-obsidian"
          >
            <ArrowUp className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
