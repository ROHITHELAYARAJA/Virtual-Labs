"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type ExperimentTab =
  | "aim"
  | "theory"
  | "pretest"
  | "procedure"
  | "simulation"
  | "posttest"
  | "references"
  | "contributors"
  | "feedback";

interface ExperimentNavigationSidebarProps {
  activeTab: ExperimentTab;
  onTabChange: (tab: ExperimentTab) => void;
  className?: string;
}

export const EXPERIMENT_TABS: { id: ExperimentTab; label: string }[] = [
  { id: "aim", label: "Aim" },
  { id: "theory", label: "Theory" },
  { id: "pretest", label: "Pretest" },
  { id: "procedure", label: "Procedure" },
  { id: "simulation", label: "Simulation" },
  { id: "posttest", label: "Posttest" },
  { id: "references", label: "References" },
  { id: "contributors", label: "Contributors" },
  { id: "feedback", label: "Feedback" },
];

export function ExperimentNavigationSidebar({
  activeTab,
  onTabChange,
  className,
}: ExperimentNavigationSidebarProps) {
  return (
    <aside className={cn("w-full lg:w-60 shrink-0", className)} aria-label="Experiment sections">
      <div className="sticky top-20 rounded-2xl bg-card border border-border/80 surface-elevated p-3 space-y-1">
        <div className="px-3 pt-1 pb-2 mb-1 border-b border-border/60">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
            Lab Procedure
          </p>
        </div>
        {EXPERIMENT_TABS.map((tab, idx) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "w-full text-left py-2.5 px-3 text-sm rounded-xl transition-colors flex items-center justify-between gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "bg-accent text-accent-foreground font-semibold border border-primary/20 shadow-2xs"
                  : "text-muted-foreground font-medium hover:text-foreground hover:bg-muted/60 border border-transparent"
              )}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span
                  className={cn(
                    "text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-full tabular-nums shrink-0",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="truncate">{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
