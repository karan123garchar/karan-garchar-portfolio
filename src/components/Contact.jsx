import { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import { MagneticButton } from './ui/MagneticButton';
import { SectionHeading } from './ui/SectionHeading';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const isEmailJsConfigured = Boolean(
    EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
  );

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!isEmailJsConfigured) {
      setSubmitState('unconfigured');
      setFeedbackMessage(
        'EmailJS is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file to enable direct submissions.'
      );
      return;
    }

    setSubmitState('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
            to_name: profile.name,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('EmailJS request failed');
      }

      setSubmitState('success');
      setFeedbackMessage('Thank you! Your message has been delivered successfully.');
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      setSubmitState('error');
      setFeedbackMessage(
        'Unable to send right now. Please verify your EmailJS credentials or reach out directly via email.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-charcoal/40 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 · Get In Touch"
          title="Let’s Build Something Meaningful"
          subtitle="Open to Software Developer / Associate Software Engineer internships, entry-level roles, and collaborative projects."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-card p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
                Direct Channels
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ivory">
                Contact Information
              </h3>
              <p className="mt-2 text-sm text-muted">
                Update your email and social URLs in{' '}
                <code className="text-ivory">src/data/profile.js</code>.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${profile.socials.email}`}
                  className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-obsidian/60 p-4 transition-colors hover:border-gold/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-ivory">
                      {profile.socials.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${profile.socials.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-obsidian/60 p-4 transition-colors hover:border-gold/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Phone
                    </p>
                    <p className="truncate text-sm font-medium text-ivory">
                      {profile.socials.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-obsidian/60 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 text-gold">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Location
                    </p>
                    <p className="text-sm font-medium text-ivory">{profile.fullAddress}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-6">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Social Profiles
                </p>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: 'GitHub', href: profile.socials.github, icon: Github },
                    { label: 'LinkedIn', href: profile.socials.linkedin, icon: Linkedin },
                    { label: 'Instagram', href: profile.socials.instagram, icon: Instagram },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-obsidian px-4 py-2 text-xs font-medium text-ivory transition-colors hover:border-gold/50 hover:text-gold"
                      >
                        <Icon className="h-3.5 w-3.5 text-gold" />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/[0.08] bg-card p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold text-ivory">
                  Send a Message
                </h3>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
                    isEmailJsConfigured
                      ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-300'
                      : 'border-gold/30 bg-gold/10 text-gold'
                  }`}
                >
                  {isEmailJsConfigured ? 'EmailJS Connected' : 'EmailJS Setup Required'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-zinc-600 focus:border-gold focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-amber-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-zinc-600 focus:border-gold focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-amber-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship opportunity / Project inquiry"
                  className="w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-zinc-600 focus:border-gold focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-amber-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-zinc-600 focus:border-gold focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-amber-400">{errors.message}</p>
                )}
              </div>

              {feedbackMessage && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 text-xs leading-relaxed ${
                    submitState === 'success'
                      ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                      : 'border-gold/40 bg-obsidian/90 text-ivory'
                  }`}
                >
                  {submitState === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  )}
                  <div>
                    <p>{feedbackMessage}</p>
                    {submitState === 'unconfigured' && (
                      <a
                        href={`mailto:${profile.socials.email}?subject=${encodeURIComponent(
                          form.subject
                        )}&body=${encodeURIComponent(form.message)}`}
                        className="mt-2 inline-block font-mono text-gold underline"
                      >
                        Or open in your default mail client →
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <MagneticButton
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light px-7 py-3.5 text-sm font-semibold tracking-wide text-obsidian shadow-gold transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitState === 'submitting' ? 'Sending Message...' : 'Send Message'}
                  </span>
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
