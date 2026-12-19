import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  Copy,
  Check,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { InstagramIcon, GitHubIcon, LinkedInIcon } from './SocialIcons';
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
      window.location.href = PROFILE.socials.email;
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

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          badge="Get In Touch 📩"
          title="Let's Build"
          highlight="Something Great"
          subtitle="Have an internship, junior developer role, or collaboration in mind? Reach out via the form or connect directly on Instagram & email."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Instagram Spotlight Card */}
            <a
              href={PROFILE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover group relative overflow-hidden rounded-3xl p-6"
            >
              <div className="pointer-events-none absolute -top-14 -right-14 h-36 w-36 rounded-full bg-gradient-to-br from-pink-500/30 via-purple-500/20 to-amber-400/20 blur-2xl" />
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white shadow-[0_0_24px_rgba(236,72,153,0.4)]">
                    <InstagramIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-pink-300">
                      Instagram Profile
                    </p>
                    <h3 className="font-display text-lg font-bold text-white">
                      {PROFILE.instagramHandle}
                    </h3>
                  </div>
                </div>
                <span className="rounded-xl border border-pink-400/30 bg-pink-500/10 px-3 py-1.5 font-mono text-xs font-medium text-pink-200 transition group-hover:bg-pink-500/20">
                  Follow
                </span>
              </div>
            </a>

            {/* Email Card */}
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                      Email Address
                    </p>
                    <a
                      href={PROFILE.socials.email}
                      className="font-display text-sm font-semibold text-white hover:text-cyan-200 sm:text-base"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-slate-400">
                <MapPin className="h-4 w-4 text-purple-400" />
                <span>Based in {PROFILE.location} • Available for Remote &amp; On-site Roles</span>
              </div>
            </div>

            {/* GitHub & LinkedIn Row */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center gap-3 rounded-2xl p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-purple-300">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">GitHub</p>
                  <p className="font-mono text-[11px] text-slate-400">Code &amp; Repos</p>
                </div>
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center gap-3 rounded-2xl p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-blue-300">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-white">LinkedIn</p>
                  <p className="font-mono text-[11px] text-slate-400">Network</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-7"
            noValidate
          >
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-blue-600/15 blur-3xl" />

            <div className="mb-6 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              <h3 className="font-display text-xl font-bold text-white">Send a Message</h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-slate-300"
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
                  className="w-full rounded-xl border border-white/10 bg-[#060812]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-purple-400/70 focus:ring-2 focus:ring-purple-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-slate-300"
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
                  className="w-full rounded-xl border border-white/10 bg-[#060812]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-purple-400/70 focus:ring-2 focus:ring-purple-500/20"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-xs text-slate-300"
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
                className="w-full rounded-xl border border-white/10 bg-[#060812]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-purple-400/70 focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-slate-300"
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
                className="w-full resize-none rounded-xl border border-white/10 bg-[#060812]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-purple-400/70 focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            {status.text && (
              <div
                className={`mt-4 rounded-xl border px-4 py-3 text-xs font-medium ${
                  status.type === 'error'
                    ? 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                    : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                }`}
              >
                {status.text}
              </div>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="galaxy-btn-gradient mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-white"
            >
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
