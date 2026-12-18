import React from "react";

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="glass-card rounded-2xl border-dashed border-[#8ED4F7]/20 p-8 text-center">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#8ED4F7]/25 bg-[#58B0E6]/15">
        <span className="h-2 w-2 rounded-full bg-[#8ED4F7] shadow-[0_0_10px_rgba(142,212,247,0.9)]" />
      </div>
      <h3 className="text-base font-semibold text-[#D4F0FF]">{title}</h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-300/80">
        {description}
      </p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
