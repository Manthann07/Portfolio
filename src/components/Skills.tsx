import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Brain,
  Cloud,
  Code2,
  Database,
  Flame,
  Layout,
  Server,
  Trophy,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { Eyebrow } from './Eyebrow';

const SKILL_CARDS = [
  {
    title: 'Cloud & AWS',
    desc: 'EC2, S3, IAM, VPC, Lambda, CloudTrail, EventBridge, DynamoDB, SNS, Athena & CloudFormation.',
    Icon: Cloud,
  },
  {
    title: 'DevOps & Linux',
    desc: 'Docker containers, Linux CLI, CI/CD pipelines, Nginx, PM2, Git & GitHub workflows.',
    Icon: Server,
  },
  {
    title: 'Full-Stack Web',
    desc: 'React.js, Vite, Tailwind CSS, Node.js, Express.js, FastAPI, REST APIs, JWT & OAuth 2.0.',
    Icon: Layout,
  },
  {
    title: 'Languages & DSA',
    desc: 'C++, Python, Java (NPTEL Silver Medal), C, and JavaScript problem solving.',
    Icon: Code2,
  },
  {
    title: 'Databases & Mobile',
    desc: 'MongoDB, Mongoose, MySQL, Firebase Auth, Flutter & Dart cross-platform apps.',
    Icon: Database,
  },
  {
    title: 'AI, ML & OCR',
    desc: 'TensorFlow, Keras, VGG16, Tesseract OCR, EasyOCR & IndicBERT semantic search.',
    Icon: Brain,
  },
];

export const Skills: React.FC = () => {
  const { problemSolving, profile } = PORTFOLIO;

  const stats = [
    { label: 'Questions Solved', value: problemSolving.questionsSolved, sub: 'Across platforms' },
    { label: 'Active Days', value: problemSolving.activeDays, sub: 'Consistent practice' },
    { label: 'Max Streak', value: problemSolving.maxStreak, sub: 'Days in a row', icon: Flame },
    { label: 'Contests', value: problemSolving.contests, sub: problemSolving.contestsBreakdown, icon: Trophy },
  ];

  return (
    <section id="skills" className="bg-white px-4 pb-16 xs:px-5 sm:px-6 sm:pb-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Eyebrow lead="Technical" bold="Skills" />
        <h2 className="text-[1.85rem] font-bold tracking-[-0.035em] text-[#0C0C0C] xs:text-4xl sm:text-5xl">
          What I&apos;m great at.
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CARDS.map((card, idx) => {
            const Icon = card.Icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className="rounded-[20px] bg-[#F2F2F7] p-5 transition-colors hover:bg-[#E6E6EF] sm:p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1C1C1E] shadow-sm">
                  <Icon className="h-5 w-5 text-[#007AFF]" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-[#1C1C1E]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#636366]">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Problem Solving & Competitive Programming Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-6 overflow-hidden rounded-[24px] bg-[#1D1D1F] p-5 text-white xs:p-6 sm:rounded-[28px] sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A84FF]">
                Problem Solving &amp; DSA
              </p>
              <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                Consistent daily practice.
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={profile.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#1C1C1E] transition-colors hover:bg-[#F2F2F7]"
              >
                LeetCode
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.codolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#007AFF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#006BE6]"
              >
                Codolio Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-medium text-white/60">
                      {stat.label}
                    </p>
                    {Icon && <Icon className="h-3.5 w-3.5 text-[#0A84FF]" />}
                  </div>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-white xs:text-3xl sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] text-white/50">{stat.sub}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
