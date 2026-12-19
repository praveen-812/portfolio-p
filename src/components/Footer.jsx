import { Mail } from 'lucide-react';
import { InstagramIcon, GitHubIcon, LinkedInIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const socialLinks = [
    { label: 'Instagram', href: PROFILE.socials.instagram, icon: InstagramIcon },
    { label: 'GitHub', href: PROFILE.socials.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: PROFILE.socials.linkedin, icon: LinkedInIcon },
    { label: 'Email', href: PROFILE.socials.email, icon: Mail },
  ];

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#040409]/65 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <span className="galaxy-btn-gradient flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-bold text-white">
            PG
          </span>
          <div>
            <p className="font-display text-sm font-bold text-white">{PROFILE.name}</p>
            <p className="font-mono text-[11px] text-slate-400">{PROFILE.role}</p>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400">
          &copy; {CURRENT_YEAR} {PROFILE.name}. Crafted with React, Tailwind CSS &amp; Framer Motion.
        </p>

        <div className="flex items-center gap-2.5">
          {socialLinks.map(({ label, href, icon: Icon }) => {
            const isExternal = href.startsWith('http');
            return (
              <a
                key={label}
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-purple-400/50 hover:bg-purple-500/15 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
