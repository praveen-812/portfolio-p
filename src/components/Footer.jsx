import { Mail } from 'lucide-react';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const socialLinks = [
    { label: 'Instagram', href: PROFILE.socials.instagram, icon: InstagramIcon },
    { label: 'GitHub', href: PROFILE.socials.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: PROFILE.socials.linkedin, icon: LinkedInIcon },
    { label: 'Email', href: PROFILE.socials.email, icon: Mail },
  ];

  const handleNav = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative z-10 border-t border-[#d6a84f]/16 bg-[#050e09]/88 py-12 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand mark */}
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d6a84f]/40 bg-gradient-to-br from-[#176b45] to-[#0d2218] font-display text-sm font-medium text-[#e8cb88] shadow-[0_6px_18px_-6px_rgba(8,22,15,0.9)]">
              PG
            </span>
            <div>
              <p className="font-display text-base font-medium text-[#f2efe6]">{PROFILE.name}</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d9b89]">
                {PROFILE.role}
              </p>
            </div>
          </div>

          {/* Quiet navigation row */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="text-xs font-medium text-[#b6c0b2] transition hover:text-[#e8cb88]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social icon row */}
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d6a84f]/20 bg-[#08160f]/75 text-[#b6c0b2] transition hover:border-[#d6a84f]/55 hover:bg-[#176b45]/25 hover:text-[#e8cb88]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom hairline copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#8baf55]/12 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#8d9b89]">
            &copy; {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6f7d6c]">
            <a
              href={PROFILE.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#e8cb88]"
            >
              View Source on GitHub
            </a>
            <span className="mx-2">&bull;</span>
            React &bull; Tailwind CSS &bull; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
