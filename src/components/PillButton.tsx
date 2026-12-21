import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface PillButtonProps {
  label: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: 'dark' | 'blue' | 'light';
  target?: string;
  download?: string;
  type?: 'button' | 'submit';
  className?: string;
}

export const PillButton: React.FC<PillButtonProps> = ({
  label,
  href,
  onClick,
  variant = 'dark',
  target,
  download,
  type = 'button',
  className = '',
}) => {
  const styles = {
    dark: {
      outer:
        'bg-[#090909] text-white ring-1 ring-black/15 hover:bg-[#1C1C1E]',
      circle: 'bg-white text-[#090909]',
    },
    blue: {
      outer:
        'bg-[#007AFF] text-white ring-1 ring-[#0069EB] hover:bg-[#006BE6]',
      circle: 'bg-white text-[#007AFF]',
    },
    light: {
      outer:
        'bg-white text-[#1C1C1E] ring-1 ring-[#E5E5EB] hover:bg-[#F2F2F7]',
      circle: 'bg-[#1C1C1E] text-white',
    },
  }[variant];

  const inner = (
    <>
      <span className="whitespace-nowrap pl-3.5 pr-2 text-sm font-medium tracking-tight">
        {label}
      </span>
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:rotate-12 ${styles.circle}`}
      >
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </>
  );

  const classes = `group inline-flex h-12 min-h-[48px] w-full max-w-full items-center justify-between gap-2 rounded-full p-1.5 transition-all duration-200 active:scale-[0.98] xs:w-auto ${styles.outer} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        download={download}
        onClick={onClick}
        whileHover={{ y: -1 }}
        className={classes}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -1 }}
      className={classes}
    >
      {inner}
    </motion.button>
  );
};
