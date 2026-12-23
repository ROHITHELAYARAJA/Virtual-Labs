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

const PHASE_FILTERS = [
  { id: "all", label: "All" },
  { id: "phase-1", label: "Complexity" },
  { id: "phase-2", label: "Core DS" },
  { id: "phase-3-sorting", label: "Sorting" },
  { id: "phase-3-patterns", label: "Patterns" },
  { id: "phase-3-recursion", label: "Recursion" },
  { id: "phase-4", label: "Graphs" },
  { id: "phase-dp-greedy", label: "DP & Greedy" },
  { id: "phase-6", label: "Systems & LLD" },
] as const;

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

      {/* Clean Studio Header */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-border">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
            Virtual Labs • Interactive Studio
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight font-heading text-foreground">
            Data Structures &amp; Algorithms Studio
          </h1>
          <p className="text-sm sm:text-[15px] text-muted-foreground max-w-2xl leading-relaxed">
            Interactive algorithm visualizers, recursion call-stack traces, and structured interview practice sheets.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 shrink-0">
          <div className="w-full sm:w-52 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-mono tabular-nums text-muted-foreground">
                <span className="font-semibold text-foreground">{completedCount}</span> / {totalCount} completed
              </span>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={resetAllProgress}
                  title="Reset completed topics"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
              <div
                style={{ width: `${progressPercentage}%` }}
                className="h-full bg-primary rounded-full transition-all duration-300 ease-out"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-9 px-3.5 text-xs font-medium gap-1.5 rounded-md border-border text-foreground hover:bg-accent hover:text-primary hover:border-primary/40 shrink-0"
            >
              <Link href="/visualizer/custom-recursion">
                <BrainCircuit className="h-3.5 w-3.5 text-primary" />
                <span>Custom Recursion Studio</span>
              </Link>
            </Button>

            <Button
              asChild
              size="sm"
              className="h-9 px-3.5 text-xs font-medium gap-1.5 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground shrink-0"
            >
              <Link href="/compiler">
                <Terminal className="h-3.5 w-3.5" />
                <span>Online Compiler</span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Mode Underline Tabs */}
      <div className="flex items-center gap-6 border-b border-border overflow-x-auto">
        <button
          type="button"
          onClick={() => switchView("visualizers")}
          className={`flex items-center gap-2 pb-3 pt-1 font-heading text-xs sm:text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeView === "visualizers"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <BrainCircuit className="h-4 w-4" />
          <span>Visualizers (57)</span>
        </button>
        <button
          type="button"
          onClick={() => switchView("sheets")}
          className={`flex items-center gap-2 pb-3 pt-1 font-heading text-xs sm:text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeView === "sheets"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>Practice Sheets (Top 150 &amp; 75)</span>
        </button>
      </div>

      {/* VIEW 1: Practice Sheets */}
      {activeView === "sheets" ? (
        <div className="pt-1">
          <CodingSheetsView />
        </div>
      ) : (
        /* VIEW 2: Visualizers Studio */
        <div className="space-y-8">
          {/* Single-Row Filter Toolbar */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 pb-2 border-b border-border">
            <div className="relative w-full lg:w-64 xl:w-72 shrink-0">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder="Search algorithms or data structures..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 text-xs pl-9 rounded-md font-sans bg-background border-border"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter topics by phase"
              className="flex items-center gap-4 overflow-x-auto flex-1 min-w-0 lg:px-1"
            >
              {PHASE_FILTERS.map((phase) => {
                const isActive = selectedPhase === phase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedPhase(phase.id)}
                    className={`pb-2 pt-1.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "border-primary text-primary font-semibold"
                        : "border-transparent text-muted-foreground hover:text-foreground"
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
              className="h-9 text-xs font-sans rounded-md border border-border bg-background px-3 text-foreground focus:outline-none focus:border-primary shrink-0 cursor-pointer"
            >
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          {/* Sections & Topic Cards Grid */}
          {filteredSections.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-10 text-center space-y-3">
              <p className="text-sm font-medium text-foreground">
                No matching topics found.
              </p>
              <p className="text-xs text-muted-foreground">
                Try adjusting your search terms, phase filter, or completion status.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="h-8 px-3 text-xs rounded-md"
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="space-y-10">
              {filteredSections.map((section) => {
                const sectionDoneCount = section.items.filter(
                  (i) => completedMap[i.id]
                ).length;

                return (
                  <section key={section.id} className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2.5 border-b border-border">
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground font-heading">
                            {section.title}
                          </h2>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono bg-accent text-primary border border-primary/15">
                            {section.badge}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {section.description}
                        </p>
                      </div>

                      <div className="text-xs font-mono tabular-nums text-muted-foreground shrink-0">
                        <span className="font-semibold text-foreground">
                          {sectionDoneCount}
                        </span>{" "}
                        / {section.items.length} completed
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                      {section.items.map((item) => {
                        const Icon = item.icon;
                        const isDone = !!completedMap[item.id];

                        return (
                          <article
                            key={item.id}
                            className="group rounded-lg border border-border bg-card hover:border-primary/40 transition-colors p-5 flex flex-col justify-between gap-4"
                          >
                            <div className="space-y-3">
                              {/* Card Top Row */}
                              <div className="flex items-start justify-between gap-3">
                                <Link
                                  href={item.href}
                                  className="flex items-center gap-3 min-w-0 flex-1"
                                  title={`Open ${item.name}`}
                                >
                                  <div className="p-2 rounded-md bg-accent text-primary border border-primary/15 shrink-0">
                                    <Icon className="h-4 w-4" />
                                  </div>
                                  <h3 className="text-base font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors line-clamp-1 font-heading">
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
                                      ? "bg-primary text-primary-foreground border-primary"
                                      : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary"
                                  }`}
                                >
                                  {isDone ? (
                                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                                  ) : (
                                    <Circle className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              </div>

                              {/* Card Description */}
                              <Link
                                href={item.href}
                                className="block"
                                title={`Open ${item.name}`}
                              >
                                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed line-clamp-2">
                                  {item.description}
                                </p>
                              </Link>
                            </div>

                            {/* Card Bottom Actions */}
                            <div className="pt-3.5 border-t border-border flex items-center justify-between gap-2">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => setActiveQuizTopic(item)}
                                className="h-8 px-3 text-xs font-medium gap-1.5 rounded-md border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                                title={`Take 5-question assessment on ${item.name}`}
                              >
                                <Award className="h-3.5 w-3.5 text-primary" />
                                <span>5-Q Quiz</span>
                              </Button>

                              <Button
                                asChild
                                size="sm"
                                className="h-8 px-3.5 text-xs font-medium gap-1.5 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground transition-colors group/btn cursor-pointer"
                              >
                                <Link
                                  href={item.href}
                                  title={`Open ${item.name} visualizer`}
                                >
                                  <span>Open Visualizer</span>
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
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveQuizTopic(null)}
        >
          <div
            className="w-full max-w-4xl bg-card border border-border rounded-lg shadow-xl overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-border bg-muted/40 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 flex-wrap min-w-0">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-accent text-primary border border-primary/20 text-xs font-mono">
                  <Award className="h-3.5 w-3.5" /> 5-Question Assessment
                </span>
                <span className="font-semibold text-sm text-foreground font-heading truncate">
                  {activeQuizTopic.name}
                </span>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setActiveQuizTopic(null)}
                aria-label="Close assessment modal"
                className="h-8 w-8 p-0 rounded-md text-muted-foreground hover:text-foreground shrink-0"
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
