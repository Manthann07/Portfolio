import React from 'react';
import { motion } from 'framer-motion';
import { Cloud } from 'lucide-react';
import { Eyebrow } from './Eyebrow';
import { PillButton } from './PillButton';

const STACK_LOGOS = [
  'AWS EC2',
  'Amazon S3',
  'AWS Lambda',
  'Amazon VPC',
  'CloudTrail',
  'EventBridge',
  'DynamoDB',
  'Athena',
  'CloudFormation',
  'Docker',
  'Linux',
  'React.js',
  'Node.js',
  'Python',
  'FastAPI',
];

export const About: React.FC = () => {
  const repeated = [...STACK_LOGOS, ...STACK_LOGOS];

  return (
    <section id="about" className="bg-white px-4 py-16 xs:px-5 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Big Editorial Statement with Inline Toggle Icon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <Eyebrow lead="Who" bold="I Am?" />

          <h2 className="text-[1.75rem] font-bold leading-[1.18] tracking-[-0.035em] text-[#0C0C0C] xs:text-3xl sm:text-5xl lg:text-[54px]">
            An engineer fueled by curiosity, turning{' '}
            <span className="mx-1 inline-flex h-8 w-14 items-center justify-end rounded-full bg-[#1D1D1F] p-1 align-middle sm:h-12 sm:w-20 sm:p-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#007AFF] text-white sm:h-9 sm:w-9">
                <Cloud className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
              </span>
            </span>{' '}
            ideas into scalable cloud &amp; software systems.
          </h2>

          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#636366] sm:mt-6 sm:text-base">
            I&apos;m Manthan Bhadaliya, a B.Tech Information Technology student at
            CSPIT, CHARUSAT University (2023–2027). I focus on AWS Cloud
            Engineering, Cloud Security, DevOps automation, full-stack development,
            and applied AI/ML research.
          </p>

          <div className="mt-8">
            <PillButton label="View Experience" href="#experience" variant="light" />
          </div>
        </motion.div>

        {/* Left-anchored Label + Grayscale Marquee */}
        <div className="mt-14 flex min-w-0 flex-col gap-5 border-t border-[#E5E5EB] pt-8 sm:mt-20 sm:pt-10 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-xs font-medium leading-snug text-[#636366] md:w-44">
            Core technologies
            <br />I work with every day
          </p>

          <div className="marquee-wrapper relative min-w-0 flex-1 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent" />
            <div className="animate-marquee items-center gap-10 pr-10">
              {repeated.map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="shrink-0 text-lg font-bold tracking-tight text-[#AEAEB2] transition-colors hover:text-[#1C1C1E]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
