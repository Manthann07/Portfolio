import React from 'react';
import { Award, BadgeCheck } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      className="border-y border-[#E7E5E4] bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow="Credentials"
          title="Certifications & achievements"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <SpotlightCard hoverLift={false} className="overflow-hidden p-0">
            <div className="flex items-center gap-2 border-b border-[#E7E5E4] bg-[#F9F8F6] px-6 py-3.5">
              <BadgeCheck className="h-4 w-4 text-[#1D4ED8]" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#3F3F46]">
                Certifications ({PORTFOLIO.certifications.length})
              </h3>
            </div>
            <div className="divide-y divide-[#E7E5E4]">
              {PORTFOLIO.certifications.map((cert) => (
                <div
                  key={`${cert.title}-${cert.issuer}`}
                  className="flex items-start justify-between gap-4 px-6 py-4 transition-colors hover:bg-[#F9F8F6]/70"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#18181B]">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#71717A]">{cert.issuer}</p>
                  </div>
                  {cert.detail && (
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        cert.highlight
                          ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'bg-[#F2F0EC] text-[#52525B]'
                      }`}
                    >
                      {cert.detail}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </SpotlightCard>

          <div className="space-y-3">
            <div className="mb-2 flex items-center gap-2 px-1">
              <Award className="h-4 w-4 text-[#1D4ED8]" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#3F3F46]">
                Achievements &amp; Recognition ({PORTFOLIO.achievements.length})
              </h3>
            </div>
            {PORTFOLIO.achievements.map((item, idx) => (
              <SpotlightCard
                key={item.title}
                delay={idx * 0.05}
                className="p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#18181B]">
                    {item.title}
                  </h4>
                  {item.badge && (
                    <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1D4ED8]">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#1D4ED8]">
                  {item.organization}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                  {item.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
