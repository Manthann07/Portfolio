import React from 'react';
import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from './SpotlightCard';

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className={
        align === 'center'
          ? 'mx-auto mb-12 max-w-2xl text-center'
          : 'mb-10 max-w-2xl'
      }
    >
      <div
        className={`mb-2.5 flex items-center gap-2.5 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        {index && (
          <span className="font-mono text-xs font-medium text-[#1D4ED8]">
            {index}
          </span>
        )}
        <span className="h-[1px] w-6 bg-[#D6D3D1]" />
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B]">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#18181B] sm:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3.5 text-base leading-relaxed text-[#52525B]">
          {description}
        </p>
      )}
    </motion.div>
  );
};
