import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpenCheck, GitMerge, ShieldCheck, Trophy } from 'lucide-react';
import { Eyebrow } from './Eyebrow';
import { PillButton } from './PillButton';

const HIGHLIGHTS = [
  {
    num: '01',
    title: 'GDG CHARUSAT Open Source',
    sub: 'Merged PRs improving PDF QA Bot session persistence & Zaplink Cloudinary security.',
    cardClass: 'bg-[#E11D48] text-white',
    Icon: GitMerge,
  },
  {
    num: '02',
    title: 'AWS Certified (CLF-C02)',
    sub: 'Amazon Web Services Cloud Practitioner covering IAM, VPC, EC2, S3, Lambda & security.',
    cardClass: 'bg-[#007AFF] text-white',
    Icon: ShieldCheck,
  },
  {
    num: '03',
    title: 'SmartCom 2026 (Springer Nature)',
    sub: "Paper: \"From Brick-and-Mortar to Digital Agility: Walmart's Agile Journey and Its Edge Over Traditional US Retailers\" · 19–21 Jan 2026, Pune.",
    cardClass: 'bg-[#2C2C2E] text-white',
    Icon: BookOpenCheck,
  },
  {
    num: '04',
    title: 'Top 50 / 900+ Hackathon',
    sub: 'Odoo x MSU Hackathon — AI-powered Nutrition Planner Website (Nutrivista).',
    cardClass: 'bg-[#5856D6] text-white',
    Icon: Trophy,
  },
  {
    num: '05',
    title: 'NPTEL Silver Medal',
    sub: '78% in Data Structures and Algorithms Using Java + AWS Cloud Clubs appreciation.',
    cardClass: 'bg-white text-[#1C1C1E]',
    Icon: Award,
  },
];

export const HighlightsDark: React.FC = () => {
  return (
    <section className="bg-[#1D1D1F] px-4 py-16 text-white xs:px-5 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <Eyebrow lead="Key" bold="Highlights" dark />
              <h2 className="text-[1.85rem] font-bold leading-[1.1] tracking-[-0.035em] text-white xs:text-4xl sm:text-5xl">
                Proof in the
                <br />
                numbers &amp; work.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
                A snapshot of verified certifications, academic standing,
                research selection, and hackathon recognition.
              </p>
              <div className="mt-8">
                <PillButton label="View All Credentials" href="#faq" variant="light" />
              </div>
            </div>
          </div>

          {/* Right Color-Coded Numbered Stack */}
          <div className="space-y-4 lg:col-span-7">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  whileHover={{ y: -3 }}
                  className={`relative overflow-hidden rounded-[20px] p-5 xs:rounded-[24px] xs:p-6 sm:p-8 ${item.cardClass}`}
                >
                  <Icon
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 -right-4 h-32 w-32 opacity-10"
                  />
                  <div className="relative z-10">
                    <span className="font-mono text-xs font-semibold opacity-75">
                      {item.num}
                    </span>
                    <h3 className="mt-3 text-xl font-bold tracking-tight xs:text-2xl sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed opacity-85">
                      {item.sub}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
