import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Compass, Rocket, Terminal } from 'lucide-react';
import { Eyebrow } from './Eyebrow';
import { PillButton } from './PillButton';

const STEPS = [
  {
    num: '1',
    title: 'Design the Architecture',
    desc: 'Map requirements into secure VPCs, event-driven flows, clear APIs, and scalable data models before writing code.',
    Icon: Compass,
  },
  {
    num: '2',
    title: 'Build & Automate',
    desc: 'Implement clean full-stack services, serverless AWS Lambda workflows, Docker containers, and automated CI/CD pipelines.',
    Icon: Terminal,
  },
  {
    num: '3',
    title: 'Secure, Monitor & Ship',
    desc: 'Apply least-privilege IAM, CloudTrail observability, SNS alerting, and thorough validation for reliable delivery.',
    Icon: Rocket,
  },
];

export const Process: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'end 50%'],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });

  return (
    <section ref={ref} className="bg-white px-4 pb-16 xs:px-5 sm:px-6 sm:pb-24 lg:px-8">
      <div className="mx-auto max-w-6xl min-w-0 rounded-[20px] bg-[#F2F2F7] p-4 xs:rounded-[24px] xs:p-5 sm:rounded-[32px] sm:p-12">
        <Eyebrow lead="How" bold="I Build?" />
        <h2 className="text-[1.75rem] font-bold tracking-[-0.035em] text-[#0C0C0C] xs:text-3xl sm:text-5xl">
          It&apos;s simple &amp; structured!
        </h2>

        {/* Scroll-linked blue progress bar */}
        <div className="mt-10 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E5EB]">
          <motion.div
            style={{ scaleX }}
            className="h-full origin-left rounded-full bg-[#007AFF]"
          />
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.Icon;
            return (
              <div key={step.num} className="flex flex-col">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#1C1C1E] shadow-sm">
                  <Icon className="h-5 w-5 text-[#007AFF]" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-[#1C1C1E]">
                  {step.num}- {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#636366]">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
          <PillButton label="Contact Me" href="#contact" variant="dark" />
          <PillButton label="Explore Skills" href="#skills" variant="light" />
        </div>
      </div>
    </section>
  );
};
