import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpenCheck, Briefcase, CheckCircle2, GitMerge, GitPullRequest, Shield, MessageSquare } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { Eyebrow } from './Eyebrow';

interface ExperienceProps {
  onOpenProjectById: (id: string) => void;
}

export const Experience: React.FC<ExperienceProps> = ({ onOpenProjectById }) => {
  const { featured } = PORTFOLIO.research;
  const { openSource } = PORTFOLIO;

  return (
    <section id="experience" className="bg-white px-4 py-16 xs:px-5 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl min-w-0 rounded-[20px] bg-[#F2F2F7] p-4 xs:rounded-[24px] xs:p-5 sm:rounded-[32px] sm:p-12">
        <Eyebrow lead="Experience &" bold="Research" />
        <h2 className="text-[1.75rem] font-bold tracking-[-0.035em] text-[#0C0C0C] xs:text-3xl sm:text-5xl">
          Where I&apos;ve contributed.
        </h2>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {PORTFOLIO.experience.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="flex min-w-0 flex-col rounded-[20px] bg-white p-5 sm:rounded-[24px] sm:p-7"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F2F2F7] text-[#1C1C1E]">
                    <Briefcase className="h-5 w-5 text-[#007AFF]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="break-words text-base font-bold leading-snug text-[#1C1C1E] sm:text-lg">{exp.role}</h3>
                    <p className="text-sm font-medium text-[#007AFF]">
                      {exp.company} ·{' '}
                      <span className="font-normal text-[#636366]">{exp.location}</span>
                    </p>
                  </div>
                </div>
                <span className="self-start shrink-0 rounded-full bg-[#F2F2F7] px-3 py-1 font-mono text-[11px] text-[#636366]">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {exp.highlights.slice(0, 4).map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#3A3A3C]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#007AFF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-6">
                <div className="flex flex-wrap gap-1.5">
                  {exp.stack.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-[#F2F2F7] px-2.5 py-0.5 font-mono text-[11px] text-[#1C1C1E]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {exp.projectId && (
                  <button
                    type="button"
                    onClick={() => onOpenProjectById(exp.projectId!)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#007AFF] hover:underline"
                  >
                    Project details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Open Source Contributions — GDG CHARUSAT */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-5 min-w-0 rounded-[20px] bg-white p-5 sm:rounded-[24px] sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-[#E5E5EB] pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#007AFF]/10 text-[#007AFF]">
                <GitPullRequest className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold leading-snug text-[#1C1C1E] sm:text-xl">
                  {openSource.organization}{' '}
                  <span className="font-normal text-[#8E8E93]">|</span>{' '}
                  <span className="font-semibold text-[#1C1C1E]">{openSource.role}</span>
                </h3>
                <p className="mt-0.5 text-sm text-[#636366]">
                  {openSource.fullOrganization}
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-[#009963]/10 px-3 py-1 text-xs font-semibold text-[#009963]">
              <GitMerge className="h-3.5 w-3.5" />
              {openSource.badge}
            </span>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#636366]">
            {openSource.summary}
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {openSource.contributions.map((item, idx) => {
              const Icon = idx === 0 ? MessageSquare : Shield;
              return (
                <div
                  key={item.project}
                  className="rounded-[18px] bg-[#F2F2F7] p-5 transition-colors hover:bg-[#E6E6EF]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#007AFF] shadow-sm">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h4 className="text-base font-bold text-[#1C1C1E]">
                        {item.project}
                      </h4>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#636366]">
                      {item.area}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#3A3A3C]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-[#E5E5EB] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {openSource.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#F2F2F7] px-2.5 py-1 font-mono text-[11px] text-[#1C1C1E]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="shrink-0 text-xs font-medium text-[#636366]">
              {openSource.highlight}
            </p>
          </div>
        </motion.div>

        {/* Research Publication Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 min-w-0 rounded-[20px] bg-[#1D1D1F] p-5 text-white sm:rounded-[24px] sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#007AFF] px-3 py-1 text-[11px] font-semibold text-white">
                <BookOpenCheck className="h-3.5 w-3.5" />
                {featured.statusBadge}
              </div>
              <h3 className="mt-3 break-words text-lg font-bold leading-snug sm:text-2xl">
                {featured.title}
              </h3>
              <p className="mt-2.5 text-sm text-white/75">
                {featured.conference}
              </p>
              <p className="mt-1.5 text-xs text-white/60">
                Authors:{' '}
                <strong className="font-medium text-white/90">
                  {featured.coAuthors.join(', ')}
                </strong>{' '}
                · {featured.dateLocation}
              </p>
            </div>

            <span className="shrink-0 self-start rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white/85 sm:self-center">
              {featured.publisher}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
