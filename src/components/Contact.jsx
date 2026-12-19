import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Feather, Mail, MapPin, Send } from 'lucide-react';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';
import SectionHeading from './SectionHeading';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        window.location.href = PROFILE.socials.email;
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please fill in your name, email, and message before sending.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setStatus({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      text: 'Email client opened! Looking forward to connecting with you soon.',
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass =
    'box-border block w-full min-w-0 max-w-full rounded-xl border border-[#d6a84f]/22 bg-[#06120c]/88 px-3.5 py-3 text-sm text-[#f2efe6] placeholder-[#6f7d6c] outline-none transition focus:border-[#8fd15c]/70 focus:ring-2 focus:ring-[#8fd15c]/20 sm:px-4';

  return (
    <section id="contact" className="relative overflow-x-clip py-16 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="06"
          icon={Mail}
          badge="Get In Touch"
          title="Let's Build"
          highlight="Something Enduring"
          subtitle="Have an internship, junior developer role, or collaboration in mind? Send a note below or reach out directly on Instagram & email."
        />

        <div className="grid w-full min-w-0 grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Direct Channels Column — Twilight Forest Glass */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full min-w-0 flex-col gap-4 lg:col-span-5"
          >
            {/* Instagram Spotlight — Warm Amber, Terracotta & Gold */}
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="card"
              className="jungle-glass jungle-glass-hover group relative w-full min-w-0 overflow-hidden rounded-2xl border-[#d6a84f]/25 bg-[#08140e]/84 p-4 sm:rounded-3xl sm:p-6"
            >
              <div
                className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    'radial-gradient(circle, rgba(214, 168, 79, 0.2) 0%, rgba(166, 103, 61, 0.12) 45%, transparent 72%)',
                }}
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#e8cb88]/35 bg-gradient-to-tr from-[#654a32] via-[#a6673d] to-[#d6a84f] text-[#f2efe6] shadow-[0_8px_24px_-8px_rgba(214,168,79,0.45)] sm:h-12 sm:w-12">
                    <InstagramIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e8cb88]">
                      Instagram Profile
                    </p>
                    <h3 className="font-display truncate text-base font-medium text-[#f2efe6] sm:text-lg">
                      {PROFILE.instagramHandle}
                    </h3>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-[#d6a84f]/35 bg-[#654a32]/28 px-3 py-1.5 font-mono text-[11px] font-medium text-[#e8cb88] transition group-hover:border-[#d6a84f]/65 group-hover:bg-[#654a32]/45 sm:px-3.5">
                  Follow
                </span>
              </div>
            </a>

            {/* Email Card — Stacks cleanly on narrow mobile screens */}
            <div
              data-cursor="card"
              className="jungle-glass w-full min-w-0 rounded-2xl border-[#d6a84f]/18 bg-[#08140e]/84 p-4 sm:rounded-3xl sm:p-6"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#8baf55]/30 bg-[#176b45]/24 text-[#8baf55] sm:h-12 sm:w-12">
                    <Mail className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8baf55]">
                      Email Address
                    </p>
                    <a
                      href={PROFILE.socials.email}
                      className="font-display block break-all text-sm font-medium text-[#f2efe6] transition hover:text-[#e8cb88] sm:truncate sm:text-base"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-[#d6a84f]/28 bg-[#06120c]/80 px-3.5 py-1.5 font-mono text-[11px] text-[#b6c0b2] transition hover:border-[#8fd15c]/60 hover:text-[#f2efe6] active:scale-95 sm:self-auto"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#8baf55]" />
                      <span className="text-[#c7de9a]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-[#d6a84f]/12 pt-4 text-xs text-[#b6c0b2]">
                <MapPin className="h-4 w-4 shrink-0 text-[#d6a84f]" strokeWidth={1.7} />
                <span>
                  Based in {PROFILE.location} • Available for Remote &amp; On-site Roles
                </span>
              </div>
            </div>

            {/* GitHub & LinkedIn Row — 1 col on tiny mobile, 2 cols from sm+ */}
            <div className="grid w-full min-w-0 grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="card"
                className="jungle-glass jungle-glass-hover flex min-w-0 items-center gap-3 rounded-2xl border-[#d6a84f]/16 bg-[#08140e]/84 p-3.5 sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8baf55]/25 bg-[#176b45]/20 text-[#e8cb88]">
                  <GitHubIcon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-display truncate text-sm font-medium text-[#f2efe6]">GitHub</p>
                  <p className="truncate font-mono text-[10px] text-[#8d9b89]">Code &amp; Repos</p>
                </div>
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="card"
                className="jungle-glass jungle-glass-hover flex min-w-0 items-center gap-3 rounded-2xl border-[#d6a84f]/16 bg-[#08140e]/84 p-3.5 sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d6a84f]/25 bg-[#654a32]/24 text-[#e8cb88]">
                  <LinkedInIcon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-display truncate text-sm font-medium text-[#f2efe6]">LinkedIn</p>
                  <p className="truncate font-mono text-[10px] text-[#8d9b89]">Network</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Interactive Contact Form — Fixed responsive widths & padding */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            data-cursor="card"
            className="jungle-glass relative w-full min-w-0 overflow-hidden rounded-2xl border-[#d6a84f]/22 bg-[#08140e]/86 p-5 sm:rounded-3xl sm:p-8 lg:col-span-7 lg:p-9"
            noValidate
          >
            {/* Subtle golden firefly ambient corner (radial gradient, zero heavy blur) */}
            <div
              className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(214, 168, 79, 0.14) 0%, rgba(124, 196, 92, 0.08) 45%, transparent 72%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 mb-5 flex items-center gap-2.5 sm:mb-6">
              <Feather className="h-4 w-4 shrink-0 text-[#d6a84f]" strokeWidth={1.75} />
              <h3 className="font-display text-lg font-medium text-[#f2efe6] sm:text-xl">
                Send a Message
              </h3>
            </div>

            <div className="relative z-10 grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#b6c0b2]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Alex Sharma"
                  required
                  className={inputClass}
                />
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#b6c0b2]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@example.com"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div className="relative z-10 mt-4 min-w-0">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#b6c0b2]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Collaboration / Developer Opportunity"
                className={inputClass}
              />
            </div>

            <div className="relative z-10 mt-4 min-w-0">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#b6c0b2]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                required
                className={`${inputClass} resize-none`}
              />
            </div>

            {status.text && (
              <div
                className={`relative z-10 mt-4 rounded-xl border px-4 py-3 text-xs font-medium ${
                  status.type === 'error'
                    ? 'border-[#b97a45]/45 bg-[#654a32]/30 text-[#f2d2a7]'
                    : 'border-[#8baf55]/40 bg-[#176b45]/25 text-[#d1e4a8]'
                }`}
              >
                {status.text}
              </div>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              className="jungle-btn-primary relative z-10 mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-medium tracking-wide text-[#f2efe6]"
            >
              <Send className="h-4 w-4 text-[#e8cb88]" />
              <span>Send Message</span>
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
