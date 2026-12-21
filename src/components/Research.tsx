import React from 'react';
import { ArrowUpRight, BookOpenCheck, FileText, Users } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

interface ResearchProps {
  onOpenProjectById: (id: string) => void;
}

export const Research: React.FC<ResearchProps> = ({ onOpenProjectById }) => {
  const { featured, companion } = PORTFOLIO.research;

  return (
    <section id="research" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow="Research & Publications"
          title="Published & academic work"
        />

        <div className="space-y-5">
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                <BookOpenCheck className="h-3.5 w-3.5" />
                {featured.statusBadge}
              </span>
              <span className="rounded-full border border-[#E7E5E4] bg-[#F9F8F6] px-3 py-1 text-xs font-medium text-[#52525B]">
                {featured.publisher}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-3xl font-normal leading-tight text-[#18181B]">
              {featured.title}
            </h3>

            <p className="mt-2 text-sm font-medium text-[#1D4ED8]">
              {featured.conference}
            </p>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#52525B]">
              {featured.abstract}
            </p>

            <div className="mt-6 grid gap-4 border-t border-[#E7E5E4] pt-5 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  Institution
                </p>
                <p className="mt-1 text-sm font-medium text-[#18181B]">
                  {featured.institution}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  <Users className="h-3 w-3" />
                  Co-authors &amp; Mentor
                </p>
                <p className="mt-1 text-sm font-medium text-[#18181B]">
                  {featured.coAuthors.join(', ')}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  Models
                </p>
                <p className="mt-1 text-sm font-medium text-[#18181B]">
                  {featured.models.join(', ')} · Object Detection
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E5E4] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {featured.researchAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-[#F2F0EC] px-2.5 py-0.5 font-mono text-[11px] text-[#3F3F46]"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <span className="text-xs font-medium text-[#71717A]">
                {featured.linkLabel}
              </span>
            </div>
          </SpotlightCard>

          <SpotlightCard delay={0.08} className="p-6 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#1D4ED8]">
                  <FileText className="h-3.5 w-3.5" />
                  {companion.eyebrow}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-normal text-[#18181B]">
                  {companion.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  {companion.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {companion.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#F2F0EC] px-2.5 py-0.5 font-mono text-[11px] text-[#3F3F46]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenProjectById(companion.projectId)}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#D6D3D1] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:bg-[#F2F0EC]"
              >
                Open Details
                <ArrowUpRight className="h-3.5 w-3.5 text-[#1D4ED8]" />
              </button>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
