import React from 'react';

interface EyebrowProps {
  lead: string;
  bold: string;
  dark?: boolean;
}

export const Eyebrow: React.FC<EyebrowProps> = ({ lead, bold, dark = false }) => {
  return (
    <div className="mb-3 inline-flex items-center gap-2.5 text-[13px] tracking-tight">
      <span className="h-3 w-3 rounded-[4px] bg-[#007AFF] shadow-[0_0_0_2px_rgba(0,122,255,0.16)]" />
      <span className={dark ? 'text-white/65' : 'text-[#636366]'}>
        {lead}{' '}
        <strong className={dark ? 'font-semibold text-white' : 'font-semibold text-[#1C1C1E]'}>
          {bold}
        </strong>
      </span>
    </div>
  );
};
