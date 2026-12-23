"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  BrainCircuit,
  Search,
  CheckCircle2,
  Circle,
  Flame,
  RotateCcw,
  ArrowRight,
  FileText,
  Award,
} from "lucide-react";
import { DSA_SECTIONS, TopicItem } from "@/data/dsa-sections";
import { CodingSheetsView } from "@/components/practice/coding-sheets-view";
import { QUIZZES_DATA, Quiz } from "@/data/quizzes";
import { QuizEngine } from "@/components/quiz/quiz-engine";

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
      } catch (e) {}
    }
  };

  const allTopics = useMemo(() => {
    return DSA_SECTIONS.flatMap((sec) => sec.items);
  }, []);

  const totalCount = allTopics.length;
  const completedCount = useMemo(() => {
    return allTopics.filter((t) => completedMap[t.id]).length;
  }, [allTopics, completedMap]);

  const progressPercentage = Math.round((completedCount / (totalCount || 1)) * 100);

  const readinessTier = useMemo(() => {
    if (progressPercentage >= 80) return { label: "DSA Master", classes: "bg-foreground text-background border-foreground" };
    if (progressPercentage >= 50) return { label: "Interview Ready", classes: "bg-muted text-foreground border-border" };
    if (progressPercentage >= 20) return { label: "Intermediate", classes: "bg-muted text-foreground border-border" };
    return { label: "Novice Preparation", classes: "bg-background text-muted-foreground border-border" };
  }, [progressPercentage]);

  const filteredSections = useMemo(() => {
    return DSA_SECTIONS.map((sec) => {
      if (selectedPhase !== "all" && sec.id !== selectedPhase) {
        return { ...sec, items: [] };
      }

      const matching = sec.items.filter((item) => {
        const matchesQuery =
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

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
    <div className="w-full max-w-[1700px] mx-auto py-6 sm:py-8 space-y-8 px-2 sm:px-4 min-w-0">
      {/* Header Section */}
      <header className="space-y-2.5 pb-6 border-b border-border">
        <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Interactive Algorithm &amp; Curriculum Studio
        </p>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight font-heading text-foreground">
          Data Structure Visualizer
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base max-w-3xl leading-relaxed">
          Comprehensive data structures, interactive algorithms visualizer, and practice interview sheets suite.
          Explore interactive models, step through recursion trees, and master coding challenges.
        </p>
      </header>

      {/* Main Mode Toggle — Underline Tabs */}
      <div className="flex items-center gap-6 border-b border-border overflow-x-auto">
        <button
          type="button"
          onClick={() => switchView("visualizers")}
          className={`flex items-center gap-2 pb-3 pt-1 font-heading text-xs sm:text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeView === "visualizers"
              ? "border-foreground text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <BrainCircuit className="h-4 w-4" />
          <span>DSA Visualizers &amp; Roadmap</span>
          <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono tabular-nums bg-muted text-foreground border border-border">
            57 Topics
          </span>
        </button>
        <button
          type="button"
          onClick={() => switchView("sheets")}
          className={`flex items-center gap-2 pb-3 pt-1 font-heading text-xs sm:text-sm font-semibold border-b-2 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeView === "sheets"
              ? "border-foreground text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>DSA Practice Sheets</span>
          <span className="px-1.5 py-0.5 rounded-md text-[10px] font-mono bg-muted text-foreground border border-border">
            Top 150 &amp; 75
          </span>
        </button>
      </div>

      {/* VIEW 1: DSA Practice Sheets */}
      {activeView === "sheets" ? (
        <div className="pt-2">
          <CodingSheetsView />
        </div>
      ) : (
        /* VIEW 2: DSA Visualizers Roadmap */
        <div className="space-y-8">
          {/* Interactive Progress Tracking Banner */}
          <div className="rounded-lg border border-border bg-card p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold border ${readinessTier.classes}`}>
                    <Flame className="h-3 w-3" /> {readinessTier.label}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md font-mono text-[11px] bg-muted text-muted-foreground border border-border">
                    DSA Syllabus Tracker
                  </span>
                </div>
                <div className="text-base sm:text-lg font-bold text-foreground flex flex-wrap items-center gap-2 tabular-nums">
                  <span>{completedCount} of {totalCount} Topics Mastered</span>
                  <span className="text-xs font-mono text-muted-foreground">({progressPercentage}% Completed)</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {completedCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={resetAllProgress}
                    className="h-8 px-3 rounded-md text-xs font-mono text-muted-foreground hover:text-destructive gap-1.5"
                    title="Reset all completed checkboxes"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </Button>
                )}

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => switchView("sheets")}
                  className="h-8 px-3.5 text-xs font-medium gap-1.5 rounded-md border-border text-foreground hover:bg-muted"
                  title="Switch to DSA Practice Sheets"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>DSA Sheets</span>
                </Button>

                <Button asChild size="sm" className="h-8 px-3.5 text-xs font-medium gap-1.5 bg-foreground hover:bg-foreground/90 text-background rounded-md">
                  <Link href="/visualizer/custom-recursion">
                    <BrainCircuit className="h-3.5 w-3.5" />
                    <span>Custom Recursion Studio</span>
                  </Link>
                </Button>
              </div>
            </div>

            {/* Monochrome Progress Bar */}
            <div className="space-y-2.5">
              <div className="h-2 w-full bg-muted rounded-sm overflow-hidden border border-border relative">
                <div
                  style={{ width: `${progressPercentage}%` }}
                  className="h-full bg-foreground transition-all duration-500 ease-out"
                />
              </div>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-between gap-x-3 gap-y-1.5 text-[10px] sm:text-xs font-mono text-muted-foreground">
                <span className="truncate">Phase 1: Complexity</span>
                <span className="truncate">Phase 2: Core DS</span>
                <span className="truncate">Phase 3: Algorithms</span>
                <span className="truncate">Phase 4: Graphs &amp; DP</span>
                <span className="truncate col-span-2 sm:col-span-1">Phase 6: LLD &amp; Systems</span>
              </div>
            </div>

            {/* Phase Filter Underline Tabs & Search Controls */}
            <div className="pt-4 border-t border-border space-y-4">
              {/* Phase Filter Underline Tabs */}
              <div className="flex items-center gap-5 overflow-x-auto border-b border-border max-w-full">
                {[
                  { id: "all", label: `All Topics (${totalCount})` },
                  { id: "phase-1", label: "Phase 1: Complexity" },
                  { id: "phase-2", label: "Phase 2: Core DS" },
                  { id: "phase-3-sorting", label: "Phase 3: Sorting" },
                  { id: "phase-3-patterns", label: "Phase 3: Patterns" },
                  { id: "phase-3-recursion", label: "Phase 3: Recursion" },
                  { id: "phase-4", label: "Phase 4: Graphs" },
                  { id: "phase-dp-greedy", label: "Phase 3/4: DP & Greedy" },
                  { id: "phase-6", label: "Phase 6: Systems & LLD" },
                ].map((phase) => {
                  const isActive = selectedPhase === phase.id;
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      onClick={() => setSelectedPhase(phase.id)}
                      className={`pb-2.5 pt-1 text-xs font-medium border-b-2 -mb-px shrink-0 whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? "border-foreground text-foreground font-semibold"
                          : "border-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {phase.label}
                    </button>
                  );
                })}
              </div>

              {/* Status & Search Control */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2">
                <select
                  value={filterState}
                  onChange={(e) => setFilterState(e.target.value as any)}
                  className="h-8 text-xs font-sans rounded-md border border-border bg-background px-3 text-foreground focus:outline-none focus:border-foreground cursor-pointer"
                >
                  <option value="all">Status: All</option>
                  <option value="completed">Status: Mastered (✓)</option>
                  <option value="pending">Status: Incomplete</option>
                </select>

                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    placeholder="Filter topics..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-8 text-xs pl-9 rounded-md font-sans bg-background border-border"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sections and Cards Grid */}
          <div className="space-y-12">
            {filteredSections.map((section) => (
              <section key={section.id} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold font-mono bg-muted text-foreground border border-border">
                        {section.badge}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-heading">
                        {section.title}
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground">{section.description}</p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted border border-border text-xs font-mono tabular-nums text-muted-foreground self-start sm:self-auto">
                    <span className="font-semibold text-foreground">{section.items.filter((i) => completedMap[i.id]).length}</span>
                    <span>/</span>
                    <span>{section.items.length} Mastered</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isDone = !!completedMap[item.id];

                    return (
                      <div key={item.id} className="transition-colors duration-200">
                        <Card
                          className={`h-full rounded-lg border shadow-none transition-colors duration-200 flex flex-col justify-between relative overflow-hidden group ${
                            isDone
                              ? "bg-muted/30 border-foreground/40 hover:border-foreground/70"
                              : "bg-card border-border hover:border-foreground/40"
                          }`}
                        >
                          {/* Monochrome Status Ribbon Top-Right */}
                          {isDone && (
                            <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none">
                              <div className="bg-foreground text-background text-[9px] font-mono font-bold py-0.5 text-center transform rotate-45 translate-x-3 translate-y-1">
                                DONE
                              </div>
                            </div>
                          )}

                          <CardHeader className="p-5 pb-2">
                            <div className="flex items-start justify-between gap-3">
                              <Link
                                href={item.href}
                                className="flex items-center gap-3 text-foreground transition-colors flex-1 min-w-0"
                                title={`Open ${item.name}`}
                              >
                                <div className="p-2 rounded-md border shrink-0 bg-muted text-foreground border-border">
                                  <Icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <CardTitle className="text-base font-bold tracking-tight line-clamp-1 flex items-center gap-1.5 font-heading group-hover:underline underline-offset-4">
                                    <span>{item.name}</span>
                                    <span className="text-xs opacity-0 group-hover:opacity-70 transition-opacity font-mono text-muted-foreground">↗</span>
                                  </CardTitle>
                                </div>
                              </Link>

                              {/* Interactive Checklist Checkbox */}
                              <button
                                type="button"
                                onClick={(e) => toggleComplete(item.id, e)}
                                title={isDone ? "Mark as Incomplete" : "Mark as Mastered (Check off)"}
                                className={`p-1.5 rounded-md border transition-colors duration-200 shrink-0 cursor-pointer ${
                                  isDone
                                    ? "bg-foreground text-background border-foreground"
                                    : "bg-background border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                                }`}
                              >
                                {isDone ? (
                                  <CheckCircle2 className="h-4 w-4" />
                                ) : (
                                  <Circle className="h-4 w-4" />
                                )}
                              </button>
                            </div>
                          </CardHeader>

                          <CardContent className="p-5 pt-1 space-y-4">
                            <Link
                              href={item.href}
                              className="block"
                              title={`Open ${item.name}`}
                            >
                              <CardDescription className="text-xs leading-relaxed line-clamp-3 text-muted-foreground group-hover:text-foreground/90 transition-colors">
                                {item.description}
                              </CardDescription>
                            </Link>

                            {/* Action Buttons Row */}
                            <div className="pt-3.5 border-t border-border flex items-center justify-between gap-2">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => setActiveQuizTopic(item)}
                                className="h-8 text-xs font-medium gap-1.5 px-3 rounded-md border-border bg-background text-foreground hover:bg-muted transition-colors cursor-pointer"
                                title={`Take 5-question assessment on ${item.name}`}
                              >
                                <Award className="h-3.5 w-3.5" />
                                <span>5-Q Quiz</span>
                              </Button>

                              <Button
                                asChild
                                size="sm"
                                className="h-8 text-xs font-medium gap-1.5 px-3.5 rounded-md bg-foreground hover:bg-foreground/90 text-background transition-colors group/btn cursor-pointer"
                              >
                                <Link
                                  href={item.href}
                                  title={`Open ${item.name} Studio`}
                                >
                                  <span>Launch Studio</span>
                                  <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                                </Link>
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* Interactive 5-Question DSA Assessment Modal */}
      {activeQuizTopic && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-4xl bg-card border border-border rounded-lg shadow-xl overflow-hidden my-8">
            <div className="p-4 border-b border-border bg-muted/40 flex items-center justify-between">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-background text-foreground border border-border text-xs font-mono">
                  <Award className="h-3.5 w-3.5" /> 5-Question Self-Assessment
                </span>
                <span className="font-bold text-sm text-foreground font-heading">{activeQuizTopic.name}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveQuizTopic(null)}
                className="h-8 w-8 p-0 rounded-md text-muted-foreground hover:text-foreground"
              >
                ✕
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
                      options: [activeQuizTopic.timeComplexity || "O(n log n)", "O(n!)", "O(2^n)", "O(1)"],
                      correctIndex: 0,
                      explanation: `As specified in standard algorithmic complexity tables, ${activeQuizTopic.name} operates with a runtime profile of ${activeQuizTopic.timeComplexity}.`
                    },
                    {
                      id: `${topicId}-q2`,
                      question: `What is the auxiliary space complexity required by ${activeQuizTopic.name}?`,
                      options: [activeQuizTopic.spaceComplexity || "O(1)", "O(n^2)", "O(n!)", "O(2^n)"],
                      correctIndex: 0,
                      explanation: `The algorithm utilizes ${activeQuizTopic.spaceComplexity} auxiliary memory space.`
                    },
                    {
                      id: `${topicId}-q3`,
                      question: `Which fundamental principle is demonstrated by the ${activeQuizTopic.name} visualizer?`,
                      options: [
                        activeQuizTopic.description.slice(0, 80) + "...",
                        "Randomized memory partitioning without pointers",
                        "Continuous heap fragmentation",
                        "Non-deterministic polynomial time bounds"
                      ],
                      correctIndex: 0,
                      explanation: `The core mechanism focuses on: ${activeQuizTopic.description}`
                    },
                    {
                      id: `${topicId}-q4`,
                      question: `What condition triggers boundary or termination handling in ${activeQuizTopic.name}?`,
                      options: [
                        "Empty input sequence or pointer index crossing boundary",
                        "CPU cache warm-up complete",
                        "Network socket timeout",
                        "Database transaction commit"
                      ],
                      correctIndex: 0,
                      explanation: `Boundary conditions occur when index pointers cross or when remaining elements in the search space reach zero.`
                    },
                    {
                      id: `${topicId}-q5`,
                      question: `In production software engineering, where is ${activeQuizTopic.name} most frequently applied?`,
                      options: [
                        "High-throughput data indexing, query optimization, and memory management",
                        "Analog audio synthesis",
                        "Hardware resistor calculation",
                        "Printer toner estimation"
                      ],
                      correctIndex: 0,
                      explanation: `Data structures and algorithms like ${activeQuizTopic.name} form the foundation of operating system kernels, databases, and high-performance backend pipelines.`
                    }
                  ]
                };

                return (
                  <QuizEngine
                    quiz={activeQuiz}
                    onCompleted={(score) => {
                      if (score >= activeQuiz.passingScore) {
                        setCompletedMap((prev) => {
                          const next = { ...prev, [topicId]: true };
                          try {
                            localStorage.setItem("dsa_master_completed_topics", JSON.stringify(next));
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
