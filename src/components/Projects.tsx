import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Layers,
  ScanLine,
  Shield,
  Brain,
} from 'lucide-react';
import { PORTFOLIO, ProjectCategory, ProjectItem } from '../data/portfolio';
import { Eyebrow } from './Eyebrow';
import { PillButton } from './PillButton';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: Array<'All' | ProjectCategory> = [
  'All',
  'AWS & Cloud',
  'Full Stack',
  'Mobile',
  'AI & DevOps',
];

const FEATURED_VISUALS = [
  {
    bg: 'bg-[#1D1D1F] text-white',
    pill: 'bg-white/15 text-white',
    iconBg: 'bg-[#009963] text-white',
    Icon: Shield,
    meta: 'CloudSentinel · Security Framework',
  },
  {
    bg: 'bg-[#007AFF] text-white',
    pill: 'bg-white/20 text-white',
    iconBg: 'bg-white text-[#007AFF]',
    Icon: Shield,
    meta: 'Cloud Security · Serverless',
  },
  {
    bg: 'bg-[#F2F2F7] text-[#1C1C1E]',
    pill: 'bg-white text-[#1C1C1E]',
    iconBg: 'bg-[#1C1C1E] text-white',
    Icon: Cloud,
    meta: 'AWS Networking · Multi-AZ',
  },
  {
    bg: 'bg-[#5856D6] text-white',
    pill: 'bg-white/20 text-white',
    iconBg: 'bg-white text-[#5856D6]',
    Icon: ScanLine,
    meta: 'AI / NLP · 500+ PDFs',
  },
  {
    bg: 'bg-[#E6E6EF] text-[#1C1C1E]',
    pill: 'bg-white text-[#1C1C1E]',
    iconBg: 'bg-[#007AFF] text-white',
    Icon: Brain,
    meta: 'Deep Learning · VGG16',
  },
];

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const railRef = useRef<HTMLDivElement>(null);

  const featuredProjects = useMemo(
    () => PORTFOLIO.projects.filter((p) => p.featured),
    []
  );
  const otherProjects = useMemo(
    () => PORTFOLIO.projects.filter((p) => !p.featured),
    []
  );
  const filteredOther = useMemo(() => {
    if (activeFilter === 'All') return otherProjects;
    return otherProjects.filter((p) => p.category === activeFilter);
  }, [activeFilter, otherProjects]);

  const scrollRail = (dir: 'left' | 'right') => {
    if (!railRef.current) return;
    const firstCard = railRef.current.firstElementChild as HTMLElement | null;
    const gap = Number.parseFloat(getComputedStyle(railRef.current).columnGap) || 0;
    const step = firstCard ? firstCard.offsetWidth + gap : railRef.current.clientWidth;
    railRef.current.scrollBy({
      left: dir === 'right' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="projects" className="bg-white px-3 pb-14 pt-8 xs:px-5 sm:px-6 sm:pb-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header Row + Carousel Arrows */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow lead="Recent" bold="Projects" />
            <h2 className="text-[1.7rem] font-bold leading-[1.12] tracking-[-0.035em] text-[#0C0C0C] xs:text-4xl sm:text-5xl">
              I built these. Yes, really.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRail('left')}
              aria-label="Scroll featured projects left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E5EB] bg-white text-[#1C1C1E] transition-colors hover:bg-[#F2F2F7]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('right')}
              aria-label="Scroll featured projects right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E5EB] bg-white text-[#1C1C1E] transition-colors hover:bg-[#F2F2F7]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Featured Large Rounded Showcase Rail */}
        <div
          ref={railRef}
          className="touch-scroll mt-8 -mx-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 xs:-mx-4 xs:px-5 sm:mx-0 sm:mt-10 sm:gap-5 sm:px-0"
        >
          {featuredProjects.map((project, idx) => {
            const theme = FEATURED_VISUALS[idx % FEATURED_VISUALS.length];
            const Icon = theme.Icon;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                whileHover={{ y: -2 }}
                onClick={() => onSelectProject(project)}
                className={`group flex w-[calc(100vw-3rem)] max-w-[420px] shrink-0 snap-center cursor-pointer flex-col justify-between rounded-[24px] p-4 transition-shadow xs:p-6 sm:w-[420px] sm:snap-start sm:rounded-[28px] sm:p-8 ${theme.bg}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${theme.iconBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`max-w-[70%] rounded-full px-2.5 py-1 text-right text-[10px] font-semibold leading-snug sm:max-w-none sm:px-3 sm:text-[11px] ${theme.pill}`}
                    >
                      0{idx + 1} · {theme.meta}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold leading-snug tracking-tight sm:mt-6 sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed opacity-80">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-full px-2.5 py-1 font-mono text-[11px] ${theme.pill}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-current/15 pt-4 text-sm font-semibold">
                    <span>View architecture &amp; details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* All Additional Projects Filter Grid */}
        <div className="mt-14">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-[#1C1C1E]">
              More Builds{' '}
              <span className="ml-1 font-mono text-xs font-normal text-[#8E8E93]">
                ({filteredOther.length})
              </span>
            </p>

            <div
              className="touch-scroll -mx-4 flex flex-nowrap gap-1 overflow-x-auto bg-transparent px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:rounded-full sm:bg-[#F2F2F7] sm:p-1 sm:px-1"
              role="tablist"
              aria-label="Filter projects"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`relative shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition-colors sm:bg-transparent sm:py-1.5 ${
                      isActive
                        ? 'text-white'
                        : 'bg-[#F2F2F7] text-[#636366] hover:text-[#1C1C1E] sm:bg-transparent'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="dmazingProjectFilter"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#1C1C1E]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredOther.map((project) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ y: -3 }}
                  onClick={() => onSelectProject(project)}
                  className="group flex cursor-pointer flex-col rounded-[20px] bg-[#F2F2F7] p-5 transition-colors hover:bg-[#E6E6EF]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#636366]">
                      <Layers className="h-3.5 w-3.5 text-[#007AFF]" />
                      {project.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#8E8E93] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#007AFF]" />
                  </div>

                  <h3 className="mt-3 text-base font-bold leading-snug text-[#1C1C1E]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#636366]">
                    {project.summary}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1 pt-4">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] text-[#1C1C1E]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="mt-10 flex justify-start">
            <PillButton label="Let's Build Together" href="#contact" variant="blue" />
          </div>
        </div>
      </div>
    </section>
  );
};
