"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LABS_DATA, VideoTimestamp } from "@/data/labs";
import { EXPERIMENTS_DATA } from "@/data/experiments";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { LabSidebar, LabTab } from "@/components/vlab/lab-sidebar";
import { LabHeaderBanner } from "@/components/vlab/lab-header-banner";
import { CourseAlignmentCard } from "@/components/vlab/course-alignment-card";
import { MLPrerequisitesTrack } from "@/components/vlab/ml-prerequisites-track";
import { DSARoadmap } from "@/components/vlab/dsa-roadmap";
import { LAB_ROADMAPS_DATA } from "@/data/all-labs-roadmap-data";
import { VideoTimeline, TamilVideoTimeline } from "@/components/vlab/tamil-video-timeline";
import { QuizEngine } from "@/components/quiz/quiz-engine";
import { QUIZZES_DATA, getQuizForExperiment } from "@/data/quizzes";
import { MaterialReaderDialog } from "@/components/resources/material-reader-dialog";
import { ResourceItem } from "@/data/resources";
import { LAB_MANUALS_DATA, INSTITUTION_VISION_MISSION } from "@/data/lab-manuals-data";
import { LabManualExperimentsBrowser } from "@/components/vlab/lab-manual-experiments-browser";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  PlayCircle,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Send,
  HelpCircle,
  ChevronRight,
  ExternalLink,
  Terminal,
} from "lucide-react";

interface LabDetailPageProps {
  params: Promise<{ labId: string }>;
}

export default function LabDetailPage({ params }: LabDetailPageProps) {
  const { labId } = use(params);
  const lab = LABS_DATA.find((l) => l.id === labId);

  if (!lab) {
    notFound();
  }

  return <LabDetailContent lab={lab} />;
}

function LabDetailContent({ lab }: { lab: (typeof LABS_DATA)[number] }) {
  const manual = LAB_MANUALS_DATA[lab.id];

  const [activeTab, setActiveTab] = useState<LabTab>("introduction");
  const [feedbackRating, setFeedbackRating] = useState<number>(5);
  const [feedbackText, setFeedbackText] = useState<string>("");
  const [feedbackSent, setFeedbackSent] = useState<boolean>(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [videoLanguageTab, setVideoLanguageTab] = useState<"english" | "tamil">("english");
  const [tamilVideoTime, setTamilVideoTime] = useState<number>(0);
  const [activeTamilTimestampIdx, setActiveTamilTimestampIdx] = useState<number | null>(null);
  const [selectedTamilVideoUrl, setSelectedTamilVideoUrl] = useState<string | null>(null);
  const [englishVideoTime, setEnglishVideoTime] = useState<number>(0);
  const [activeEnglishTimestampIdx, setActiveEnglishTimestampIdx] = useState<number | null>(null);
  const [selectedEnglishVideoUrl, setSelectedEnglishVideoUrl] = useState<string | null>(null);
  const [resourceSourceFilter, setResourceSourceFilter] = useState<string>("ALL");
  const [selectedMaterialResource, setSelectedMaterialResource] = useState<ResourceItem | null>(null);
  const [expandedWeek, setExpandedWeek] = useState<number | null>(1);

  useEffect(() => {
    setActiveEnglishTimestampIdx(null);
    setSelectedEnglishVideoUrl(null);
    setEnglishVideoTime(0);
    setActiveTamilTimestampIdx(null);
    setSelectedTamilVideoUrl(null);
    setTamilVideoTime(0);
  }, [lab.id]);

  const toCleanYouTubeEmbed = (rawUrl?: string): string | null => {
    if (!rawUrl) return null;
    const match = rawUrl.match(/(?:embed\/|v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (match) {
      return `https://www.youtube-nocookie.com/embed/${match[1]}`;
    }
    return rawUrl.split("?")[0];
  };

  const buildIframeSrc = (baseEmbed: string, seconds: number, hasSelectedChapter: boolean): string => {
    const clean = toCleanYouTubeEmbed(baseEmbed) || baseEmbed.split("?")[0];
    const params = new URLSearchParams({ rel: "0" });
    if (seconds > 0) params.set("start", String(seconds));
    if (hasSelectedChapter) params.set("autoplay", "1");
    return `${clean}?${params.toString()}`;
  };

  const handleSelectTamilTimestamp = (seconds: number, idx: number, item?: VideoTimestamp) => {
    setTamilVideoTime(seconds);
    setActiveTamilTimestampIdx(idx);
    const nextEmbed = toCleanYouTubeEmbed(item?.embedUrl || item?.url || lab.tamilVideo?.url);
    setSelectedTamilVideoUrl(nextEmbed);
  };

  const handleSelectEnglishTimestamp = (seconds: number, idx: number, item?: VideoTimestamp) => {
    setEnglishVideoTime(seconds);
    setActiveEnglishTimestampIdx(idx);
    const nextEmbed = toCleanYouTubeEmbed(
      item?.embedUrl || item?.url || lab.englishVideo?.url || lab.videoUrl
    );
    setSelectedEnglishVideoUrl(nextEmbed);
  };

  const experiments = EXPERIMENTS_DATA.filter((e) => e.labId === lab.id);
  const [selectedQuizExpId, setSelectedQuizExpId] = useState<string>(experiments[0]?.id || "");

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    setFeedbackSent(true);
  };

  const C_WEEKS_DATA = [
    {
      week: 1,
      title: "Introduction to C Programming & Basics",
      assessment: "Basic C Quiz",
      slug: "c-exp-1-distance-between-two-points",
      expId: "c-exp-1",
      topics: [
        "History and features of C",
        "Structure of C program",
        "Compilation process (Preprocessor -> Compiler -> Assembler -> Linker)",
        "Variables and constants",
        "Data types (char, int, float, double)",
        "Input/output statements (printf, scanf)",
      ],
      programs: [
        "Hello World",
        "Simple calculator",
        "Temperature conversion (Celsius to Fahrenheit)",
        "Area and perimeter calculation (Circle & Rectangle)",
      ],
      examFocus: [
        "Learn basic syntax & tokenization",
        "Practice data type sizing questions",
        "Solve 25 Week-1 MCQs",
      ],
      aidsConnection:
        "Why C? Understanding memory management, building the foundation for high-performance computing, and understanding tensor computation backends used in AI libraries.",
    },
    {
      week: 2,
      title: "Operators, Expressions & Decision Making",
      assessment: "Conditional Programming Test",
      slug: "c-exp-2-temperature-conversion-fahrenheit-to-celsius-and-vice-versa",
      expId: "c-exp-2",
      topics: [
        "Arithmetic operators",
        "Relational operators",
        "Logical operators & short-circuit evaluation",
        "Assignment & bitwise operators",
        "if, if-else ladders",
        "Nested conditions",
        "Switch statement & jump tables",
      ],
      programs: [
        "Largest of three numbers",
        "Student grade calculation",
        "Simple menu-driven program",
        "Electricity bill calculation (Tiered tariff)",
      ],
      examFocus: [
        "Output prediction questions on pre/post increment",
        "Operator precedence & associativity problems",
        "25 MCQ + 5 Programming Questions",
      ],
      aidsConnection:
        "Decision trees, threshold classification models, and conditional inference logic directly mirror nested conditional structures.",
    },
    {
      week: 3,
      title: "Loop Constructs & Iterative Algorithms",
      assessment: "Loop Coding Challenge",
      slug: "c-exp-3-count-zeros-and-ones-in-a-binary-number",
      expId: "c-exp-3",
      topics: [
        "for loop",
        "while loop",
        "do-while loop",
        "Nested loops",
        "Break and continue control statements",
      ],
      programs: [
        "Factorial calculation",
        "Prime number checking in O(sqrt(n))",
        "Fibonacci series generation",
        "Pattern printing (Star pyramid)",
        "Number reverse",
      ],
      examFocus: [
        "Loop execution tracing & step verification",
        "Infinite loop identification",
        "Nested loop output analysis",
      ],
      miniTask:
        "Student Mark Analysis Program: Calculate class average, highest score, lowest score, and pass/fail distribution.",
      aidsConnection:
        "Gradient descent optimization loops, epoch training cycles, and matrix batch aggregation pipelines run on loop constructs.",
    },
    {
      week: 4,
      title: "Functions and Recursion",
      assessment: "Function & Recursion Test",
      slug: "c-exp-6-recursive-programs-fibonacci-series-and-gcd-of-two-numbers",
      expId: "c-exp-4",
      topics: [
        "Function declaration (prototypes)",
        "Function definition & execution frames",
        "Parameters and return values (Pass by value)",
        "Scope of variables (Local, Global, Static)",
        "Recursive functions & call stack mechanics",
      ],
      programs: [
        "Calculator using functions",
        "Factorial using recursion",
        "Fibonacci using recursion",
        "Greatest Common Divisor (GCD) using Euclidean Algorithm",
      ],
      examFocus: [
        "Pass by value copying behavior",
        "Local vs global vs static variable state persistence",
        "30 Autonomous MCQs & Recursion stack tracing",
      ],
      aidsConnection:
        "Divide-and-conquer machine learning algorithms (Decision Tree splitting, MergeSort, Fast Fourier Transform) and recursive AST parsers.",
    },
    {
      week: 5,
      title: "Arrays and Pointers",
      assessment: "Array & Pointer Challenge",
      slug: "c-exp-7-matrix-addition-multiplication-and-transpose-using-2d-arrays",
      expId: "c-exp-5",
      topics: [
        "One-dimensional arrays",
        "Two-dimensional arrays & row-major layout",
        "Array operations (Searching & Sorting)",
        "Pointer basics & dereferencing (*)",
        "Pointer arithmetic (stride sizing)",
        "Relationship between arrays and pointers *(a+i)",
      ],
      programs: [
        "Linear search & Binary search",
        "Bubble sorting / Selection sorting",
        "Matrix addition & Transpose",
        "Matrix multiplication (2D dot products)",
      ],
      examFocus: [
        "*(a+i) address dereferencing concept",
        "Contiguous memory address calculation: Base + (i * size)",
        "Pointer increment/decrement precedence",
      ],
      aidsConnection:
        "Arrays and 2D matrices are the primary foundation for tensors, numerical computing, machine learning datasets, and image processing.",
    },
    {
      week: 6,
      title: "Dynamic Memory & File Handling",
      assessment: "File Handling Assignment",
      slug: "c-exp-10-dynamic-array-creation-and-manipulation-using-malloc-calloc-realloc-and-free",
      expId: "c-exp-6",
      topics: [
        "Memory allocation: malloc(), calloc(), realloc(), free()",
        "Memory leaks & dangling pointer prevention",
        "File stream operations: fopen(), fclose()",
        "Formatted file I/O: fprintf(), fscanf()",
      ],
      programs: [
        "Dynamic array creation and resizing",
        "Student database file storage",
        "File-based mark persistence & retrieval",
      ],
      examFocus: [
        "Memory leaks & proper free() invocation",
        "File access modes (\"w\", \"r\", \"a\")",
        "Pointer handling & allocation validation (NULL checks)",
      ],
      aidsConnection:
        "Dynamic batch loading for streaming big datasets that exceed RAM, saving model weight checkpoints, and persistent training telemetry.",
    },
    {
      week: 7,
      title: "Structures and Linked Lists",
      assessment: "Mini Project Test",
      slug: "c-exp-11-structures-to-store-and-display-student-information",
      expId: "c-exp-7",
      topics: [
        "Structure declaration & typedef",
        "Nested structures & word alignment padding",
        "Structure pointers (arrow operator ->)",
        "Linked list concepts & self-referential structs",
        "Node creation via malloc()",
        "Insert and delete operations",
      ],
      programs: [
        "Student record using structure",
        "Employee database system",
        "Singly linked list implementation (insert, traverse, free)",
      ],
      examFocus: [
        "Structure padding & sizeof(struct) calculations",
        "Pointer arrow dereferencing ptr->member",
        "Linked list insertion and pointer boundary safety",
      ],
      aidsConnection:
        "Custom node representations are required for AI search graph nodes (A*, Dijkstra), decision tree branches, and sparse graph processing.",
    },
    {
      week: 8,
      title: "Complete Revision + Comprehensive Exam Preparation",
      assessment: "Comprehensive Mock Exam",
      slug: "c-exp-13-file-handling-create-write-read-and-append-data-to-a-file",
      expId: "c-exp-8",
      topics: [
        "Comprehensive Revision: Variables, Operators, Conditions, Loops",
        "Functions, Recursion, Arrays, *(a+i) Pointers",
        "Dynamic Heap Memory, Files, Structures, Linked Lists",
        "Comprehensive Exam Strategy & Problem Solving",
      ],
      programs: [
        "Comprehensive diagnostic program",
        "Previous years' examination problem solving",
        "100-Question Full Comprehensive Mock Examination",
      ],
      examFocus: [
        "Day 1–2: Revise core concepts",
        "Day 3–4: Solve previous examination questions",
        "Day 5: Full mock test (100 questions)",
        "Day 6: Analyse mistakes & diagnose weak spots",
        "Day 7: Final revision",
      ],
      aidsConnection:
        "Consolidates rigorous systems programming competency required for competitive coding, placement interviews, and AI engineering.",
    },
  ];

  const AI_DS_MINI_PROJECTS = [
    {
      id: "proj-1",
      title: "1. Student Performance Analysis System",
      desc: "Calculates cohort averages, GPA distributions, grade ranking, and identifies students requiring academic intervention using arrays, loops, and file persistence.",
      concepts: ["Arrays", "Functions", "Structs", "File I/O"],
      highlight: "AI&DS Analytics Foundation",
    },
    {
      id: "proj-2",
      title: "2. Attendance Management System",
      desc: "Tracks daily student attendance records, computes percentage statistics, and flags shortage alerts with file-based persistence and date indexing.",
      concepts: ["2D Arrays", "Structures", "File Streams", "Conditionals"],
      highlight: "Operations Automation",
    },
    {
      id: "proj-3",
      title: "3. Simple Data Analytics Tool",
      desc: "Computes statistical metrics (mean, median, mode, variance, standard deviation, and min-max normalization) on dynamic floating-point datasets.",
      concepts: ["Pointers", "Dynamic Memory", "Math", "Sorting"],
      highlight: "Data Science Primitive",
    },
    {
      id: "proj-4",
      title: "4. Library Management System",
      desc: "Performs book catalog indexing, issue/return timestamp tracking, fine calculation, and search queries with structured records and disk persistence.",
      concepts: ["Array of Structs", "Searching", "File I/O", "Menus"],
      highlight: "Database Simulation",
    },
    {
      id: "proj-5",
      title: "5. File-based Customer Database",
      desc: "Provides CRUD operations (Create, Read, Update, Delete) on encrypted customer profile records stored permanently in binary disk files.",
      concepts: ["Binary File Streams", "malloc/free", "Structs", "Pointers"],
      highlight: "Enterprise Systems",
    },
    {
      id: "proj-6",
      title: "6. Linked List Based Task Manager",
      desc: "Implements a dynamic prioritized task scheduler with insert, delete, and priority reordering operations utilizing dynamic self-referential nodes.",
      concepts: ["Singly Linked List", "Pointers", "Dynamic Memory", "Queues"],
      highlight: "AI Scheduling Engine",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="flex-1 bg-background pt-[108px] pb-16">
        {/* Quiet Monochrome Breadcrumb Strip */}
        <LabHeaderBanner
          discipline={lab.department || "Artificial Intelligence & Data Science"}
          labName={lab.name}
          labId={lab.id}
        />

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-8 font-sans">
          {/* Quiet Top Lab Title Section (No Boxed Card Wrapper) */}
          <header className="pb-6 border-b border-border space-y-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-mono text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-semibold text-primary">
                    {manual?.courseCode || lab.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{lab.semester}</span>
                  {manual?.regulation && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{manual.regulation}</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>{manual?.institution || lab.institute}</span>
                </p>
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden border border-border bg-white p-2 shrink-0 flex items-center justify-center shadow-xs">
                    <img
                      src={`/lab-logos/${lab.id}.svg`}
                      alt={`${lab.name} logo`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground font-heading tracking-tight">
                    {lab.name}
                  </h1>
                </div>
                <p className="text-sm text-muted-foreground">
                  {manual?.department || lab.department}
                  {manual?.academicYear ? ` · ${manual.academicYear}` : ""}
                </p>
              </div>

              {lab.id === "c-programming" && (
                <div className="shrink-0">
                  <Button
                    size="sm"
                    onClick={() => setActiveTab("c-study-plan")}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium text-xs gap-1.5 cursor-pointer rounded-md px-3.5 h-8"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>8-Week Study Plan</span>
                  </Button>
                </div>
              )}
            </div>

            {/* C PROGRAMMING: WEEKLY LEARNING PATTERN STRIP */}
            {lab.id === "c-programming" && (
              <div className="pt-4 border-t border-border space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-primary">
                    Weekly Learning Pattern
                  </span>
                  <span className="text-xs text-muted-foreground">
                    7-Day Cycle for Laboratory Success
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-border rounded-md divide-y sm:divide-y-0 sm:divide-x divide-border bg-card">
                  <div className="p-3 space-y-0.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                      <span className="font-semibold text-foreground">Mon – Wed</span>
                      <span>Day 1–3</span>
                    </div>
                    <p className="text-xs font-medium text-foreground">Concept Learning</p>
                    <p className="text-[11px] text-muted-foreground">Video Lectures &amp; Notes</p>
                  </div>

                  <div className="p-3 space-y-0.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                      <span className="font-semibold text-foreground">Thursday</span>
                      <span>Day 4</span>
                    </div>
                    <p className="text-xs font-medium text-foreground">Program Practice</p>
                    <p className="text-[11px] text-muted-foreground">Hands-on Sandbox Coding</p>
                  </div>

                  <div className="p-3 space-y-0.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                      <span className="font-semibold text-foreground">Friday</span>
                      <span>Day 5</span>
                    </div>
                    <p className="text-xs font-medium text-foreground">MCQ / MSQ Practice</p>
                    <p className="text-[11px] text-muted-foreground">Diagnostic Questions</p>
                  </div>

                  <div className="p-3 space-y-0.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                      <span className="font-semibold text-foreground">Saturday</span>
                      <span>Day 6</span>
                    </div>
                    <p className="text-xs font-medium text-foreground">Coding Assignment</p>
                    <p className="text-[11px] text-muted-foreground">Peer Discussion Circle</p>
                  </div>

                  <div className="p-3 space-y-0.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                      <span className="font-semibold text-foreground">Sunday</span>
                      <span>Day 7</span>
                    </div>
                    <p className="text-xs font-medium text-foreground">Revision &amp; Mock Test</p>
                    <p className="text-[11px] text-muted-foreground">Weekly Evaluation</p>
                  </div>
                </div>
              </div>
            )}
          </header>

          {/* Main Layout */}
          {activeTab === "dsa-roadmap" ? (
            <DSARoadmap
              labId={lab.id}
              sidebar={
                <LabSidebar
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                  experimentsCount={experiments.length}
                  resourcesCount={lab.resources?.length || 6}
                  labId={lab.id}
                  className="w-full h-full"
                />
              }
            />
          ) : (
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              {/* Left Quiet Sidebar */}
              <LabSidebar
                activeTab={activeTab}
                onTabChange={setActiveTab}
                experimentsCount={experiments.length}
                resourcesCount={lab.resources?.length || 6}
                labId={lab.id}
              />

              {/* Right Content Column */}
              <div className="flex-1 w-full min-w-0">
                {/* TAB: 8-WEEK STUDY PLAN (C PROGRAMMING CORE) */}
                {activeTab === "c-study-plan" && (
                  <div className="space-y-8">
                    <section className="space-y-4">
                      <div className="pb-3 border-b border-border flex flex-wrap items-baseline justify-between gap-2">
                        <h2 className="text-xl font-bold text-foreground font-heading tracking-tight">
                          C Programming Foundation — 8 Week Study Plan
                        </h2>
                        <span className="text-xs font-mono text-muted-foreground">
                          AI&amp;DS Engineering Track
                        </span>
                      </div>

                      <p className="text-sm text-foreground/90 leading-relaxed">
                        <strong>Goal:</strong> Build a strong computational and algorithmic
                        foundation required for <strong>Data Structures, AI/ML programming,
                        competitive coding, and departmental laboratory projects</strong>.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-3 border border-border rounded-md divide-y md:divide-y-0 md:divide-x divide-border bg-card">
                        <div className="p-4 space-y-1">
                          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
                            Memory Management
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            Contiguous buffers, stack frames, and dynamic heap allocation.
                          </p>
                        </div>

                        <div className="p-4 space-y-1">
                          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
                            AI &amp; Tensor Foundation
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            Low-level C/C++ foundation powering PyTorch, TensorFlow XLA, and CUDA kernels.
                          </p>
                        </div>

                        <div className="p-4 space-y-1">
                          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
                            Department Certification
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            Structured 8-week path to master C fundamentals and autonomous curriculum.
                          </p>
                        </div>
                      </div>
                    </section>

                    {/* 8 Weeks Accordion */}
                    <section className="space-y-4">
                      <div className="flex items-baseline justify-between pb-2 border-b border-border">
                        <h3 className="text-base font-semibold text-foreground font-heading">
                          Week-by-Week Curriculum Breakdown (Weeks 1 – 8)
                        </h3>
                        <span className="text-xs font-mono text-muted-foreground">
                          Click to expand
                        </span>
                      </div>

                      <div className="border border-border rounded-md divide-y divide-border bg-card">
                        {C_WEEKS_DATA.map((w) => {
                          const isExpanded = expandedWeek === w.week;

                          return (
                            <div key={w.week}>
                              <button
                                type="button"
                                aria-expanded={isExpanded}
                                onClick={() => setExpandedWeek(isExpanded ? null : w.week)}
                                className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-muted/30 transition-colors cursor-pointer"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span
                                    className={`inline-flex items-center justify-center h-7 w-9 rounded-md font-mono text-xs font-semibold shrink-0 border ${
                                      isExpanded
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "bg-muted/50 text-foreground border-border"
                                    }`}
                                  >
                                    W{w.week}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="font-semibold text-sm text-foreground">
                                      Week {w.week}: {w.title}
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate">
                                      {w.assessment} · {w.programs.length} Practice Programs
                                    </p>
                                  </div>
                                </div>

                                <ChevronRight
                                  className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-150 ${
                                    isExpanded ? "rotate-90 text-primary" : ""
                                  }`}
                                />
                              </button>

                              {isExpanded && (
                                <div className="px-4 pb-5 pt-3 border-t border-border bg-muted/20 space-y-4">
                                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    <div className="p-4 rounded-md bg-card border border-border space-y-2">
                                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-foreground">
                                        Core Topics
                                      </h4>
                                      <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground">
                                        {w.topics.map((top, tIdx) => (
                                          <li key={tIdx} className="text-foreground/90">
                                            {top}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>

                                    <div className="p-4 rounded-md bg-card border border-border space-y-2">
                                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-foreground">
                                        Programs to Practice
                                      </h4>
                                      <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground">
                                        {w.programs.map((prog, pIdx) => (
                                          <li key={pIdx} className="text-foreground/90">
                                            {prog}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>

                                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    <div className="p-4 rounded-md bg-card border border-border space-y-2">
                                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-foreground">
                                        Curriculum Focus &amp; Evaluation
                                      </h4>
                                      <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground">
                                        {w.examFocus.map((foc, fIdx) => (
                                          <li key={fIdx}>{foc}</li>
                                        ))}
                                      </ul>
                                      {w.miniTask && (
                                        <p className="pt-2 border-t border-border text-xs text-foreground">
                                          <strong>Mini Task:</strong> {w.miniTask}
                                        </p>
                                      )}
                                    </div>

                                    <div className="p-4 rounded-md bg-card border border-border space-y-2">
                                      <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-foreground">
                                        AI&amp;DS Engineering Connection
                                      </h4>
                                      <p className="text-xs text-muted-foreground leading-relaxed">
                                        {w.aidsConnection}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
                                    <span className="text-xs text-muted-foreground">
                                      Assessment:{" "}
                                      <strong className="text-foreground font-mono">
                                        {w.assessment}
                                      </strong>
                                    </span>
                                    <div className="flex items-center gap-2">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => {
                                          setSelectedQuizExpId(w.expId);
                                          setActiveTab("quizzes");
                                        }}
                                        className="h-8 px-3 text-xs font-medium border-border hover:bg-muted cursor-pointer rounded-md gap-1.5"
                                      >
                                        <HelpCircle className="h-3.5 w-3.5" />
                                        <span>Take {w.assessment}</span>
                                      </Button>

                                      <Button
                                        asChild
                                        size="sm"
                                        className="h-8 px-3.5 bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-medium rounded-md gap-1.5"
                                      >
                                        <Link href={`/experiments/${w.slug}`}>
                                          <PlayCircle className="h-3.5 w-3.5" />
                                          <span>Start Week {w.week} Lab</span>
                                        </Link>
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>

                    {/* Weekly Evaluation Pattern Hairline Table */}
                    <section className="space-y-3">
                      <div className="flex items-baseline justify-between pb-2 border-b border-border">
                        <h3 className="text-base font-semibold text-foreground font-heading">
                          Weekly Evaluation Pattern
                        </h3>
                        <span className="text-xs font-mono text-muted-foreground">
                          8 Weekly Tests
                        </span>
                      </div>

                      <div className="overflow-x-auto border border-border rounded-md bg-card">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-muted/40 border-b border-border text-muted-foreground font-mono uppercase text-[11px]">
                              <th className="p-3 font-semibold">Week</th>
                              <th className="p-3 font-semibold">Assessment</th>
                              <th className="p-3 font-semibold">Topic Coverage</th>
                              <th className="p-3 font-semibold">Format</th>
                              <th className="p-3 font-semibold text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border text-foreground">
                            {C_WEEKS_DATA.map((w) => (
                              <tr key={w.week} className="hover:bg-muted/30 transition-colors">
                                <td className="p-3 font-mono font-semibold text-primary">Week {w.week}</td>
                                <td className="p-3 font-medium">{w.assessment}</td>
                                <td className="p-3 text-muted-foreground">{w.title}</td>
                                <td className="p-3 font-mono text-muted-foreground">5 Questions</td>
                                <td className="p-3 text-right">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => {
                                      setSelectedQuizExpId(w.expId);
                                      setActiveTab("quizzes");
                                    }}
                                    className="text-xs h-7 px-3 font-medium border-border hover:bg-muted cursor-pointer rounded-md"
                                  >
                                    Launch Test
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  </div>
                )}

                {/* TAB: AI&DS MINI PROJECTS & FACULTY CHAMPIONS */}
                {activeTab === "mini-projects" && (
                  <div className="space-y-8">
                    <section className="space-y-4">
                      <div className="pb-3 border-b border-border space-y-1">
                        <p className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                          Hands-on Engineering · C Applications in AI&amp;DS
                        </p>
                        <h2 className="text-xl font-bold text-foreground font-heading">
                          Suggested AI&amp;DS Mini Projects Using C
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          Practical engineering mini-projects applying C procedural design, dynamic memory, structs, and disk persistence.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {AI_DS_MINI_PROJECTS.map((proj) => (
                          <div
                            key={proj.id}
                            className="p-5 rounded-md border border-border bg-card flex flex-col justify-between space-y-4"
                          >
                            <div className="space-y-2">
                              <span className="text-[11px] font-mono text-primary font-semibold block">
                                {proj.highlight}
                              </span>
                              <h3 className="text-sm font-semibold text-foreground leading-snug">
                                {proj.title}
                              </h3>
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                {proj.desc}
                              </p>
                            </div>

                            <div className="space-y-3 pt-3 border-t border-border">
                              <div className="flex flex-wrap gap-1.5">
                                {proj.concepts.map((c, cIdx) => (
                                  <span
                                    key={cIdx}
                                    className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-muted/50 text-muted-foreground border border-border"
                                  >
                                    {c}
                                  </span>
                                ))}
                              </div>

                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setActiveTab("experiments")}
                                className="w-full h-8 text-xs font-medium border-border text-foreground hover:bg-muted transition-colors cursor-pointer rounded-md"
                              >
                                Explore Related Labs <ArrowRight className="h-3.5 w-3.5 ml-1" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="p-5 rounded-md border border-border bg-card space-y-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-border">
                        <div>
                          <h3 className="text-base font-semibold text-foreground font-heading">
                            Faculty Implementation Idea: C Programming Champions
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            Peer Learning &amp; Department Academic Success Framework
                          </p>
                        </div>
                        <span className="text-xs font-mono text-muted-foreground">
                          20–30 Champions Roster
                        </span>
                      </div>

                      <p className="text-xs text-foreground/90 leading-relaxed">
                        Select <strong>20–30 interested students as C Programming Champions</strong> to support peer learning and student retention by conducting:
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 border border-border rounded-md divide-y sm:divide-y-0 sm:divide-x divide-border">
                        <div className="p-4 space-y-1">
                          <span className="text-[11px] font-mono text-muted-foreground block">01. Practice Circles</span>
                          <h4 className="text-xs font-semibold text-foreground">Weekly Coding Practice</h4>
                          <p className="text-[11px] text-muted-foreground leading-relaxed">
                            Hands-on Thursday problem-solving circles in college computer labs.
                          </p>
                        </div>

                        <div className="p-4 space-y-1">
                          <span className="text-[11px] font-mono text-muted-foreground block">02. Mentorship</span>
                          <h4 className="text-xs font-semibold text-foreground">Doubt-Clearing Sessions</h4>
                          <p className="text-[11px] text-muted-foreground leading-relaxed">
                            Targeted peer support on pointer arithmetic, recursion, and memory bugs.
                          </p>
                        </div>

                        <div className="p-4 space-y-1">
                          <span className="text-[11px] font-mono text-muted-foreground block">03. Certification</span>
                          <h4 className="text-xs font-semibold text-foreground">Weekly Quiz Discussions</h4>
                          <p className="text-[11px] text-muted-foreground leading-relaxed">
                            Friday MCQ/MSQ problem analysis and Sunday mock test reviews.
                          </p>
                        </div>
                      </div>
                    </section>
                  </div>
                )}

                {/* TAB 1: INTRODUCTION */}
                {activeTab === "introduction" && (
                  <div className="space-y-8">
                    <section className="space-y-4">
                      <h2 className="text-xl font-bold text-foreground font-heading tracking-tight pb-3 border-b border-border">
                        Laboratory Overview &amp; Scope
                      </h2>

                      <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                        {manual ? manual.overview : lab.description}
                      </p>

                      {/* Vision & Mission */}
                      {manual && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                          <div className="p-5 bg-card border border-border rounded-md space-y-2">
                            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
                              College Vision &amp; Mission
                            </h3>
                            <p className="text-xs text-foreground/90 leading-relaxed">
                              <strong>Vision:</strong> {INSTITUTION_VISION_MISSION.vision}
                            </p>
                            <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                              <strong>Mission:</strong> {INSTITUTION_VISION_MISSION.mission}
                            </p>
                          </div>

                          <div className="p-5 bg-card border border-border rounded-md space-y-2">
                            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
                              Department Vision &amp; Mission
                            </h3>
                            <div className="text-xs text-foreground/90 space-y-1">
                              <strong>Vision:</strong>
                              <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                                {manual.visionDepartment.map((v, i) => (
                                  <li key={i}>{v}</li>
                                ))}
                              </ul>
                              <strong className="block pt-1">Mission:</strong>
                              <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                                {manual.missionDepartment.map((m, i) => (
                                  <li key={i}>{m}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </section>

                    {/* Video Tutorials Section inside Introduction */}
                    <section className="space-y-4 pt-2">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border">
                        <div className="flex items-center gap-5">
                          <button
                            type="button"
                            onClick={() => setVideoLanguageTab("english")}
                            className={`pb-2.5 text-xs sm:text-sm border-b-2 -mb-px transition-colors cursor-pointer ${
                              videoLanguageTab === "english"
                                ? "border-primary text-primary font-medium"
                                : "border-transparent text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            English{" "}
                            <span className="font-mono text-[11px] text-muted-foreground ml-1">
                              ({lab.englishVideo?.timestamps?.length
                                ? `${lab.englishVideo.timestamps.length} chapters`
                                : lab.englishVideo?.duration || "Full course"})
                            </span>
                          </button>

                          {lab.tamilVideo && (
                            <button
                              type="button"
                              onClick={() => setVideoLanguageTab("tamil")}
                              className={`pb-2.5 text-xs sm:text-sm border-b-2 -mb-px transition-colors cursor-pointer ${
                                videoLanguageTab === "tamil"
                                  ? "border-primary text-primary font-medium"
                                  : "border-transparent text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              Tamil{" "}
                              <span className="font-mono text-[11px] text-muted-foreground ml-1">
                                ({lab.tamilVideo.timestamps?.length
                                  ? `${lab.tamilVideo.timestamps.length} chapters`
                                  : lab.tamilVideo.duration || "Full course"})
                              </span>
                            </button>
                          )}
                        </div>

                        <span className="hidden sm:inline text-[11px] font-mono text-muted-foreground pb-2.5">
                          {videoLanguageTab === "english" ? "English Track" : "Tamil Track"}
                        </span>
                      </div>

                      {/* ENGLISH VIDEO */}
                      {videoLanguageTab === "english" && (() => {
                        const activeEnglishItem =
                          activeEnglishTimestampIdx !== null && lab.englishVideo?.timestamps
                            ? lab.englishVideo.timestamps[activeEnglishTimestampIdx]
                            : null;
                        const baseEnglishUrl =
                          selectedEnglishVideoUrl || lab.englishVideo?.url || lab.videoUrl;
                        const iframeEnglishSrc =
                          englishVideoTime > 0
                            ? `${baseEnglishUrl}${baseEnglishUrl.includes("?") ? "&" : "?"}start=${englishVideoTime}&autoplay=1`
                            : baseEnglishUrl;

                        return (
                          <div className="space-y-4">
                            <div className="aspect-video w-full rounded-md bg-neutral-950 border border-border overflow-hidden">
                              <iframe
                                key={`english-overview-${baseEnglishUrl}-${englishVideoTime}`}
                                src={iframeEnglishSrc}
                                title={`${lab.name} English Video Tutorial`}
                                className="w-full h-full border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                            </div>

                            <div className="p-4 bg-card rounded-md border border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                              <div className="space-y-1 min-w-0">
                                <p className="text-[11px] font-mono text-muted-foreground">
                                  {activeEnglishItem?.category || "English Video Lecture"}
                                  {lab.englishVideo?.channel ? ` · ${lab.englishVideo.channel}` : ""}
                                  {` · ${activeEnglishItem?.time || lab.englishVideo?.duration || "Full Course"}`}
                                </p>
                                <h4 className="text-sm font-semibold text-foreground">
                                  {activeEnglishItem?.title ||
                                    lab.englishVideo?.title ||
                                    `${lab.name} — English Full Lecture`}
                                </h4>
                                <p className="text-xs text-muted-foreground line-clamp-2">
                                  {activeEnglishItem?.description ||
                                    lab.englishVideo?.description ||
                                    lab.description}
                                </p>
                              </div>

                              <a
                                href={
                                  activeEnglishItem?.url ||
                                  (lab.englishVideo?.url || lab.videoUrl).replace(
                                    "youtube-nocookie.com/embed/",
                                    "youtube.com/watch?v="
                                  )
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-border text-xs font-medium text-foreground hover:bg-muted/60 transition-colors shrink-0 self-start sm:self-center"
                              >
                                <span>YouTube</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            </div>

                            {lab.englishVideo?.timestamps &&
                              lab.englishVideo.timestamps.length > 0 && (
                                <VideoTimeline
                                  video={lab.englishVideo}
                                  activeTimestampIdx={activeEnglishTimestampIdx}
                                  onSelectTimestamp={handleSelectEnglishTimestamp}
                                  currentVideoTime={englishVideoTime}
                                  compact={true}
                                />
                              )}
                          </div>
                        );
                      })()}

                      {/* TAMIL VIDEO */}
                      {videoLanguageTab === "tamil" && lab.tamilVideo && (() => {
                        const activeTamilItem =
                          activeTamilTimestampIdx !== null && lab.tamilVideo?.timestamps
                            ? lab.tamilVideo.timestamps[activeTamilTimestampIdx]
                            : null;
                        const baseTamilUrl = selectedTamilVideoUrl || lab.tamilVideo.url;
                        const iframeTamilSrc =
                          tamilVideoTime > 0
                            ? `${baseTamilUrl}${baseTamilUrl.includes("?") ? "&" : "?"}start=${tamilVideoTime}&autoplay=1`
                            : baseTamilUrl;

                        return (
                          <div className="space-y-4">
                            <div className="aspect-video w-full rounded-md bg-neutral-950 border border-border overflow-hidden">
                              <iframe
                                key={`tamil-overview-${baseTamilUrl}-${tamilVideoTime}`}
                                src={iframeTamilSrc}
                                title={lab.tamilVideo.title}
                                className="w-full h-full border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                            </div>

                            <div className="p-4 bg-card rounded-md border border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                              <div className="space-y-1 min-w-0">
                                <p className="text-[11px] font-mono text-muted-foreground">
                                  {activeTamilItem?.category || "தமிழ் Full Course Tutorial"}
                                  {lab.tamilVideo.channel ? ` · ${lab.tamilVideo.channel}` : ""}
                                  {` · ${activeTamilItem?.time || lab.tamilVideo.duration || "Full Course"}`}
                                </p>
                                <h4 className="text-sm font-semibold text-foreground">
                                  {activeTamilItem?.title || lab.tamilVideo.title}
                                </h4>
                                <p className="text-xs text-muted-foreground line-clamp-2">
                                  {activeTamilItem?.description || lab.tamilVideo.description}
                                </p>
                              </div>

                              <a
                                href={
                                  activeTamilItem?.url ||
                                  lab.tamilVideo.url.replace(
                                    "youtube-nocookie.com/embed/",
                                    "youtube.com/watch?v="
                                  )
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-border text-xs font-medium text-foreground hover:bg-muted/60 transition-colors shrink-0 self-start sm:self-center"
                              >
                                <span>YouTube</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            </div>

                            {lab.tamilVideo.timestamps && lab.tamilVideo.timestamps.length > 0 && (
                              <TamilVideoTimeline
                                tamilVideo={lab.tamilVideo}
                                activeTimestampIdx={activeTamilTimestampIdx}
                                onSelectTimestamp={handleSelectTamilTimestamp}
                                currentVideoTime={tamilVideoTime}
                                compact={true}
                              />
                            )}
                          </div>
                        );
                      })()}
                    </section>
                  </div>
                )}

                {/* TAB 2: VIDEO TUTORIALS */}
                {activeTab === "video-tutorials" && (
                  <div className="space-y-6">
                    <div className="pb-4 border-b border-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                          Video Lectures · 2 Language Tracks
                        </p>
                        <h2 className="text-xl font-bold text-foreground font-heading">
                          Full Video Tutorial Series
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          Follow step-by-step video lectures in English or Tamil with timestamped chapter navigation.
                        </p>
                      </div>

                      <div className="flex items-center gap-1 border border-border rounded-md p-0.5 bg-muted/40 shrink-0 self-start sm:self-end">
                        <button
                          type="button"
                          onClick={() => setVideoLanguageTab("english")}
                          className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                            videoLanguageTab === "english"
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          English
                        </button>
                        {lab.tamilVideo && (
                          <button
                            type="button"
                            onClick={() => setVideoLanguageTab("tamil")}
                            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                              videoLanguageTab === "tamil"
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            Tamil
                          </button>
                        )}
                      </div>
                    </div>

                    {/* ENGLISH VIDEO TAB */}
                    {videoLanguageTab === "english" && (() => {
                      const activeEnglishItem =
                        activeEnglishTimestampIdx !== null && lab.englishVideo?.timestamps
                          ? lab.englishVideo.timestamps[activeEnglishTimestampIdx]
                          : null;
                      const baseEnglishUrl =
                        selectedEnglishVideoUrl || lab.englishVideo?.url || lab.videoUrl;
                      const iframeEnglishSrc =
                        englishVideoTime > 0
                          ? `${baseEnglishUrl}${baseEnglishUrl.includes("?") ? "&" : "?"}start=${englishVideoTime}&autoplay=1`
                          : baseEnglishUrl;

                      return (
                        <div className="space-y-5">
                          <div className="aspect-video w-full rounded-md bg-neutral-950 border border-border overflow-hidden">
                            <iframe
                              key={`english-tab-${baseEnglishUrl}-${englishVideoTime}`}
                              src={iframeEnglishSrc}
                              title={`${lab.name} English Video Suite`}
                              className="w-full h-full border-0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>

                          <div className="p-4 bg-card rounded-md border border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div className="space-y-1 min-w-0">
                              <p className="text-[11px] font-mono text-muted-foreground">
                                {activeEnglishItem?.category || "English Lecture & Demonstration"}
                                {lab.englishVideo?.channel ? ` · ${lab.englishVideo.channel}` : ""}
                                {` · ${activeEnglishItem?.time || lab.englishVideo?.duration || "Full Course"}`}
                              </p>
                              <h3 className="text-base font-semibold text-foreground font-heading">
                                {activeEnglishItem?.title ||
                                  lab.englishVideo?.title ||
                                  `${lab.name} — Full Laboratory Video Walkthrough`}
                              </h3>
                              <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
                                {activeEnglishItem?.description ||
                                  lab.englishVideo?.description ||
                                  lab.description}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
                              <a
                                href={
                                  activeEnglishItem?.url ||
                                  (lab.englishVideo?.url || lab.videoUrl).replace(
                                    "youtube-nocookie.com/embed/",
                                    "youtube.com/watch?v="
                                  )
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-border text-xs font-medium text-foreground hover:bg-muted/60 transition-colors"
                              >
                                <span>YouTube</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                              <Button
                                onClick={() => setActiveTab("experiments")}
                                size="sm"
                                className="h-8 px-3.5 text-xs font-medium gap-1 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md cursor-pointer"
                              >
                                <span>Experiments</span>
                                <ChevronRight className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>

                          {lab.englishVideo?.timestamps &&
                            lab.englishVideo.timestamps.length > 0 && (
                              <VideoTimeline
                                video={lab.englishVideo}
                                activeTimestampIdx={activeEnglishTimestampIdx}
                                onSelectTimestamp={handleSelectEnglishTimestamp}
                                currentVideoTime={englishVideoTime}
                                compact={false}
                              />
                            )}
                        </div>
                      );
                    })()}

                    {/* TAMIL VIDEO TAB */}
                    {videoLanguageTab === "tamil" && lab.tamilVideo && (() => {
                      const activeTamilItem =
                        activeTamilTimestampIdx !== null && lab.tamilVideo?.timestamps
                          ? lab.tamilVideo.timestamps[activeTamilTimestampIdx]
                          : null;
                      const baseTamilUrl = selectedTamilVideoUrl || lab.tamilVideo.url;
                      const iframeTamilSrc =
                        tamilVideoTime > 0
                          ? `${baseTamilUrl}${baseTamilUrl.includes("?") ? "&" : "?"}start=${tamilVideoTime}&autoplay=1`
                          : baseTamilUrl;

                      return (
                        <div className="space-y-5">
                          <div className="aspect-video w-full rounded-md bg-neutral-950 border border-border overflow-hidden">
                            <iframe
                              key={`tamil-tab-${baseTamilUrl}-${tamilVideoTime}`}
                              src={iframeTamilSrc}
                              title={lab.tamilVideo.title}
                              className="w-full h-full border-0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>

                          <div className="p-4 bg-card rounded-md border border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div className="space-y-1 min-w-0">
                              <p className="text-[11px] font-mono text-muted-foreground">
                                {activeTamilItem?.category || "தமிழ் Full Course Tutorial"}
                                {lab.tamilVideo.channel ? ` · ${lab.tamilVideo.channel}` : ""}
                                {` · ${activeTamilItem?.time || lab.tamilVideo.duration || "Full Course"}`}
                              </p>
                              <h3 className="text-base font-semibold text-foreground font-heading">
                                {activeTamilItem?.title || lab.tamilVideo.title}
                              </h3>
                              <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
                                {activeTamilItem?.description || lab.tamilVideo.description}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
                              <a
                                href={
                                  activeTamilItem?.url ||
                                  lab.tamilVideo.url.replace(
                                    "youtube-nocookie.com/embed/",
                                    "youtube.com/watch?v="
                                  )
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-border text-xs font-medium text-foreground hover:bg-muted/60 transition-colors"
                              >
                                <span>YouTube</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                              <Button
                                onClick={() => setActiveTab("experiments")}
                                size="sm"
                                className="h-8 px-3.5 text-xs font-medium gap-1 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md cursor-pointer"
                              >
                                <span>Experiments</span>
                                <ChevronRight className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>

                          {lab.tamilVideo.timestamps && lab.tamilVideo.timestamps.length > 0 && (
                            <TamilVideoTimeline
                              tamilVideo={lab.tamilVideo}
                              activeTimestampIdx={activeTamilTimestampIdx}
                              onSelectTimestamp={handleSelectTamilTimestamp}
                              currentVideoTime={tamilVideoTime}
                              compact={false}
                            />
                          )}
                        </div>
                      );
                    })()}
                  </div>
                )}

                {/* TAB 3: OBJECTIVE */}
                {activeTab === "objective" && (
                  <div className="space-y-8">
                    {manual ? (
                      <>
                        {/* Course Objectives */}
                        <section className="space-y-3">
                          <div className="pb-2.5 border-b border-border">
                            <h2 className="text-xl font-bold text-foreground font-heading">
                              Course Objectives
                            </h2>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Syllabus and instructional objectives defined for {manual.courseCode}:
                            </p>
                          </div>
                          <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground/90">
                            {manual.courseObjectives.map((obj, i) => (
                              <li key={i} className="leading-relaxed pl-1">
                                {obj}
                              </li>
                            ))}
                          </ol>
                        </section>

                        {/* Course Outcomes (COs) Hairline Table */}
                        <section className="space-y-3">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-border">
                            <div>
                              <h3 className="text-lg font-bold text-foreground font-heading">
                                Course Outcomes (COs)
                              </h3>
                              <p className="text-xs text-muted-foreground mt-0.5">
                                Upon successful completion of {manual.courseCode}, students will be able to:
                              </p>
                            </div>
                            <span className="text-xs font-mono text-muted-foreground">
                              Bloom&apos;s Taxonomy
                            </span>
                          </div>

                          <div className="overflow-x-auto border border-border rounded-md bg-card">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="bg-muted/40 border-b border-border text-muted-foreground font-mono uppercase text-[11px]">
                                  <th className="p-3 w-20 font-semibold">CO</th>
                                  <th className="p-3 font-semibold">Outcome Statement</th>
                                  <th className="p-3 w-28 font-semibold text-right">Level</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-border">
                                {manual.courseOutcomes.map((co) => (
                                  <tr key={co.code} className="hover:bg-muted/25 transition-colors">
                                    <td className="p-3 font-mono font-semibold text-primary align-top">
                                      {co.code}
                                    </td>
                                    <td className="p-3 text-sm text-foreground/90 leading-relaxed">
                                      {co.statement}
                                    </td>
                                    <td className="p-3 font-mono text-muted-foreground text-right align-top">
                                      {co.bloomsLevel || "—"}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </section>

                        {/* CO-PO and CO-PSO Correlation Matrix (Plain Hairline Table) */}
                        <section className="space-y-3">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-border">
                            <div>
                              <h3 className="text-lg font-bold text-foreground font-heading">
                                CO-PO &amp; CO-PSO Correlation Matrix
                              </h3>
                              <p className="text-xs text-muted-foreground mt-0.5">
                                Articulation weights between Course Outcomes and Program Outcomes / Specific Outcomes.
                              </p>
                            </div>
                            <span className="text-[11px] font-mono text-muted-foreground">
                              3: High · 2: Medium · 1: Low · -: None
                            </span>
                          </div>

                          <div className="overflow-x-auto border border-border rounded-md bg-card">
                            <table className="w-full text-center text-xs font-mono border-collapse min-w-[650px]">
                              <thead>
                                <tr className="bg-muted/40 text-foreground border-b border-border">
                                  <th className="p-2.5 text-left font-semibold border-r border-border min-w-[70px]">
                                    COs
                                  </th>
                                  {manual.coPoMapping.headersPO.map((po) => (
                                    <th
                                      key={po}
                                      className="p-2 font-semibold border-r border-border"
                                    >
                                      {po}
                                    </th>
                                  ))}
                                  {manual.coPoMapping.headersPSO.map((pso, idx) => (
                                    <th
                                      key={pso}
                                      className={`p-2 font-semibold bg-muted/60 text-foreground ${
                                        idx < manual.coPoMapping.headersPSO.length - 1
                                          ? "border-r border-border"
                                          : ""
                                      }`}
                                    >
                                      {pso}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-border">
                                {manual.coPoMapping.rows.map((row) => (
                                  <tr key={row.coCode} className="hover:bg-muted/25 transition-colors">
                                    <td className="p-2.5 text-left font-semibold text-primary border-r border-border">
                                      {row.coCode}
                                    </td>
                                    {row.po.map((val, pIdx) => (
                                      <td
                                        key={`po-${pIdx}`}
                                        className={`p-2 border-r border-border/60 ${
                                          val === 3
                                            ? "font-semibold text-primary bg-accent/50"
                                            : val === 2
                                            ? "text-foreground/90"
                                            : val === 1
                                            ? "text-muted-foreground"
                                            : "text-muted-foreground/40"
                                        }`}
                                      >
                                        {val}
                                      </td>
                                    ))}
                                    {row.pso.map((val, sIdx) => (
                                      <td
                                        key={`pso-${sIdx}`}
                                        className={`p-2 ${
                                          sIdx < row.pso.length - 1
                                            ? "border-r border-border/60"
                                            : ""
                                        } ${
                                          val === 3
                                            ? "font-semibold text-primary bg-accent/60"
                                            : val === 2
                                            ? "text-foreground/90 bg-muted/20"
                                            : val === 1
                                            ? "text-muted-foreground"
                                            : "text-muted-foreground/40"
                                        }`}
                                      >
                                        {val}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                                {/* Average Row */}
                                <tr className="bg-muted/50 font-semibold border-t-2 border-border text-foreground">
                                  <td className="p-2.5 text-left border-r border-border">
                                    Average
                                  </td>
                                  {manual.coPoMapping.averageRow.po.map((avgVal, pIdx) => (
                                    <td
                                      key={`avg-po-${pIdx}`}
                                      className="p-2 border-r border-border/60"
                                    >
                                      {avgVal}
                                    </td>
                                  ))}
                                  {manual.coPoMapping.averageRow.pso.map((avgVal, sIdx) => (
                                    <td
                                      key={`avg-pso-${sIdx}`}
                                      className={`p-2 ${
                                        sIdx < manual.coPoMapping.averageRow.pso.length - 1
                                          ? "border-r border-border/60"
                                          : ""
                                      }`}
                                    >
                                      {avgVal}
                                    </td>
                                  ))}
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </section>

                        {/* PEOs & PSOs */}
                        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="p-5 rounded-md border border-border bg-card space-y-3">
                            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground pb-2 border-b border-border">
                              Program Educational Objectives (PEOs)
                            </h3>
                            <div className="space-y-3">
                              {manual.peos.map((peo) => (
                                <div key={peo.code} className="text-xs space-y-0.5">
                                  <span className="font-semibold text-primary font-mono">
                                    {peo.code}
                                  </span>
                                  <p className="text-muted-foreground leading-relaxed">
                                    {peo.text}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-5 rounded-md border border-border bg-card space-y-3">
                            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground pb-2 border-b border-border">
                              Program Specific Outcomes (PSOs)
                            </h3>
                            <div className="space-y-3">
                              {manual.psos.map((pso) => (
                                <div key={pso.code} className="text-xs space-y-0.5">
                                  <span className="font-semibold text-primary font-mono">
                                    {pso.code}
                                  </span>
                                  <p className="text-muted-foreground leading-relaxed">
                                    {pso.text}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </section>
                      </>
                    ) : lab.id === "artificial-intelligence" ? (
                      <section className="space-y-6">
                        <div className="pb-3 border-b border-border">
                          <h2 className="text-xl font-bold text-foreground font-heading">
                            Laboratory Objectives
                          </h2>
                        </div>

                        <div className="space-y-3 text-sm text-foreground/90 leading-relaxed">
                          <p>The key objectives of the Artificial Intelligence I Virtual Lab are:</p>
                          <ol className="list-decimal pl-5 space-y-2.5">
                            <li className="pl-1">
                              To provide students with hands-on experience in foundational and advanced AI concepts such as search algorithms, Bayesian networks, and reinforcement learning.
                            </li>
                            <li className="pl-1">
                              To enhance comprehension of AI methodologies through interactive simulations that allow for visualization, experimentation, and exploration of various algorithms.
                            </li>
                            <li className="pl-1">
                              To align with AI curricula in academic institutions, supporting learning objectives and augmenting theoretical understanding with practical applications.
                            </li>
                          </ol>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-border">
                          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                            Interactive Laboratory Modules (8 Experiments)
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-md bg-card border border-border space-y-1">
                              <h4 className="font-semibold text-xs text-foreground">
                                Reinforcement Learning &amp; MDPs
                              </h4>
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                Formulate Markov Decision Processes, simulate dynamic programming through Policy Iteration and Value Iteration, and explore model-free Q-Learning in Gridworld.
                              </p>
                            </div>
                            <div className="p-4 rounded-md bg-card border border-border space-y-1">
                              <h4 className="font-semibold text-xs text-foreground">
                                Uninformed &amp; Heuristic Search
                              </h4>
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                Evaluate Depth First Search (DFS), Greedy Best-First Search, state space exploration, path costs, and completeness criteria.
                              </p>
                            </div>
                            <div className="p-4 rounded-md bg-card border border-border space-y-1">
                              <h4 className="font-semibold text-xs text-foreground">
                                Adversarial Game Search
                              </h4>
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                Implement Minimax game-tree search for zero-sum turn-based games, utility evaluation functions, and optimal decision making.
                              </p>
                            </div>
                            <div className="p-4 rounded-md bg-card border border-border space-y-1">
                              <h4 className="font-semibold text-xs text-foreground">
                                Probabilistic Reasoning
                              </h4>
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                Construct Directed Acyclic Graphs (DAGs) for Bayesian Networks, assign Conditional Probability Tables (CPTs), and perform exact inference.
                              </p>
                            </div>
                          </div>
                        </div>
                      </section>
                    ) : (
                      <section className="space-y-4">
                        <div className="pb-3 border-b border-border">
                          <h2 className="text-xl font-bold text-foreground font-heading">
                            Key Learning Outcomes
                          </h2>
                        </div>
                        <ol className="list-decimal pl-5 space-y-3 text-sm text-foreground/90 leading-relaxed">
                          <li>
                            <strong>Mastering Core Algorithmic Techniques &amp; Dynamic Execution:</strong> Explore fundamental concepts, data structures, and state transitions to design high-performance computational models.
                          </li>
                          <li>
                            <strong>Optimizing Computational Complexity &amp; Resource Efficiency:</strong> Analyse best, average, and worst-case time/space asymptotic bounds to evaluate memory efficiency and runtime throughput.
                          </li>
                          <li>
                            <strong>Ensuring System Integrity &amp; Memory Safety:</strong> Understand invariant maintenance, buffer boundary safety, and algorithmic stability across edge cases and pipeline stages.
                          </li>
                        </ol>
                      </section>
                    )}
                  </div>
                )}

                {/* TAB: TARGET AUDIENCE */}
                {activeTab === "target-audience" && (
                  <section className="space-y-6">
                    <div className="pb-3 border-b border-border">
                      <h2 className="text-xl font-bold text-foreground font-heading">
                        Target Audience
                      </h2>
                    </div>

                    <div className="space-y-3 text-sm text-foreground">
                      {lab.id === "artificial-intelligence" ? (
                        <ul className="list-disc pl-5 space-y-2.5">
                          <li>
                            <strong>UG:</strong> 2nd and 3rd year students of Computer Science and Engineering, Artificial Intelligence and Data Science, Information Technology.
                          </li>
                          <li>
                            <strong>PG:</strong> M.Tech / M.S / Ph.D in Computer Science, Artificial Intelligence, and Data Science.
                          </li>
                        </ul>
                      ) : (
                        <ul className="list-disc pl-5 space-y-2.5">
                          <li>
                            <strong>UG:</strong> 3rd Year and 4th Year Engineering Students
                          </li>
                          <li>
                            <strong>PG:</strong> Graduate Students
                          </li>
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-border space-y-4">
                      <p className="text-sm text-muted-foreground">
                        The {lab.name} curriculum, algorithmic visualizations, and interactive sandboxes are designed for:
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-md bg-card border border-border space-y-1">
                          <h3 className="text-sm font-semibold text-foreground">
                            Undergraduate Students
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            B.E. / B.Tech students in Artificial Intelligence &amp; Data Science taking autonomous core laboratory courses.
                          </p>
                        </div>

                        <div className="p-4 rounded-md bg-card border border-border space-y-1">
                          <h3 className="text-sm font-semibold text-foreground">
                            Postgraduate &amp; Research Scholars
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            M.E. / M.Tech and Ph.D. scholars requiring foundational computational simulation models, asymptotic complexity benchmarking, and data structures analysis.
                          </p>
                        </div>

                        <div className="p-4 rounded-md bg-card border border-border space-y-1">
                          <h3 className="text-sm font-semibold text-foreground">
                            Competitive Coders &amp; GATE Aspirants
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            Learners preparing for GATE CSE/DA, Technical Certifications, LeetCode / HackerRank technical interview rounds, and university evaluations.
                          </p>
                        </div>

                        <div className="p-4 rounded-md bg-card border border-border space-y-1">
                          <h3 className="text-sm font-semibold text-foreground">
                            Faculty Educators &amp; Instructors
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            Academic faculty seeking classroom demonstration tools, live call stack visualizations, interactive algorithm walkthroughs, and automated rubric assessments.
                          </p>
                        </div>
                      </div>
                    </div>
                  </section>
                )}

                {/* TAB 4: LIST OF EXPERIMENTS (Plain Hairline Table) */}
                {activeTab === "experiments" && (
                  <div className="space-y-6">
                    {lab.id === "ai-machine-learning" && <MLPrerequisitesTrack />}

                    <section className="space-y-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-border">
                        <div>
                          <h2 className="text-xl font-bold text-foreground font-heading">
                            List of Experiments
                          </h2>
                          <p className="text-xs font-mono text-muted-foreground mt-0.5">
                            {experiments.length} Interactive Laboratory Exercises
                          </p>
                        </div>
                        <span className="text-xs font-mono text-muted-foreground">
                          {LAB_ROADMAPS_DATA[lab.id]?.badge || "Engineering Sandbox"}
                        </span>
                      </div>

                      <div className="overflow-x-auto border border-border rounded-md bg-card">
                        <table className="w-full text-left text-sm border-collapse">
                          <thead>
                            <tr className="bg-muted/40 border-b border-border text-muted-foreground font-mono uppercase text-[11px]">
                              <th className="p-3 w-14 font-semibold">#</th>
                              <th className="p-3 font-semibold">Experiment</th>
                              <th className="p-3 w-48 font-semibold text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border">
                            {experiments.map((exp, idx) => (
                              <tr key={exp.id} className="hover:bg-muted/25 transition-colors">
                                <td className="p-3 font-mono text-xs text-primary font-semibold align-middle">
                                  {String(idx + 1).padStart(2, "0")}
                                </td>
                                <td className="p-3 align-middle">
                                  <Link
                                    href={`/experiments/${exp.slug}`}
                                    className="font-medium text-foreground hover:text-primary hover:underline underline-offset-4 block transition-colors"
                                  >
                                    {exp.title}
                                  </Link>
                                </td>
                                <td className="p-3 align-middle">
                                  <div className="flex items-center justify-end gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => {
                                        setSelectedQuizExpId(exp.id);
                                        setActiveTab("quizzes");
                                      }}
                                      className="text-xs h-7 px-2.5 font-medium border-border text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer rounded-md"
                                    >
                                      Quiz
                                    </Button>
                                    <Button
                                      asChild
                                      size="sm"
                                      className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs h-7 px-3 font-medium rounded-md"
                                    >
                                      <Link href={`/experiments/${exp.slug}`}>
                                        Start
                                      </Link>
                                    </Button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  </div>
                )}

                {/* TAB: EVALUATION RUBRIC & SYSTEM SPECIFICATIONS */}
                {activeTab === "manual-specs" && (
                  <div className="space-y-8">
                    {manual ? (
                      <>
                        {/* Continuous Assessment Rubric */}
                        <section className="space-y-4">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-border">
                            <div>
                              <h2 className="text-xl font-bold text-foreground font-heading">
                                Continuous Assessment Rubric
                              </h2>
                              <p className="text-xs text-muted-foreground mt-0.5">
                                Official evaluation criteria defined in the laboratory manual for continuous internal assessment (CIA).
                              </p>
                            </div>
                            <span className="text-xs font-mono font-semibold text-primary">
                              Total: {manual.marksRubric.total} Marks
                            </span>
                          </div>

                          {/* 3 Core Metrics Strip */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 border border-border rounded-md divide-y sm:divide-y-0 sm:divide-x divide-border bg-card">
                            <div className="p-4 space-y-1">
                              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                                Performance / Execution
                              </span>
                              <div className="text-2xl font-bold font-mono text-primary">
                                {manual.marksRubric.performance}
                              </div>
                              <span className="text-xs text-muted-foreground block">
                                Algorithm logic, syntax &amp; test run
                              </span>
                            </div>

                            <div className="p-4 space-y-1">
                              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                                Viva-Voce
                              </span>
                              <div className="text-2xl font-bold font-mono text-primary">
                                {manual.marksRubric.viva}
                              </div>
                              <span className="text-xs text-muted-foreground block">
                                Theoretical rationale &amp; complexity
                              </span>
                            </div>

                            <div className="p-4 space-y-1">
                              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                                Lab Record / Observation
                              </span>
                              <div className="text-2xl font-bold font-mono text-primary">
                                {manual.marksRubric.record}
                              </div>
                              <span className="text-xs text-muted-foreground block">
                                Documentation &amp; verification
                              </span>
                            </div>
                          </div>

                          {/* Plain Hairline Rubric Table */}
                          <div className="overflow-x-auto border border-border rounded-md bg-card">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="bg-muted/40 text-muted-foreground uppercase font-mono text-[11px] border-b border-border">
                                  <th className="p-3 font-semibold">Evaluation Component</th>
                                  <th className="p-3 w-28 text-center font-semibold">Marks</th>
                                  <th className="p-3 font-semibold">Assessment Criteria &amp; Deliverables</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-border">
                                {manual.marksRubric.breakdown.map((row, idx) => (
                                  <tr key={idx} className="hover:bg-muted/25 transition-colors">
                                    <td className="p-3 font-medium text-foreground">
                                      {row.component}
                                    </td>
                                    <td className="p-3 text-center font-mono font-semibold text-foreground">
                                      {row.marks}
                                    </td>
                                    <td className="p-3 text-muted-foreground">
                                      {row.description}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </section>

                        {/* Hardware & Software Requirements */}
                        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="p-5 rounded-md border border-border bg-card space-y-3">
                            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground pb-2 border-b border-border">
                              Hardware Requirements
                            </h3>
                            <ul className="list-disc pl-4 space-y-1.5 text-xs text-muted-foreground">
                              {manual.systemRequirements.hardware.map((hw, i) => (
                                <li key={i}>{hw}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="p-5 rounded-md border border-border bg-card space-y-3">
                            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground pb-2 border-b border-border">
                              Software &amp; Tool Environment
                            </h3>
                            <ul className="list-disc pl-4 space-y-1.5 text-xs text-muted-foreground">
                              {manual.systemRequirements.software.map((sw, i) => (
                                <li key={i}>{sw}</li>
                              ))}
                            </ul>
                          </div>
                        </section>

                        {/* Student Lab Guidelines */}
                        <section className="p-5 rounded-md border border-border bg-card space-y-3">
                          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground pb-2 border-b border-border">
                            Laboratory Guidelines &amp; Student Code of Conduct
                          </h3>
                          <ol className="list-decimal pl-5 space-y-2 text-xs text-foreground/90">
                            {manual.guidelines.map((g, i) => (
                              <li key={i} className="leading-relaxed pl-1">
                                {g}
                              </li>
                            ))}
                          </ol>
                        </section>

                        {/* Official Lab Manual Experiments Record */}
                        {manual.manualExperiments && manual.manualExperiments.length > 0 && (
                          <LabManualExperimentsBrowser
                            experiments={manual.manualExperiments}
                            courseCode={manual.courseCode}
                            courseTitle={manual.courseTitle}
                          />
                        )}
                      </>
                    ) : (
                      <p className="text-sm text-muted-foreground">Specifications data loading...</p>
                    )}
                  </div>
                )}

                {/* TAB: INDUSTRIAL CASE STUDY */}
                {activeTab === "case-study" && (
                  <div className="space-y-6">
                    {manual ? (
                      <>
                        <div className="pb-4 border-b border-border space-y-1.5">
                          <p className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                            {manual.caseStudy.domain} · {manual.courseCode} Capstone Manual
                          </p>
                          <h2 className="text-xl font-bold text-foreground font-heading">
                            {manual.caseStudy.title}
                          </h2>
                          <p className="text-xs text-muted-foreground">
                            Real-world industry application extracted from the autonomous curriculum manual.
                          </p>
                        </div>

                        <section className="space-y-4">
                          <h3 className="text-sm font-semibold text-foreground font-heading">
                            Problem Scenario &amp; System Specifications
                          </h3>
                          <p className="text-sm leading-relaxed text-foreground/90">
                            {manual.caseStudy.scenario}
                          </p>

                          <div className="p-4 rounded-md border border-border bg-card space-y-2">
                            <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-foreground">
                              Key Architecture &amp; Implementation Highlights
                            </h4>
                            <ul className="list-disc pl-4 space-y-1.5 text-xs text-muted-foreground">
                              {manual.caseStudy.architectureHighlights.map((hl, i) => (
                                <li key={i}>{hl}</li>
                              ))}
                            </ul>
                          </div>
                        </section>

                        {manual.caseStudy.codeSnippet && (
                          <div className="space-y-4">
                            <div className="border border-border bg-neutral-950 text-neutral-100 rounded-md overflow-hidden font-mono">
                              <div className="py-2.5 px-4 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between text-xs text-neutral-300">
                                <span>Implementation Script / Schema DDL</span>
                                <span className="text-[11px] text-neutral-400">Verified Code</span>
                              </div>
                              <div className="p-4 text-[13px] overflow-x-auto leading-6">
                                <pre>
                                  <code>{manual.caseStudy.codeSnippet}</code>
                                </pre>
                              </div>
                            </div>

                            {manual.caseStudy.outputSnippet && (
                              <div className="border border-border bg-neutral-950 text-neutral-200 rounded-md overflow-hidden font-mono">
                                <div className="py-2.5 px-4 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between text-xs text-neutral-300">
                                  <span className="inline-flex items-center gap-1.5">
                                    <Terminal className="h-3.5 w-3.5" />
                                    Execution Console Output
                                  </span>
                                  <span className="text-[11px] text-neutral-400">Exit Code 0</span>
                                </div>
                                <div className="p-4 text-[13px] overflow-x-auto leading-relaxed">
                                  <pre>
                                    <code>{manual.caseStudy.outputSnippet}</code>
                                  </pre>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {manual.caseStudy.analysisConclusion && (
                          <div className="p-4 bg-muted/30 border border-border rounded-md space-y-1.5">
                            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
                              Engineering Takeaway &amp; Cost/Performance Trade-Off
                            </h4>
                            <p className="text-xs text-foreground/90 leading-relaxed">
                              {manual.caseStudy.analysisConclusion}
                            </p>
                          </div>
                        )}
                      </>
                    ) : (
                      <p className="text-sm text-muted-foreground">Case study data loading...</p>
                    )}
                  </div>
                )}

                {/* TAB 5: QUIZZES */}
                {activeTab === "quizzes" && (() => {
                  const currentQuizExp =
                    experiments.find((e) => e.id === selectedQuizExpId) || experiments[0];
                  const activeQuiz = currentQuizExp
                    ? QUIZZES_DATA[currentQuizExp.quizId] ||
                      getQuizForExperiment(currentQuizExp.id, currentQuizExp.title)
                    : Object.values(QUIZZES_DATA)[0];

                  return (
                    <section className="space-y-6">
                      <div className="pb-4 border-b border-border space-y-1">
                        <p className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                          {lab.id === "c-programming"
                            ? "Weekly Evaluation Assessment"
                            : "5-Question Assessment"}{" "}
                          · Passing: 80% (4/5)
                        </p>
                        <h2 className="text-xl font-bold text-foreground font-heading">
                          Self-Assessment Evaluation Tests
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          Select an assessment below to test your conceptual mastery with instant scoring synced to your student profile.
                        </p>
                      </div>

                      {/* Experiment Selector */}
                      <div className="space-y-2">
                        <label className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground block">
                          Select Assessment ({experiments.length} Available)
                        </label>
                        <div className="flex flex-wrap gap-1.5 max-h-44 overflow-y-auto pr-1">
                          {experiments.map((exp, idx) => {
                            const isSelected =
                              (selectedQuizExpId || experiments[0]?.id) === exp.id;
                            return (
                              <button
                                key={exp.id}
                                type="button"
                                onClick={() => setSelectedQuizExpId(exp.id)}
                                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors border flex items-center gap-1.5 cursor-pointer ${
                                  isSelected
                                    ? "bg-primary text-primary-foreground border-primary"
                                    : "bg-card hover:bg-muted/60 text-muted-foreground hover:text-foreground border-border"
                                }`}
                              >
                                <span className="font-mono text-[11px] opacity-80">
                                  {lab.id === "c-programming" ? `W${idx + 1}` : `E${idx + 1}`}
                                </span>
                                <span>{exp.title}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {activeQuiz ? (
                        <div className="pt-2">
                          <QuizEngine key={activeQuiz.id} quiz={activeQuiz} />
                        </div>
                      ) : (
                        <div className="p-8 text-center text-sm text-muted-foreground bg-muted/20 rounded-md border border-border">
                          Select an assessment above to launch its evaluation quiz.
                        </div>
                      )}
                    </section>
                  );
                })()}

                {/* TAB 6: COURSE ALIGNMENT */}
                {activeTab === "course-alignment" && (
                  <div className="space-y-6">
                    {lab.id === "artificial-intelligence" ? (
                      <section className="space-y-4">
                        <div className="pb-3 border-b border-border">
                          <h2 className="text-xl font-bold text-foreground font-heading">
                            University Course Alignment
                          </h2>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          The syllabi of this lab aligns to the following university courses:
                        </p>
                        <div className="border border-border rounded-md divide-y divide-border bg-card">
                          <div className="p-4 flex items-start gap-3">
                            <span className="font-mono text-xs text-muted-foreground pt-0.5">01</span>
                            <div>
                              <h3 className="text-sm font-semibold text-foreground">
                                Pondicherry University
                              </h3>
                              <p className="text-xs text-muted-foreground">
                                Course: Artificial Intelligence (Computer Science &amp; Engineering)
                              </p>
                            </div>
                          </div>
                          <div className="p-4 flex items-start gap-3">
                            <span className="font-mono text-xs text-muted-foreground pt-0.5">02</span>
                            <div>
                              <h3 className="text-sm font-semibold text-foreground">
                                Jawaharlal Nehru Technological University (JNTU)
                              </h3>
                              <p className="text-xs text-muted-foreground">
                                Course: Artificial Intelligence (B.Tech CSE / IT)
                              </p>
                            </div>
                          </div>
                          <div className="p-4 flex items-start gap-3">
                            <span className="font-mono text-xs text-muted-foreground pt-0.5">03</span>
                            <div>
                              <h3 className="text-sm font-semibold text-foreground">
                                Malla Reddy College of Engineering and Technology (MRCET)
                              </h3>
                              <p className="text-xs text-muted-foreground">
                                Course: Artificial Intelligence Laboratory
                              </p>
                            </div>
                          </div>
                          <div className="p-4 flex items-start gap-3">
                            <span className="font-mono text-xs text-muted-foreground pt-0.5">04</span>
                            <div>
                              <h3 className="text-sm font-semibold text-foreground">
                                Anna University / V.S.B. Engineering College
                              </h3>
                              <p className="text-xs text-muted-foreground">
                                Course: Artificial Intelligence and Machine Learning Laboratory (B.Tech AI&amp;DS, Regulation 2021/2023)
                              </p>
                            </div>
                          </div>
                        </div>
                      </section>
                    ) : (
                      <section className="space-y-4">
                        <div className="pb-3 border-b border-border">
                          <h2 className="text-xl font-bold text-foreground font-heading">
                            University Course Alignment
                          </h2>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          The syllabi of this lab aligns to the following course in the AICTE / Anna University model curriculum:
                        </p>
                        <ol className="list-decimal pl-5 space-y-2 text-sm text-foreground/90">
                          <li>
                            <strong>{manual ? manual.courseTitle : lab.name}</strong> (
                            {manual ? manual.courseCode : lab.code || "PEC-CS-SXXX"}) is a mandatory laboratory practical course in{" "}
                            {manual ? manual.department : "Artificial Intelligence and Data Science"}.
                          </li>
                          <li>
                            <strong>{manual ? manual.institution : "V.S.B. Engineering College"}</strong>{" "}
                            autonomous curriculum under{" "}
                            {manual ? manual.regulation : "Anna University Regulation 2021/2023"}.
                          </li>
                          <li>
                            <strong>Academic Session:</strong>{" "}
                            {manual ? manual.academicYear : "Academic Practical Curriculum"} mapped with Bloom&apos;s Taxonomy levels K3, K4, and K6.
                          </li>
                        </ol>
                      </section>
                    )}

                    <CourseAlignmentCard />
                  </div>
                )}

                {/* TAB 7: RESOURCES & TUTORIALS */}
                {activeTab === "resources" && (
                  <section className="space-y-6">
                    <div className="pb-4 border-b border-border flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                          In-App Study Material · GeeksforGeeks · W3Schools
                        </p>
                        <h2 className="text-xl font-bold text-foreground font-heading">
                          Handbooks &amp; Interactive Tutorials
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          Select any study guide below to open it inside the in-app reader.
                        </p>
                      </div>

                      {/* Clean Underline/Segmented Filter */}
                      <div className="flex items-center gap-1 border border-border rounded-md p-0.5 bg-muted/40 shrink-0 self-start sm:self-end">
                        <button
                          type="button"
                          onClick={() => setResourceSourceFilter("ALL")}
                          className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                            resourceSourceFilter === "ALL"
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          All ({lab.resources?.length || 0})
                        </button>
                        <button
                          type="button"
                          onClick={() => setResourceSourceFilter("GeeksforGeeks")}
                          className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                            resourceSourceFilter === "GeeksforGeeks"
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          GeeksforGeeks
                        </button>
                        <button
                          type="button"
                          onClick={() => setResourceSourceFilter("W3Schools")}
                          className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                            resourceSourceFilter === "W3Schools"
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          W3Schools
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(lab.resources || [])
                        .filter(
                          (res) =>
                            resourceSourceFilter === "ALL" || res.source === resourceSourceFilter
                        )
                        .map((res, rIdx) => {
                          const isGfg = res.source === "GeeksforGeeks";
                          const isOfficial = res.source === "Official Docs";

                          const resourceItem: ResourceItem = {
                            id: res.materialId || res.url.replace("/resources/", ""),
                            subject: lab.name,
                            title: res.title,
                            unit: "All",
                            type: "Lab Material",
                            provider: res.source,
                            format: "Web Guide",
                            fileUrl: res.url,
                            description: res.description,
                            tags: [res.category, res.source],
                          };

                          return (
                            <button
                              key={rIdx}
                              type="button"
                              onClick={() => setSelectedMaterialResource(resourceItem)}
                              className="group w-full text-left p-4 rounded-md bg-card hover:border-primary/40 border border-border transition-colors flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                            >
                              <div className="space-y-2 w-full">
                                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-muted-foreground">
                                  <span className="font-semibold text-primary">
                                    {isOfficial
                                      ? "Official Manual"
                                      : isGfg
                                      ? "GeeksforGeeks"
                                      : "W3Schools"}
                                  </span>
                                  <span>{res.category}</span>
                                </div>

                                <h3 className="text-sm font-semibold text-foreground group-hover:text-primary group-hover:underline underline-offset-4 leading-snug transition-colors">
                                  {res.title}
                                </h3>

                                <p className="text-xs text-muted-foreground leading-relaxed">
                                  {res.description}
                                </p>
                              </div>

                              <div className="pt-3 mt-3 w-full border-t border-border flex items-center justify-between text-xs text-muted-foreground group-hover:text-primary transition-colors">
                                <span>Open In-App Reader</span>
                                <ChevronRight className="h-3.5 w-3.5" />
                              </div>
                            </button>
                          );
                        })}
                    </div>

                    {/* Quick Openers Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-border">
                      <button
                        type="button"
                        onClick={() => {
                          const gfgRes =
                            (lab.resources || []).find((r) => r.source === "GeeksforGeeks") ||
                            lab.resources?.[0];
                          if (gfgRes) {
                            setSelectedMaterialResource({
                              id: gfgRes.materialId || gfgRes.url.replace("/resources/", ""),
                              subject: lab.name,
                              title: gfgRes.title,
                              unit: "All",
                              type: "Lab Material",
                              provider: "GeeksforGeeks",
                              format: "Web Guide",
                              fileUrl: gfgRes.url,
                              description: gfgRes.description,
                              tags: [gfgRes.category, "GeeksforGeeks"],
                            });
                          } else {
                            setSelectedMaterialResource({
                              id: `${lab.id}-gfg-guide`,
                              subject: lab.name,
                              title: `${lab.name} — GeeksforGeeks Study Guide`,
                              unit: "All",
                              type: "Lab Material",
                              provider: "GeeksforGeeks",
                              format: "Web Guide",
                              fileUrl: "",
                              description: lab.shortDesc || lab.description,
                              tags: [lab.shortTitle, "GeeksforGeeks"],
                            });
                          }
                        }}
                        className="p-4 rounded-md bg-card hover:border-primary/40 border border-border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                      >
                        <div className="space-y-0.5">
                          <span className="text-xs font-mono font-semibold text-primary block">
                            GeeksforGeeks Guides
                          </span>
                          <p className="text-[11px] text-muted-foreground">
                            Theory, algorithms, code &amp; viva Q&amp;A
                          </p>
                        </div>
                        <span className="text-xs font-medium text-foreground px-2.5 py-1 rounded-md border border-border shrink-0">
                          Read
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const w3Res =
                            (lab.resources || []).find((r) => r.source === "W3Schools") ||
                            lab.resources?.[0];
                          if (w3Res) {
                            setSelectedMaterialResource({
                              id: w3Res.materialId || w3Res.url.replace("/resources/", ""),
                              subject: lab.name,
                              title: w3Res.title,
                              unit: "All",
                              type: "Lab Material",
                              provider: "W3Schools",
                              format: "Interactive Tutorial",
                              fileUrl: w3Res.url,
                              description: w3Res.description,
                              tags: [w3Res.category, "W3Schools"],
                            });
                          } else {
                            setSelectedMaterialResource({
                              id: `${lab.id}-w3schools-guide`,
                              subject: lab.name,
                              title: `${lab.name} — W3Schools Syntax & Lab Guide`,
                              unit: "All",
                              type: "Lab Material",
                              provider: "W3Schools",
                              format: "Interactive Tutorial",
                              fileUrl: "",
                              description: lab.shortDesc || lab.description,
                              tags: [lab.shortTitle, "W3Schools"],
                            });
                          }
                        }}
                        className="p-4 rounded-md bg-card hover:border-primary/40 border border-border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                      >
                        <div className="space-y-0.5">
                          <span className="text-xs font-mono font-semibold text-primary block">
                            W3Schools Guides
                          </span>
                          <p className="text-[11px] text-muted-foreground">
                            Interactive syntax cheatsheets &amp; tips
                          </p>
                        </div>
                        <span className="text-xs font-medium text-foreground px-2.5 py-1 rounded-md border border-border shrink-0">
                          Read
                        </span>
                      </button>

                      <div className="p-4 rounded-md bg-card border border-border flex items-center justify-between gap-3 sm:col-span-2 lg:col-span-1">
                        <div className="space-y-0.5">
                          <span className="text-xs font-mono font-semibold text-primary block">
                            Resource Vault
                          </span>
                          <p className="text-[11px] text-muted-foreground">
                            All academic lab materials &amp; guides
                          </p>
                        </div>
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="text-xs h-7 px-2.5 border-border hover:bg-muted font-medium shrink-0 rounded-md"
                        >
                          <Link href="/resources">Open Vault</Link>
                        </Button>
                      </div>
                    </div>
                  </section>
                )}

                {/* TAB 8: FEEDBACK */}
                {activeTab === "feedback" && (
                  <section className="space-y-6 max-w-2xl">
                    <div className="pb-3 border-b border-border">
                      <h2 className="text-xl font-bold text-foreground font-heading">
                        Laboratory Feedback
                      </h2>
                    </div>

                    <div className="space-y-4 text-sm leading-relaxed text-foreground">
                      <p className="font-medium">Dear Student,</p>
                      <p className="text-muted-foreground leading-relaxed">
                        Thanks for using Virtual Labs. Your opinion is valuable to us. To help us improve, we&apos;d like to ask you a few questions about your experience. It will only take 3 minutes and your answers will help us make Virtual Labs better for you and other users.
                      </p>

                      <div>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsShareModalOpen(true)}
                          className="h-8 px-4 text-xs font-medium rounded-md border-border text-foreground hover:bg-muted cursor-pointer"
                        >
                          Share Your Experience
                        </Button>
                      </div>

                      <div className="pt-2 space-y-0.5 text-sm">
                        <p className="text-muted-foreground">Thanks for your time,</p>
                        <p className="font-semibold text-foreground">The Virtual Labs Team</p>
                      </div>
                    </div>

                    <Dialog open={isShareModalOpen} onOpenChange={setIsShareModalOpen}>
                      <DialogContent className="max-w-md rounded-md p-6 border-border bg-background">
                        <DialogHeader>
                          <DialogTitle className="text-base font-semibold font-heading text-foreground">
                            Share Your Experience
                          </DialogTitle>
                          <DialogDescription className="text-xs text-muted-foreground">
                            Help us improve Virtual Labs for all students and faculty.
                          </DialogDescription>
                        </DialogHeader>

                        {feedbackSent ? (
                          <div className="py-6 text-center space-y-2 text-foreground">
                            <CheckCircle2 className="h-8 w-8 mx-auto text-primary" />
                            <p className="font-medium text-sm">Thank you for your feedback.</p>
                            <p className="text-xs text-muted-foreground">— The Virtual Labs Team</p>
                          </div>
                        ) : (
                          <form onSubmit={handleSendFeedback} className="space-y-4 pt-2">
                            <div className="space-y-1.5">
                              <span className="text-xs font-medium block text-foreground">
                                Laboratory Rating (1 – 5)
                              </span>
                              <div
                                role="group"
                                aria-label="Laboratory rating from 1 to 5"
                                className="flex items-center gap-1.5"
                              >
                                {[1, 2, 3, 4, 5].map((s) => (
                                  <button
                                    key={s}
                                    type="button"
                                    aria-label={`Rate ${s} out of 5`}
                                    aria-pressed={s === feedbackRating}
                                    onClick={() => setFeedbackRating(s)}
                                    className={`h-8 w-8 rounded-md text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                                      s === feedbackRating
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "bg-card hover:bg-muted text-muted-foreground border-border"
                                    }`}
                                  >
                                    {s}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <label
                                htmlFor="lab-feedback-textarea"
                                className="text-xs font-medium text-foreground"
                              >
                                Your Review &amp; Suggestions
                              </label>
                              <Textarea
                                id="lab-feedback-textarea"
                                value={feedbackText}
                                onChange={(e) => setFeedbackText(e.target.value)}
                                placeholder="Type your feedback here regarding simulations or curriculum preparation..."
                                rows={4}
                                className="text-xs rounded-md border-border"
                                required
                              />
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="rounded-md px-3.5 text-xs border-border cursor-pointer"
                                onClick={() => setIsShareModalOpen(false)}
                              >
                                Cancel
                              </Button>
                              <Button
                                type="submit"
                                size="sm"
                                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-medium gap-1.5 rounded-md px-3.5 cursor-pointer"
                              >
                                <Send className="h-3.5 w-3.5" /> Submit Experience
                              </Button>
                            </div>
                          </form>
                        )}
                      </DialogContent>
                    </Dialog>
                  </section>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* In-Lab Full Material Reader Modal */}
      <MaterialReaderDialog
        isOpen={!!selectedMaterialResource}
        onClose={() => setSelectedMaterialResource(null)}
        resource={selectedMaterialResource}
      />

      <Footer />
    </div>
  );
}
