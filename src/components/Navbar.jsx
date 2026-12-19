import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Compass } from 'lucide-react';
import { InstagramIcon } from './SocialIcons';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'basecamp', label: 'Basecamp' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionEls = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sectionEls.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0.05 }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl px-3.5 py-2 transition-all duration-300 sm:px-5 sm:py-2.5 ${
          scrolled
            ? 'border border-[#d6a84f]/28 bg-[#07140d]/94 shadow-[0_14px_38px_-14px_rgba(2,8,5,0.92)] backdrop-blur-md'
            : 'border border-[#f2efe6]/14 bg-[#08160f]/58 backdrop-blur-md'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6a84f]/45 bg-gradient-to-br from-[#176b45] via-[#215538] to-[#102a1d] font-display text-sm font-semibold tracking-wide text-[#f2efe6] shadow-[0_6px_18px_-8px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#e8cb88]/70">
            PG
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm font-semibold tracking-wide text-[#f2efe6] sm:text-[15px]">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[9.5px] tracking-[0.06em] text-[#b6c0b2] uppercase">
              Full Stack Developer
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative block whitespace-nowrap rounded-xl px-2.5 py-1.5 text-[13px] font-medium transition-colors xl:px-3 ${
                    isActive
                      ? 'text-[#f8eed2]'
                      : 'text-[#b6c0b2] hover:text-[#f2efe6]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-[#d6a84f]/38 bg-[#176b45]/28"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Actions */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <a
            href={PROFILE.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#f2efe6]/12 bg-[#0b1b13]/65 px-2.5 py-2 text-xs font-medium text-[#e8cb88] transition hover:border-[#d6a84f]/45 hover:bg-[#173425]/70 hover:text-[#f8eed2] xl:px-3"
            aria-label={`Instagram ${PROFILE.instagramHandle}`}
            title={PROFILE.instagramHandle}
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#d6a84f]" />
            <span className="hidden xl:inline">{PROFILE.instagramHandle}</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="jungle-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
          >
            <Compass className="h-3.5 w-3.5 text-[#e8cb88]" />
            <span>Connect</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d6a84f]/25 bg-[#0b1b13]/70 text-[#f2efe6] transition hover:border-[#d6a84f]/50 active:scale-95"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="jungle-glass mx-auto mt-2 max-w-6xl rounded-2xl border border-[#d6a84f]/22 bg-[#08160f]/94 p-4 shadow-2xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`block min-h-[42px] rounded-xl px-3 py-2.5 text-center text-sm font-medium transition active:scale-[0.97] ${
                        isActive
                          ? 'border border-[#d6a84f]/42 bg-[#176b45]/30 text-[#f8eed2]'
                          : 'border border-transparent bg-[#f2efe6]/[0.03] text-[#b6c0b2] hover:bg-[#176b45]/18 hover:text-[#f2efe6]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 flex gap-2 border-t border-[#d6a84f]/15 pt-3">
              <a
                href={PROFILE.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="jungle-btn-secondary flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-medium"
              >
                <InstagramIcon className="h-4 w-4 text-[#d6a84f]" />
                <span>{PROFILE.instagramHandle}</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="jungle-btn-primary flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold"
              >
                <Compass className="h-4 w-4 text-[#e8cb88]" />
                <span>Connect</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
