"use client";

import React, { useMemo } from "react";
import { cn } from "@/lib/utils";
import { useStudentProgress } from "@/hooks/use-student-progress";
import { EXPERIMENTS_DATA } from "@/data/experiments";
import { LAB_MANUALS_DATA } from "@/data/lab-manuals-data";
import {
  BookOpen,
  Target,
  ListTree,
  GraduationCap,
  MessageSquareHeart,
  FileQuestion,
  Layers,
  ExternalLink,
  Video,
  Users,
  ArrowUp,
  ClipboardCheck,
  Calendar,
} from "lucide-react";

export type LabTab =
  | "introduction"
  | "objective"
  | "experiments"
  | "target-audience"
  | "course-alignment"
  | "video-tutorials"
  | "dsa-roadmap"
  | "quizzes"
  | "resources"
  | "feedback"
  | "manual-specs"
  | "case-study"
  | "c-study-plan"
  | "mini-projects";

interface LabSidebarProps {
  activeTab: LabTab;
  onTabChange: (tab: LabTab) => void;
  experimentsCount?: number;
  resourcesCount?: number;
  progressPercent?: number;
  labId?: string;
  className?: string;
}

const DEFAULT_TABS: { id: LabTab; label: string; icon: React.ElementType }[] = [
  { id: "introduction", label: "Introduction", icon: BookOpen },
  { id: "objective", label: "Objective", icon: Target },
  { id: "experiments", label: "List of Experiments", icon: ListTree },
  { id: "target-audience", label: "Target Audience", icon: Users },
  { id: "course-alignment", label: "Course Alignment", icon: GraduationCap },
  { id: "video-tutorials", label: "Video Tutorials", icon: Video },
  { id: "dsa-roadmap", label: "Topic Roadmap", icon: Layers },
  { id: "quizzes", label: "Self-Assessment Quiz", icon: FileQuestion },
  { id: "resources", label: "Resources & Tutorials", icon: ExternalLink },
  { id: "feedback", label: "Feedback", icon: MessageSquareHeart },
];

const AI_LAB_TABS: { id: LabTab; label: string; icon: React.ElementType }[] = [
  { id: "introduction", label: "Introduction", icon: BookOpen },
  { id: "objective", label: "Objective", icon: Target },
  { id: "experiments", label: "List of Experiments", icon: ListTree },
  { id: "target-audience", label: "Target Audience", icon: Users },
  { id: "course-alignment", label: "Course Alignment", icon: GraduationCap },
  { id: "video-tutorials", label: "Video Tutorials", icon: Video },
  { id: "quizzes", label: "Self-Assessment Quiz", icon: FileQuestion },
  { id: "resources", label: "Resources & Tutorials", icon: ExternalLink },
  { id: "feedback", label: "Feedback", icon: MessageSquareHeart },
];

export function LabSidebar({
  activeTab,
  onTabChange,
  experimentsCount = 8,
  progressPercent,
  labId,
  className,
}: LabSidebarProps) {
  const { progress } = useStudentProgress();

  const computedProgress = useMemo(() => {
    if (progressPercent !== undefined) return progressPercent;
    if (!labId) return 0;
    const labExperiments = EXPERIMENTS_DATA.filter((e) => e.labId === labId);
    const total = labExperiments.length;
    if (total === 0) return 0;
    const done = labExperiments.filter((e) =>
      progress.completedExperiments.includes(e.id)
    ).length;
    return Math.round((done / total) * 100);
  }, [progressPercent, labId, progress.completedExperiments]);

  const hasManual = Boolean(labId && LAB_MANUALS_DATA[labId]);

  const tabs = useMemo(() => {
    const base = labId === "artificial-intelligence" ? [...AI_LAB_TABS] : [...DEFAULT_TABS];
    const extras: { id: LabTab; label: string; icon: React.ElementType }[] = [];

    if (labId === "c-programming") {
      extras.push({ id: "c-study-plan", label: "8-Week Study Plan", icon: Calendar });
    }
    if (hasManual) {
      extras.push({ id: "manual-specs", label: "Manual & Rubric", icon: ClipboardCheck });
    }

    if (extras.length === 0) return base;

    const feedbackIdx = base.findIndex((t) => t.id === "feedback");
    if (feedbackIdx >= 0) {
      return [...base.slice(0, feedbackIdx), ...extras, ...base.slice(feedbackIdx)];
    }
    return [...base, ...extras];
  }, [labId, hasManual]);

  const displayPercent = Math.min(100, Math.max(0, computedProgress));

  return (
    <aside className={cn("w-full lg:w-56 shrink-0", className)}>
      {/* Mobile & Tablet Horizontal Underline Tab Strip */}
      <div className="lg:hidden space-y-2">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-mono uppercase tracking-wider text-[11px] text-primary">Sections</span>
          <span className="font-mono text-primary font-semibold">{displayPercent}% complete</span>
        </div>

        <div
          role="tablist"
          aria-label="Laboratory sections"
          className="flex items-center gap-4 overflow-x-auto border-b border-border scrollbar-thin"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 pb-2.5 text-xs whitespace-nowrap shrink-0 border-b-2 -mb-px transition-colors cursor-pointer",
                  isActive
                    ? "border-primary text-primary font-medium"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{tab.label}</span>
                {tab.id === "experiments" && (
                  <span className={cn("text-[11px] font-mono", isActive ? "text-primary/80" : "text-muted-foreground")}>
                    ({experimentsCount})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Quiet Notion / MIT OCW Text Sidebar */}
      <div className="hidden lg:flex sticky top-20 flex-col gap-5">
        <nav aria-label="Laboratory navigation" className="space-y-0.5">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "w-full text-left text-sm py-1.5 px-2.5 rounded-md transition-colors flex items-center justify-between gap-2 cursor-pointer",
                  isActive
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                )}
              >
                <span className="flex items-center gap-2 truncate">
                  <Icon
                    className={cn(
                      "h-3.5 w-3.5 shrink-0",
                      isActive ? "text-primary" : "text-muted-foreground/70"
                    )}
                  />
                  <span className="truncate">{tab.label}</span>
                </span>

                {tab.id === "experiments" && (
                  <span
                    className={cn(
                      "text-xs font-mono shrink-0",
                      isActive ? "text-accent-foreground" : "text-muted-foreground"
                    )}
                  >
                    {experimentsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quiet Progress & Back to Top */}
        <div className="pt-4 border-t border-border space-y-3 px-2.5">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span className="font-mono text-primary font-semibold">{displayPercent}%</span>
            </div>
            <div className="w-full bg-muted h-1.5 rounded-sm overflow-hidden">
              <div
                className="bg-primary h-full transition-all duration-300"
                style={{ width: `${displayPercent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
