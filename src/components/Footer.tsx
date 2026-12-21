import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

interface FooterProps {
  onOpenResumeInfo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResumeInfo }) => {
  const { profile } = PORTFOLIO;

  const handleResume = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!profile.resumeAvailable) {
      e.preventDefault();
      onOpenResumeInfo();
    }
  };

  return (
    <footer className="bg-white px-4 py-10 xs:px-5 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-12">
        {/* Left Electric Blue Highlight Card */}
        <div className="flex flex-col justify-between rounded-[24px] bg-[#007AFF] p-6 text-white sm:rounded-[28px] sm:p-7 lg:col-span-4">
          <div>
            <div className="inline-flex h-8 w-14 items-center rounded-full bg-white/20 p-1">
              <div className="ml-auto h-6 w-6 rounded-full bg-white" />
            </div>
            <h3 className="mt-5 text-xl font-bold leading-snug">
              AWS Certified Cloud Practitioner · Cloud &amp; DevOps
            </h3>
            <p className="mt-2 text-xs text-white/85">
              B.Tech Information Technology, CHARUSAT University (2023–2027)
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            <a
              href={profile.resumePath}
              download={profile.resumeAvailable ? 'Manthan_Bhadaliya_Resume.pdf' : undefined}
              onClick={handleResume}
              className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#007AFF] hover:bg-white/90"
            >
              Download Resume
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
            >
              GitHub Profile
            </a>
            <a
              href={profile.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
            >
              LeetCode
            </a>
            <a
              href={profile.codolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
            >
              Codolio
            </a>
          </div>
        </div>

        {/* Right Cool Gray Summary + Handwritten Accent Card */}
        <div className="flex min-w-0 flex-col justify-between rounded-[24px] bg-[#F2F2F7] p-6 sm:rounded-[28px] sm:p-7 lg:col-span-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-md">
              <h3 className="text-xl font-bold text-[#1C1C1E]">
                {profile.fullName}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#636366]">
                Building reliable AWS architectures, DevOps automation, full-stack
                web applications, and applied AI/ML projects. Based in Gujarat,
                India — open to remote and on-site opportunities.
              </p>
            </div>

            <p className="font-script text-3xl font-semibold text-[#1C1C1E] sm:text-4xl">
              Stay in touch!
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5EB] pt-5">
            <p className="text-xs text-[#636366]">
              © {new Date().getFullYear()} {profile.fullName}.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C1C1E] text-white transition-transform hover:-translate-y-0.5 hover:bg-[#007AFF]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={profile.phoneHref}
                aria-label="Phone"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C1C1E] text-white transition-transform hover:-translate-y-0.5 hover:bg-[#007AFF]"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C1C1E] text-white transition-transform hover:-translate-y-0.5 hover:bg-[#007AFF]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C1C1E] text-white transition-transform hover:-translate-y-0.5 hover:bg-[#007AFF]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#home"
                aria-label="Back to top"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1C1C1E] shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <ArrowUp className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
