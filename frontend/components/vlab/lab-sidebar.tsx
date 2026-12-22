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
    <aside className={cn("w-full lg:w-64 shrink-0", className)}>
      {/* Mobile & Tablet Horizontal Scrollable Tab Strip */}
      <div className="lg:hidden space-y-2.5 pb-2 border-b border-border/60">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-semibold">Lab Sections</span>
          <span className="font-mono font-bold text-primary">{displayPercent}% Complete</span>
        </div>

        <div
          role="tablist"
          aria-label="Laboratory sections"
          className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 rounded-lg border transition-colors cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{tab.label}</span>
                {tab.id === "experiments" && (
                  <span
                    className={cn(
                      "px-1.5 py-0.5 rounded-full text-[10px] font-mono",
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {experimentsCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Sticky Vertical Sidebar */}
      <div className="hidden lg:flex sticky top-24 pr-4 border-r border-border/60 min-h-[460px] flex-col justify-between">
        <div className="space-y-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "w-full text-left py-2 px-3 text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer rounded-lg",
                  isActive
                    ? "bg-accent text-accent-foreground font-bold border border-primary/25"
                    : "text-foreground/80 font-medium hover:text-primary hover:bg-accent/50 border border-transparent"
                )}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      isActive ? "text-primary" : "text-muted-foreground"
                    )}
                  />
                  <span className="truncate">{tab.label}</span>
                </div>

                {tab.id === "experiments" && (
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-[11px] font-mono shrink-0",
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {experimentsCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Progress Indicator & Back to Top */}
        <div className="pt-4 mt-6 border-t border-border/60 space-y-3">
          <div className="bg-muted/30 p-3 rounded-lg border border-border/60 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
              <span>Progress</span>
              <span className="font-mono text-primary font-bold">{displayPercent}%</span>
            </div>
            <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-primary h-full transition-all duration-300 rounded-full"
                style={{ width: `${displayPercent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-2.5 text-xs font-medium text-muted-foreground hover:text-primary hover:bg-accent/50 border border-border transition-colors cursor-pointer rounded-lg"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
