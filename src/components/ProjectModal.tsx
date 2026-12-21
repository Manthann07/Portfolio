import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { EDITORIAL_EASE } from './SpotlightCard';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#1C1C1E]/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="relative max-h-[min(92dvh,100%)] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-[28px] border border-[#E5E5EB] bg-white pb-[env(safe-area-inset-bottom,0px)] shadow-2xl sm:max-h-[90dvh] sm:rounded-[28px] sm:pb-0 [-webkit-overflow-scrolling:touch]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-[#E5E5EB] bg-white/95 px-4 py-4 backdrop-blur-md xs:px-5 sm:px-6 sm:py-5">
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#007AFF]/10 px-3 py-0.5 text-[11px] font-semibold text-[#007AFF]">
                    {project.category}
                  </span>
                  {project.highlight && (
                    <span className="rounded-full bg-[#F2F2F7] px-3 py-0.5 text-[11px] font-medium text-[#3A3A3C]">
                      {project.highlight}
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl font-bold leading-snug tracking-tight text-[#1C1C1E] sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2F2F7] text-[#1C1C1E] transition-colors hover:bg-[#E5E5EB] sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 p-4 xs:p-5 sm:space-y-7 sm:p-7">
              {project.disclaimer && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <p>{project.disclaimer}</p>
                </div>
              )}

              <div>
                <h4 className="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[#71717A]">
                  Project Overview
                </h4>
                <p className="text-sm leading-relaxed text-[#3F3F46]">
                  {project.overview}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E7E5E4] bg-[#F9F8F6] p-4">
                  <h4 className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#71717A]">
                    Problem Statement
                  </h4>
                  <p className="text-sm leading-relaxed text-[#3F3F46]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E7E5E4] bg-[#F9F8F6] p-4">
                  <h4 className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#1D4ED8]">
                    Solution &amp; Approach
                  </h4>
                  <p className="text-sm leading-relaxed text-[#3F3F46]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-[#71717A]">
                  Architecture &amp; Flow
                </h4>
                <ArchitectureDiagram spec={project.architecture} />
              </div>

              <div>
                <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-wider text-[#71717A]">
                  Key Features
                </h4>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-[#3F3F46]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#71717A]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E7E5E4] bg-[#F9F8F6] px-3 py-1 font-mono text-xs text-[#27272A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#E7E5E4] pt-5 xs:flex-row xs:flex-wrap xs:items-center">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#18181B] px-5 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
                  >
                    <Github className="h-4 w-4" />
                    Source Code
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#E7E5E4] bg-[#F9F8F6] px-4 py-2 text-xs font-medium text-[#71717A]">
                    <Github className="h-4 w-4" />
                    Repository link coming soon
                  </span>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#1D4ED8] bg-white px-5 py-2 text-sm font-medium text-[#1D4ED8] hover:bg-[#EFF6FF]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] rounded-full border border-[#D6D3D1] px-4 py-2 text-sm font-medium text-[#3F3F46] hover:bg-[#F2F0EC] xs:ml-auto"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
