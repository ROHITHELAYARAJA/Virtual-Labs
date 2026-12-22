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
    <aside className={cn("w-full lg:w-56 shrink-0", className)}>
      <div className="sticky top-24 space-y-2 pr-4 border-r border-border/60 min-h-[460px]">
        {EXPERIMENT_TABS.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "w-full text-left py-2 px-3 text-base rounded-lg transition-colors flex items-center justify-between cursor-pointer",
                isActive
                  ? "text-primary bg-primary/10 font-bold"
                  : "text-muted-foreground font-normal hover:text-primary hover:bg-accent"
              )}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
