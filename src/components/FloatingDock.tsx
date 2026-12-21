import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO } from '../data/portfolio';

const DOCK_LINKS = [
  { label: 'About', short: 'About', href: '#about' },
  { label: 'Projects', short: 'Work', href: '#projects' },
  { label: 'Experience', short: 'Exp', href: '#experience' },
  { label: 'Skills', short: 'Skills', href: '#skills' },
  { label: 'FAQ', short: 'FAQ', href: '#faq' },
];

export const FloatingDock: React.FC = () => {
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const ids = ['home', 'about', 'projects', 'experience', 'skills', 'faq', 'contact'];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(`#${id}`);
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-[calc(6px+env(safe-area-inset-bottom,0px))] z-40 flex justify-center px-2.5">
        <motion.nav
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Primary floating navigation"
          className="pointer-events-auto flex w-full max-w-[560px] items-center rounded-full border border-white/10 bg-[#1D1D1F]/95 p-1 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md sm:w-auto sm:p-1.5"
        >
          <div className="flex w-full items-center justify-between gap-0.5 sm:w-auto sm:justify-start">
            {DOCK_LINKS.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative flex min-h-[44px] min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-full px-1 text-[10px] font-medium transition-colors xs:px-2.5 xs:text-[11px] sm:min-h-0 sm:flex-none sm:px-3.5 sm:py-1.5 sm:text-xs ${
                    isActive ? 'text-white' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dockActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/15"
                    />
                  )}
                  <span className="xs:hidden">{item.short}</span>
                  <span className="hidden xs:inline">{item.label}</span>
                </a>
              );
            })}
          </div>
        </motion.nav>
      </div>

      <motion.a
        href="#contact"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -2 }}
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-5 z-40 hidden items-center gap-2.5 rounded-full border border-white/10 bg-[#1D1D1F]/95 py-1.5 pl-1.5 pr-4 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md xl:flex"
      >
        <div className="relative">
          <img
            src={PORTFOLIO.profile.avatar}
            alt={PORTFOLIO.profile.fullName}
            className="h-9 w-9 rounded-full object-cover object-top ring-2 ring-[#007AFF]/60"
          />
          <span className="absolute -top-2 left-0 rounded-full bg-[#009963] px-1.5 py-[1px] text-[9px] font-semibold uppercase tracking-wide text-white shadow">
            Available
          </span>
        </div>
        <div className="leading-tight">
          <p className="text-[11px] font-semibold text-white">Let&apos;s Talk</p>
          <p className="text-[10px] text-white/60">Cloud &amp; SWE Roles</p>
        </div>
      </motion.a>
    </>
  );
};
