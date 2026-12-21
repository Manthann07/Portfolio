import React from 'react';

const STACK_ITEMS = [
  'AWS EC2',
  'Amazon S3',
  'AWS Lambda',
  'Amazon VPC',
  'CloudTrail',
  'EventBridge',
  'DynamoDB',
  'Amazon Athena',
  'CloudFormation',
  'Docker',
  'Linux',
  'CI/CD',
  'React.js',
  'Node.js',
  'Python',
  'FastAPI',
  'MongoDB',
  'TensorFlow',
  'IndicBERT',
];

export const TechMarquee: React.FC = () => {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div
      className="marquee-wrapper relative overflow-hidden border-y border-[#E7E5E4] bg-white py-4"
      aria-label="Core technical stack"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />

      <div className="animate-marquee items-center gap-8 pr-8">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-8">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#52525B] transition-colors hover:text-[#1D4ED8]">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-[#D6D3D1]" />
          </div>
        ))}
      </div>
    </div>
  );
};
