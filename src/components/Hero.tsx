import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Star } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { PillButton } from './PillButton';

interface HeroProps {
  onOpenResumeInfo: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export const Hero: React.FC<HeroProps> = ({ onOpenResumeInfo }) => {
  const { profile } = PORTFOLIO;

  const handleResume = (e: React.MouseEvent<HTMLElement>) => {
    if (!profile.resumeAvailable) {
      e.preventDefault();
      onOpenResumeInfo();
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E5E5EB] bg-white px-3 pb-12 pt-[max(2.75rem,env(safe-area-inset-top,0px))] xs:px-5 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8"
    >
      {/* Subtle soft isometric tile grid backdrop */}
      <div
        aria-hidden="true"
        className="dmazing-tile-grid pointer-events-none absolute inset-0 opacity-70"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Bold Editorial Stack */}
          <div className="min-w-0 lg:col-span-7">
            {/* Proof pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#E5E5EB] bg-[#F2F2F7] py-1.5 pl-1.5 pr-3 text-[10px] font-medium text-[#1C1C1E] xs:pr-3.5 xs:text-[11px] sm:gap-2.5 sm:pl-2 sm:pr-4 sm:text-xs"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#007AFF] text-white">
                <ShieldCheck className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 leading-snug">AWS Certified (CLF-C02) · B.Tech IT 2023–2027</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="mt-5 text-[clamp(2rem,8.2vw,3rem)] font-bold leading-[1.04] tracking-[-0.045em] text-[#0C0C0C] xs:mt-6 xs:text-[clamp(2.2rem,8.2vw,3.2rem)] sm:text-6xl lg:text-[66px]"
            >
              I turn cloud
              <br />
              complexity into
              <br />
              clarity.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
              className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#636366] xs:mt-5 sm:text-[17px]"
            >
              Manthan Bhadaliya — Cloud Engineer, AWS Certified practitioner, and
              full-stack developer crafting resilient AWS architectures, DevOps
              workflows, and AI/ML tools.
            </motion.p>

            {/* Rating / Academic Proof Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
              className="mt-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#E5E5EB] bg-white px-3 py-1.5 text-[11px] text-[#636366] shadow-sm xs:mt-6 xs:px-3.5 xs:text-xs"
            >
              <Star className="h-3.5 w-3.5 fill-[#007AFF] text-[#007AFF]" />
              <span>
                <strong className="font-semibold text-[#1C1C1E]">Cloud Engineering</strong>{' '}
                · DevOps · Open Source
              </span>
            </motion.div>

            {/* Signature Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
              className="mt-7 flex w-full flex-col items-stretch gap-3 xs:mt-8 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center sm:mt-8"
            >
              <PillButton
                label="View Projects"
                href="#projects"
                variant="dark"
                className="min-[420px]:w-auto"
              />
              <PillButton
                label="Download Resume"
                href={profile.resumePath}
                download={profile.resumeAvailable ? 'Manthan_Bhadaliya_Resume.pdf' : undefined}
                onClick={handleResume}
                variant="light"
                className="min-[420px]:w-auto"
              />
            </motion.div>
          </div>

          {/* Right: Tactile Layered Hardware-Style Portrait Cube */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
            className="mx-auto flex w-full min-w-0 max-w-[280px] justify-center xs:max-w-[320px] sm:max-w-[360px] lg:col-span-5 lg:mx-0 lg:max-w-none lg:justify-end"
          >
            <div className="relative w-full pb-3 pr-3">
              {/* Back electric-blue offset hardware layer */}
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2.5 -right-2.5 inset-0 rounded-[28px] bg-[#007AFF] sm:-bottom-3 sm:-right-3 sm:rounded-[36px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-1 -right-1 inset-0 rounded-[28px] bg-[#1D1D1F] sm:-bottom-1.5 sm:-right-1.5 sm:rounded-[36px]"
                />

                {/* Main White Bezel Card with Manthan's Portrait */}
                <div className="relative overflow-hidden rounded-[28px] border border-[#E5E5EB] bg-white p-2.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.18)] sm:rounded-[36px] sm:p-3">
                  <div className="relative overflow-hidden rounded-[22px] bg-[#F2F2F7] sm:rounded-[26px]">
                    <img
                      src={profile.avatar}
                      alt={profile.fullName}
                      className="aspect-[4/4.6] w-full object-cover object-top"
                    />
                  </div>

                  {/* Tactile Toggle Strip underneath photo */}
                  <div className="mt-3 flex items-center justify-between px-2 pb-1">
                    <div>
                      <p className="text-sm font-semibold text-[#1C1C1E]">
                        {profile.fullName}
                      </p>
                      <p className="text-xs text-[#636366]">Gujarat, India</p>
                    </div>
                    <div className="flex h-8 w-14 items-center rounded-full bg-[#007AFF] p-1 shadow-inner">
                      <div className="ml-auto h-6 w-6 rounded-full bg-white shadow" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
