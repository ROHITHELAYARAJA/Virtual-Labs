"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  Award,
  BrainCircuit,
  Check,
  Circle,
  FileText,
  RotateCcw,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { DSA_SECTIONS, TopicItem } from "@/data/dsa-sections";
import { CodingSheetsView } from "@/components/practice/coding-sheets-view";
import { QUIZZES_DATA, Quiz } from "@/data/quizzes";
import { QuizEngine } from "@/components/quiz/quiz-engine";

type AccentTone = "indigo" | "emerald" | "amber";

const PHASE_FILTERS = [
  { id: "all", label: "All", tone: "indigo" },
  { id: "phase-1", label: "Complexity", tone: "emerald" },
  { id: "phase-2", label: "Core DS", tone: "indigo" },
  { id: "phase-3-sorting", label: "Sorting", tone: "amber" },
  { id: "phase-3-patterns", label: "Patterns", tone: "indigo" },
  { id: "phase-3-recursion", label: "Recursion", tone: "amber" },
  { id: "phase-4", label: "Graphs", tone: "emerald" },
  { id: "phase-dp-greedy", label: "DP & Greedy", tone: "indigo" },
  { id: "phase-6", label: "Systems & LLD", tone: "amber" },
] as const;

const SECTION_TONE_CYCLE: AccentTone[] = ["emerald", "indigo", "amber"];

const SECTION_TONE_MAP: Record<string, AccentTone> = {
  "phase-1": "emerald",
  "phase-2": "indigo",
  "phase-3-sorting": "amber",
  "phase-3-patterns": "indigo",
  "phase-3-recursion": "amber",
  "phase-4": "emerald",
  "phase-dp-greedy": "indigo",
  "phase-6": "amber",
};

const TONE_CLASSES: Record<
  AccentTone,
  {
    bar: string;
    badge: string;
    iconBox: string;
    cardHover: string;
    titleHover: string;
    tabActive: string;
    dot: string;
  }
> = {
  indigo: {
    bar: "bg-[#4F46E5] dark:bg-indigo-400",
    badge:
      "bg-indigo-50 text-[#4F46E5] border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25",
    iconBox:
      "bg-indigo-50 text-[#4F46E5] border-indigo-200/70 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25",
    cardHover: "hover:border-[#4F46E5]/45 dark:hover:border-indigo-400/45",
    titleHover: "group-hover:text-[#4F46E5] dark:group-hover:text-indigo-300",
    tabActive:
      "border-[#4F46E5] text-[#4F46E5] dark:border-indigo-400 dark:text-indigo-300",
    dot: "bg-[#4F46E5] dark:bg-indigo-400",
  },
  emerald: {
    bar: "bg-[#059669] dark:bg-emerald-400",
    badge:
      "bg-emerald-50 text-[#047857] border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25",
    iconBox:
      "bg-emerald-50 text-[#059669] border-emerald-200/70 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25",
    cardHover: "hover:border-[#059669]/45 dark:hover:border-emerald-400/45",
    titleHover: "group-hover:text-[#047857] dark:group-hover:text-emerald-300",
    tabActive:
      "border-[#059669] text-[#047857] dark:border-emerald-400 dark:text-emerald-300",
    dot: "bg-[#059669] dark:bg-emerald-400",
  },
  amber: {
    bar: "bg-[#D97706] dark:bg-amber-400",
    badge:
      "bg-amber-50 text-[#B45309] border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25",
    iconBox:
      "bg-amber-50 text-[#D97706] border-amber-200/70 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25",
    cardHover: "hover:border-[#D97706]/45 dark:hover:border-amber-400/45",
    titleHover: "group-hover:text-[#B45309] dark:group-hover:text-amber-300",
    tabActive:
      "border-[#D97706] text-[#B45309] dark:border-amber-400 dark:text-amber-300",
    dot: "bg-[#D97706] dark:bg-amber-400",
  },
};

function getSectionTone(sectionId: string, index: number): AccentTone {
  return SECTION_TONE_MAP[sectionId] ?? SECTION_TONE_CYCLE[index % SECTION_TONE_CYCLE.length];
}

function TabQuerySync({
  onSync,
}: {
  onSync: (view: "visualizers" | "sheets") => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    onSync(searchParams.get("tab") === "sheets" ? "sheets" : "visualizers");
  }, [searchParams, onSync]);

  return null;
}

export default function DSAVisualizationPage() {
  const [activeView, setActiveView] = useState<"visualizers" | "sheets">("visualizers");
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPhase, setSelectedPhase] = useState<string>("all");
  const [filterState, setFilterState] = useState<"all" | "completed" | "pending">("all");
  const [activeQuizTopic, setActiveQuizTopic] = useState<TopicItem | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("dsa_master_completed_topics");
      if (saved) {
        setCompletedMap(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load progress from localStorage", e);
    }

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("tab") === "sheets") {
        setActiveView("sheets");
      }
    }
  }, []);

  useEffect(() => {
    if (!activeQuizTopic) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveQuizTopic(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeQuizTopic]);

  const handleTabSync = useCallback((view: "visualizers" | "sheets") => {
    setActiveView(view);
  }, []);

  const switchView = (view: "visualizers" | "sheets") => {
    setActiveView(view);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (view === "sheets") {
        url.searchParams.set("tab", "sheets");
      } else {
        url.searchParams.delete("tab");
      }
      window.history.replaceState(null, "", url.toString());
    }
  };

  const toggleComplete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setCompletedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem("dsa_master_completed_topics", JSON.stringify(next));
      } catch (err) {
        console.error("Failed to save progress", err);
      }
      return next;
    });
  };

  const resetAllProgress = () => {
    if (confirm("Are you sure you want to reset your DSA study checklist progress?")) {
      setCompletedMap({});
      try {
        localStorage.removeItem("dsa_master_completed_topics");
      } catch {}
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedPhase("all");
    setFilterState("all");
  };

  const allTopics = useMemo(() => {
    return DSA_SECTIONS.flatMap((sec) => sec.items);
  }, []);

  const totalCount = allTopics.length;
  const completedCount = useMemo(() => {
    return allTopics.filter((t) => completedMap[t.id]).length;
  }, [allTopics, completedMap]);

  const progressPercentage = Math.round((completedCount / (totalCount || 1)) * 100);

  const filteredSections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return DSA_SECTIONS.map((sec) => {
      if (selectedPhase !== "all" && sec.id !== selectedPhase) {
        return { ...sec, items: [] };
      }

      const matching = sec.items.filter((item) => {
        const matchesQuery =
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.tags.some((t) => t.toLowerCase().includes(query));

        const isDone = !!completedMap[item.id];
        const matchesStatus =
          filterState === "all" ||
          (filterState === "completed" && isDone) ||
          (filterState === "pending" && !isDone);

        return matchesQuery && matchesStatus;
      });

      return { ...sec, items: matching };
    }).filter((sec) => sec.items.length > 0);
  }, [searchQuery, selectedPhase, filterState, completedMap]);

  return (
    <div className="w-full max-w-[1600px] mx-auto py-6 sm:py-8 space-y-6 px-2 sm:px-4 min-w-0">
      <Suspense fallback={null}>
        <TabQuerySync onSync={handleTabSync} />
      </Suspense>

      {/* Compact Studio Header */}
      <header className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold">
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
            </span>
            <span>Interactive Lab</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight font-heading text-[#0F172A] dark:text-[#F8FAFC]">
            DSA Studio
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl">
            Step-by-step visualizers, 5-question quizzes, and interview sheets.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 shrink-0">
          {/* Progress Meter */}
          <div className="w-full sm:w-48 rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/80 px-3 py-2 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                <span className="font-bold text-[#059669] dark:text-emerald-400">
                  {completedCount}
                </span>
                /{totalCount} done
              </span>
              <span className="flex items-center gap-2">
                <span className="font-mono tabular-nums font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {progressPercentage}%
                </span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetAllProgress}
                    title="Reset completed topics"
                    aria-label="Reset completed topics"
                    className="inline-flex items-center text-slate-400 hover:text-destructive transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                )}
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                style={{ width: `${progressPercentage}%` }}
                className="h-full bg-[#059669] dark:bg-emerald-400 rounded-full transition-all duration-300 ease-out"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-9 px-3 text-xs font-semibold gap-1.5 rounded-md border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0F172A] dark:text-[#F8FAFC] hover:bg-indigo-50 hover:text-[#4F46E5] hover:border-indigo-200 dark:hover:bg-indigo-500/15 dark:hover:text-indigo-300 shrink-0"
            >
              <Link href="/visualizer/custom-recursion">
                <BrainCircuit className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400" />
                <span>Recursion</span>
              </Link>
            </Button>

            <Button
              asChild
              size="sm"
              className="h-9 px-3.5 text-xs font-semibold gap-1.5 rounded-md bg-[#0F172A] hover:bg-slate-800 text-[#F8FAFC] dark:bg-[#4F46E5] dark:hover:bg-indigo-500 dark:text-white shrink-0"
            >
              <Link href="/compiler">
                <Terminal className="h-3.5 w-3.5" />
                <span>Compiler</span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Mode Underline Tabs */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => switchView("visualizers")}
            className={`flex items-center gap-2 pb-3 pt-1 font-heading text-xs sm:text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === "visualizers"
                ? "border-[#4F46E5] text-[#4F46E5] dark:border-indigo-400 dark:text-indigo-300"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-[#F8FAFC]"
            }`}
          >
            <BrainCircuit className="h-4 w-4" />
            <span>Visualizers</span>
            <span className="font-mono text-[11px] tabular-nums px-1.5 py-0.5 rounded bg-indigo-50 text-[#4F46E5] dark:bg-indigo-500/15 dark:text-indigo-300">
              {totalCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => switchView("sheets")}
            className={`flex items-center gap-2 pb-3 pt-1 font-heading text-xs sm:text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === "sheets"
                ? "border-[#D97706] text-[#B45309] dark:border-amber-400 dark:text-amber-300"
                : "border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-[#F8FAFC]"
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Practice Sheets</span>
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-amber-50 text-[#B45309] dark:bg-amber-500/15 dark:text-amber-300">
              150 · 75
            </span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-3 pb-2.5 text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
            {DSA_SECTIONS.length} tracks
          </span>
        </div>
      </div>

      {/* VIEW 1: Practice Sheets */}
      {activeView === "sheets" ? (
        <div className="pt-1">
          <CodingSheetsView />
        </div>
      ) : (
        /* VIEW 2: Visualizers Studio */
        <div className="space-y-7">
          {/* Single-Row Filter Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 pb-2.5 border-b border-slate-200 dark:border-slate-800">
            <div className="relative w-full lg:w-64 xl:w-72 shrink-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <Input
                placeholder="Search topics or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 text-xs pl-9 rounded-md font-sans bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 focus-visible:ring-[#4F46E5]/30 focus-visible:border-[#4F46E5]"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter topics by phase"
              className="flex items-center gap-4 overflow-x-auto flex-1 min-w-0 lg:px-1"
            >
              {PHASE_FILTERS.map((phase) => {
                const isActive = selectedPhase === phase.id;
                const tone = TONE_CLASSES[phase.tone];
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedPhase(phase.id)}
                    className={`pb-2 pt-1.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? `${tone.tabActive} font-semibold`
                        : "border-transparent text-slate-500 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-[#F8FAFC]"
                    }`}
                  >
                    {phase.label}
                  </button>
                );
              })}
            </div>

            <select
              aria-label="Filter by completion status"
              value={filterState}
              onChange={(e) =>
                setFilterState(e.target.value as "all" | "completed" | "pending")
              }
              className="h-9 text-xs font-sans rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#4F46E5] shrink-0 cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          {/* Sections & Topic Cards Grid */}
          {filteredSections.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                No matching topics found.
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Adjust your search, phase tab, or status filter.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="h-8 px-3 text-xs rounded-md border-slate-200 dark:border-slate-700"
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="space-y-9">
              {filteredSections.map((section, sectionIndex) => {
                const sectionDoneCount = section.items.filter(
                  (i) => completedMap[i.id]
                ).length;
                const sectionAllDone =
                  section.items.length > 0 &&
                  sectionDoneCount === section.items.length;
                const tone = TONE_CLASSES[getSectionTone(section.id, sectionIndex)];

                return (
                  <section key={section.id} className="space-y-3.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200/90 dark:border-slate-800">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`mt-1 h-5 w-1 rounded-full shrink-0 ${tone.bar}`}
                        />
                        <div className="space-y-0.5 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] font-heading">
                              {section.title}
                            </h2>
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${tone.badge}`}
                            >
                              {section.badge}
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 line-clamp-1">
                            {section.description}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-mono tabular-nums shrink-0 ${
                          sectionAllDone
                            ? "bg-emerald-50 text-[#047857] border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25"
                            : "bg-white text-slate-600 border-slate-200/80 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800"
                        }`}
                      >
                        <span className="font-bold text-current">
                          {sectionDoneCount}
                        </span>
                        <span>/ {section.items.length}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
                      {section.items.map((item) => {
                        const Icon = item.icon;
                        const isDone = !!completedMap[item.id];

                        return (
                          <article
                            key={item.id}
                            className={`group rounded-lg border bg-white dark:bg-slate-900/90 transition-all p-4 flex flex-col justify-between gap-3 shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${
                              isDone
                                ? "border-emerald-200/90 dark:border-emerald-500/35"
                                : `border-slate-200/90 dark:border-slate-800 ${tone.cardHover}`
                            }`}
                          >
                            <div className="space-y-2.5">
                              {/* Card Top Row */}
                              <div className="flex items-start justify-between gap-2.5">
                                <Link
                                  href={item.href}
                                  className="flex items-center gap-2.5 min-w-0 flex-1"
                                  title={`Open ${item.name}`}
                                >
                                  <div
                                    className={`p-2 rounded-md border shrink-0 ${tone.iconBox}`}
                                  >
                                    <Icon className="h-4 w-4" />
                                  </div>
                                  <h3
                                    className={`text-[15px] font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] transition-colors line-clamp-1 font-heading ${tone.titleHover}`}
                                  >
                                    {item.name}
                                  </h3>
                                </Link>

                                <button
                                  type="button"
                                  onClick={(e) => toggleComplete(item.id, e)}
                                  aria-label={
                                    isDone
                                      ? `Mark ${item.name} as pending`
                                      : `Mark ${item.name} as completed`
                                  }
                                  title={
                                    isDone
                                      ? "Completed (click to mark pending)"
                                      : "Mark as completed"
                                  }
                                  className={`p-1.5 rounded-md border transition-colors shrink-0 cursor-pointer ${
                                    isDone
                                      ? "bg-[#059669] text-white border-[#059669] hover:bg-emerald-700"
                                      : "border-slate-200 dark:border-slate-700 text-slate-400 hover:border-[#059669]/50 hover:text-[#059669]"
                                  }`}
                                >
                                  {isDone ? (
                                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                                  ) : (
                                    <Circle className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              </div>

                              {/* Tight Card Description */}
                              <Link
                                href={item.href}
                                className="block"
                                title={`Open ${item.name}`}
                              >
                                <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-snug line-clamp-2">
                                  {item.description}
                                </p>
                              </Link>

                              {/* Scannable Complexity Pills */}
                              <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70">
                                  T: {item.timeComplexity}
                                </span>
                                <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-600 dark:text-slate-400 border border-slate-200/70 dark:border-slate-700/70">
                                  S: {item.spaceComplexity}
                                </span>
                              </div>
                            </div>

                            {/* Card Bottom Actions */}
                            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => setActiveQuizTopic(item)}
                                className="h-8 px-2.5 text-xs font-medium gap-1.5 rounded-md border-amber-200/80 dark:border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/10 text-[#B45309] dark:text-amber-300 hover:bg-amber-100/80 dark:hover:bg-amber-500/20 transition-colors cursor-pointer"
                                title={`Take 5-question assessment on ${item.name}`}
                              >
                                <Award className="h-3.5 w-3.5 text-[#D97706] dark:text-amber-400" />
                                <span>Quiz</span>
                              </Button>

                              <Button
                                asChild
                                size="sm"
                                className="h-8 px-3 text-xs font-semibold gap-1.5 rounded-md bg-[#4F46E5] hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white transition-colors group/btn cursor-pointer"
                              >
                                <Link
                                  href={item.href}
                                  title={`Open ${item.name} visualizer`}
                                >
                                  <span>Visualize</span>
                                  <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                                </Link>
                              </Button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Interactive 5-Question DSA Assessment Modal */}
      {activeQuizTopic && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveQuizTopic(null)}
        >
          <div
            className="w-full max-w-4xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900/90 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 flex-wrap min-w-0">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-50 text-[#B45309] border border-amber-200/90 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30 text-xs font-mono font-semibold">
                  <Award className="h-3.5 w-3.5 text-[#D97706] dark:text-amber-400" />
                  5-Q Quiz
                </span>
                <span className="font-bold text-sm text-[#0F172A] dark:text-[#F8FAFC] font-heading truncate">
                  {activeQuizTopic.name}
                </span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setActiveQuizTopic(null)}
                aria-label="Close assessment modal"
                className="h-8 w-8 p-0 rounded-md text-slate-500 hover:text-[#0F172A] dark:hover:text-[#F8FAFC] shrink-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="p-6 max-h-[80vh] overflow-y-auto">
              {(() => {
                const topicId = activeQuizTopic.id;
                const directQuiz =
                  QUIZZES_DATA[`${topicId}-quiz`] ||
                  QUIZZES_DATA[`dsa-${topicId}-quiz`] ||
                  QUIZZES_DATA[topicId];

                const activeQuiz: Quiz = directQuiz || {
                  id: `dsa-${topicId}-quiz`,
                  experimentId: topicId,
                  title: `${activeQuizTopic.name} Assessment`,
                  description: `Evaluate your core comprehension of ${activeQuizTopic.name} mechanics, edge conditions, and complexity bounds.`,
                  passingScore: 4,
                  timeLimitMinutes: 5,
                  questions: [
                    {
                      id: `${topicId}-q1`,
                      question: `What is the primary worst-case time complexity associated with ${activeQuizTopic.name}?`,
                      options: [
                        activeQuizTopic.timeComplexity || "O(n log n)",
                        "O(n!)",
                        "O(2^n)",
                        "O(1)",
                      ],
                      correctIndex: 0,
                      explanation: `As specified in standard algorithmic complexity tables, ${activeQuizTopic.name} operates with a runtime profile of ${activeQuizTopic.timeComplexity}.`,
                    },
                    {
                      id: `${topicId}-q2`,
                      question: `What is the auxiliary space complexity required by ${activeQuizTopic.name}?`,
                      options: [
                        activeQuizTopic.spaceComplexity || "O(1)",
                        "O(n^2)",
                        "O(n!)",
                        "O(2^n)",
                      ],
                      correctIndex: 0,
                      explanation: `The algorithm utilizes ${activeQuizTopic.spaceComplexity} auxiliary memory space.`,
                    },
                    {
                      id: `${topicId}-q3`,
                      question: `Which fundamental principle is demonstrated by the ${activeQuizTopic.name} visualizer?`,
                      options: [
                        activeQuizTopic.description.slice(0, 80) + "...",
                        "Randomized memory partitioning without pointers",
                        "Continuous heap fragmentation",
                        "Non-deterministic polynomial time bounds",
                      ],
                      correctIndex: 0,
                      explanation: `The core mechanism focuses on: ${activeQuizTopic.description}`,
                    },
                    {
                      id: `${topicId}-q4`,
                      question: `What condition triggers boundary or termination handling in ${activeQuizTopic.name}?`,
                      options: [
                        "Empty input sequence or pointer index crossing boundary",
                        "CPU cache warm-up complete",
                        "Network socket timeout",
                        "Database transaction commit",
                      ],
                      correctIndex: 0,
                      explanation:
                        "Boundary conditions occur when index pointers cross or when remaining elements in the search space reach zero.",
                    },
                    {
                      id: `${topicId}-q5`,
                      question: `In production software engineering, where is ${activeQuizTopic.name} most frequently applied?`,
                      options: [
                        "High-throughput data indexing, query optimization, and memory management",
                        "Analog audio synthesis",
                        "Hardware resistor calculation",
                        "Printer toner estimation",
                      ],
                      correctIndex: 0,
                      explanation: `Data structures and algorithms like ${activeQuizTopic.name} form the foundation of operating system kernels, databases, and high-performance backend pipelines.`,
                    },
                  ],
                };

                return (
                  <QuizEngine
                    quiz={activeQuiz}
                    onCompleted={(score) => {
                      if (score >= activeQuiz.passingScore) {
                        setCompletedMap((prev) => {
                          const next = { ...prev, [topicId]: true };
                          try {
                            localStorage.setItem(
                              "dsa_master_completed_topics",
                              JSON.stringify(next)
                            );
                          } catch {}
                          return next;
                        });
                      }
                    }}
                  />
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
