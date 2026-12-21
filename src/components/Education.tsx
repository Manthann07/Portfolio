import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export const Education: React.FC = () => {
  const { education } = PORTFOLIO;

  return (
    <section id="education" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="07"
          eyebrow="Education"
          title="Academic foundation"
        />

        <SpotlightCard className="p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F2F0EC] text-[#18181B]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-normal text-[#18181B] sm:text-3xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#1D4ED8]">
                  {education.institution}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#71717A]">
                  <MapPin className="h-3.5 w-3.5" />
                  {education.location}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <span className="rounded-full border border-[#E7E5E4] bg-[#F9F8F6] px-3 py-1 font-mono text-xs font-medium text-[#3F3F46]">
                {education.period}
              </span>
              <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                CGPA: {education.cgpa}
              </span>
            </div>
          </div>

          <div className="mt-6 border-t border-[#E7E5E4] pt-5">
            <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-[#71717A]">
              Relevant Coursework
            </p>
            <div className="flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-full border border-[#E7E5E4] bg-[#F9F8F6] px-3 py-1 text-xs font-medium text-[#3F3F46]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};
