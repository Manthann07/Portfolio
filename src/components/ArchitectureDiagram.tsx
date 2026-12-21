import React from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Brain,
  Cloud,
  Database,
  FileText,
  Globe,
  Layers,
  Lock,
  ScanLine,
  Scale,
  Search,
  Server,
  Shield,
  Users,
  Webhook,
  Workflow,
  Zap,
  Box,
} from 'lucide-react';
import { ArchitectureSpec, ArchNode } from '../data/portfolio';

interface ArchitectureDiagramProps {
  spec: ArchitectureSpec;
}

const ICONS = {
  activity: Activity,
  trail: FileText,
  event: Workflow,
  lambda: Zap,
  db: Database,
  alert: AlertTriangle,
  api: Webhook,
  globe: Globe,
  shield: Shield,
  server: Server,
  scale: Scale,
  file: FileText,
  scan: ScanLine,
  brain: Brain,
  search: Search,
  lock: Lock,
  users: Users,
  container: Box,
  layers: Layers,
};

const NodeBox: React.FC<{ node: ArchNode }> = ({ node }) => {
  const Icon = node.icon ? ICONS[node.icon] : Cloud;
  return (
    <div className="flex items-start gap-2.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 shadow-sm">
      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#EFF6FF] text-[#1E3A8A]">
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold leading-tight text-[#0F172A]">
          {node.label}
        </p>
        {node.sublabel && (
          <p className="mt-0.5 text-[11px] leading-snug text-[#64748B]">
            {node.sublabel}
          </p>
        )}
      </div>
    </div>
  );
};

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ spec }) => {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 xs:p-4 sm:p-5">
      <p className="mb-4 text-xs font-medium text-[#475569]">{spec.caption}</p>

      {/* Main horizontal pipeline */}
      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:overflow-x-auto lg:pb-2">
        {spec.columns.map((col, colIndex) => (
          <React.Fragment key={colIndex}>
            <div
              className={`flex min-w-[140px] flex-1 flex-col gap-2 ${
                col.groupLabel
                  ? 'rounded-lg border border-dashed border-[#94A3B8] bg-[#FFFFFF]/70 p-2.5'
                  : ''
              }`}
            >
              {col.groupLabel && (
                <p className="mb-1 text-center font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1E3A8A]">
                  {col.groupLabel}
                </p>
              )}
              {col.nodes.map((node) => (
                <NodeBox key={node.id} node={node} />
              ))}
            </div>

            {colIndex < spec.columns.length - 1 && (
              <div className="flex items-center justify-center py-0.5 text-[#94A3B8] lg:py-0">
                <ArrowRight className="h-4 w-4 rotate-90 lg:rotate-0" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Optional secondary flow */}
      {spec.secondaryFlow && (
        <div className="mt-4 border-t border-[#E2E8F0] pt-4">
          <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
            {spec.secondaryFlow.label}
          </p>
          <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center">
            {spec.secondaryFlow.nodes.map((node, i) => (
              <React.Fragment key={node.id}>
                <div className="flex-1">
                  <NodeBox node={node} />
                </div>
                {i < spec.secondaryFlow!.nodes.length - 1 && (
                  <div className="flex justify-center text-[#94A3B8]">
                    <ArrowRight className="h-4 w-4 rotate-90 sm:rotate-0" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      {spec.notes && spec.notes.length > 0 && (
        <ul className="mt-4 space-y-1 border-t border-[#E2E8F0] pt-3">
          {spec.notes.map((note, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-[#475569]">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E3A8A]" />
              {note}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
