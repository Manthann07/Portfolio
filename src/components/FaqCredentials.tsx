import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Mail, Phone } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { Eyebrow } from './Eyebrow';
import { PillButton } from './PillButton';

const ACCORDION_ITEMS = [
  {
    q: 'AWS Certified Cloud Practitioner (CLF-C02)',
    a: 'Issued by Amazon Web Services. Validates foundational cloud knowledge across IAM, VPC networking, EC2, S3, Lambda, security best practices, architecture, and pricing models.',
  },
  {
    q: 'What is your current education & CGPA?',
    a: 'B.Tech in Information Technology at CSPIT, Charotar University of Science and Technology (CHARUSAT), Gujarat (2023–2027). Current CGPA: 9.70 / 10 (up to 6th Semester).',
  },
  {
    q: 'Other verified certifications?',
    a: 'NPTEL Data Structures & Algorithms Using Java (78%, Silver Medal), NPTEL Programming in C, NPTEL DBMS (55%), DataCamp Intro & Intermediate Python, IBM/Coursera Machine Learning with Python v2, AWS Cloud Clubs Appreciation (July 2025), and LinkedIn Learning Project Management.',
  },
  {
    q: 'Hackathons & team achievements?',
    a: 'Top 50 out of 900+ participants at Odoo x MSU Hackathon for the Nutrition Planner Website (Nutrivista), plus participation in Flipkart GRID 6.0 alongside Shail Patel and Jaimin Raval.',
  },
  {
    q: 'What roles are you open to right now?',
    a: 'Cloud Engineer, AWS/DevOps Intern, and Software Development internships or entry-level opportunities where I can build resilient cloud infrastructure and scalable applications.',
  },
];

export const FaqCredentials: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const { profile } = PORTFOLIO;

  return (
    <section id="faq" className="bg-white px-4 pb-16 xs:px-5 sm:px-6 sm:pb-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Vibrant Electric Blue Mesh Promo Card */}
          <div className="lg:col-span-5">
            <div className="blue-mesh-card flex h-full min-w-0 flex-col justify-between rounded-[20px] p-5 text-white shadow-[0_24px_60px_-20px_rgba(0,122,255,0.45)] xs:rounded-[24px] xs:p-6 sm:rounded-[28px] sm:p-8">
              <div>
                <img
                  src={profile.avatar}
                  alt={profile.fullName}
                  className="h-16 w-16 rounded-full object-cover object-top ring-4 ring-white/25"
                />
                <h3 className="mt-6 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                  Have a role or project in mind?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  Always happy to connect about Cloud Engineering, AWS
                  architecture, internships, and software development.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <PillButton label="Send an Email" href={`mailto:${profile.email}`} variant="dark" />
                <div className="space-y-1.5 pt-2 text-xs text-white/85">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-2 break-all hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {profile.email}
                  </a>
                  <a
                    href={profile.phoneHref}
                    className="flex items-center gap-2 break-all hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {profile.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Hairline Accordion */}
          <div className="lg:col-span-7">
            <Eyebrow lead="Credentials &" bold="FAQ" />
            <h2 className="mb-6 text-[1.75rem] font-bold tracking-[-0.03em] text-[#0C0C0C] xs:text-3xl sm:mb-8 sm:text-4xl">
              Quick answers &amp; certs.
            </h2>

            <div className="divide-y divide-[#E5E5EB] border-y border-[#E5E5EB]">
              {ACCORDION_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[48px] w-full items-center justify-between gap-3 py-1 text-left"
                    >
                      <span className="text-[15px] font-semibold leading-snug text-[#1C1C1E] sm:text-base">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#636366] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#007AFF]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-sm leading-relaxed text-[#636366]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
