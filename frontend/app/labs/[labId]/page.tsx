"use client";

import React, { useState, use } from "react";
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
import { QUIZZES_DATA, Quiz, getQuizForExperiment } from "@/data/quizzes";
import { MaterialReaderDialog } from "@/components/resources/material-reader-dialog";
import { ResourceItem } from "@/data/resources";
import { LAB_MANUALS_DATA, INSTITUTION_VISION_MISSION } from "@/data/lab-manuals-data";
import { LabManualExperimentsBrowser } from "@/components/vlab/lab-manual-experiments-browser";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  FlaskConical,
  PlayCircle,
  CheckCircle2,
  Users,
  Target,
  ArrowRight,
  BookOpen,
  Send,
  GraduationCap,
  Trophy,
  Award,
  HelpCircle,
  FileQuestion,
  ChevronRight,
  Code2,
  BrainCircuit,
  Database,
  Network,
  Video,
  ExternalLink,
  ListTree,
  Sparkles,
  Calendar,
  Clock,
  CheckSquare,
  Terminal,
  Cpu,
  Layers,
  Flame,
  ShieldCheck,
  Star,
  MessageSquare,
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

  const handleSelectTamilTimestamp = (seconds: number, idx: number, item?: VideoTimestamp) => {
    setTamilVideoTime(seconds);
    setActiveTamilTimestampIdx(idx);
    if (item?.embedUrl) {
      setSelectedTamilVideoUrl(item.embedUrl);
    }
  };

  const handleSelectEnglishTimestamp = (seconds: number, idx: number, item?: VideoTimestamp) => {
    setEnglishVideoTime(seconds);
    setActiveEnglishTimestampIdx(idx);
    if (item?.embedUrl) {
      setSelectedEnglishVideoUrl(item.embedUrl);
    }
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
        "Input/output statements (printf, scanf)"
      ],
      programs: [
        "Hello World",
        "Simple calculator",
        "Temperature conversion (Celsius to Fahrenheit)",
        "Area and perimeter calculation (Circle & Rectangle)"
      ],
      examFocus: [
        "Learn basic syntax & tokenization",
        "Practice data type sizing questions",
        "Solve 25 Week-1 MCQs"
      ],
      aidsConnection: "Why C? Understanding memory management, building the foundation for high-performance computing, and understanding tensor computation backends used in AI libraries."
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
        "Switch statement & jump tables"
      ],
      programs: [
        "Largest of three numbers",
        "Student grade calculation",
        "Simple menu-driven program",
        "Electricity bill calculation (Tiered tariff)"
      ],
      examFocus: [
        "Output prediction questions on pre/post increment",
        "Operator precedence & associativity problems",
        "25 MCQ + 5 Programming Questions"
      ],
      aidsConnection: "Decision trees, threshold classification models, and conditional inference logic directly mirror nested conditional structures."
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
        "Break and continue control statements"
      ],
      programs: [
        "Factorial calculation",
        "Prime number checking in O(sqrt(n))",
        "Fibonacci series generation",
        "Pattern printing (Star pyramid)",
        "Number reverse"
      ],
      examFocus: [
        "Loop execution tracing & step verification",
        "Infinite loop identification",
        "Nested loop output analysis"
      ],
      miniTask: "Student Mark Analysis Program: Calculate class average, highest score, lowest score, and pass/fail distribution.",
      aidsConnection: "Gradient descent optimization loops, epoch training cycles, and matrix batch aggregation pipelines run on loop constructs."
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
        "Recursive functions & call stack mechanics"
      ],
      programs: [
        "Calculator using functions",
        "Factorial using recursion",
        "Fibonacci using recursion",
        "Greatest Common Divisor (GCD) using Euclidean Algorithm"
      ],
      examFocus: [
        "Pass by value copying behavior",
        "Local vs global vs static variable state persistence",
        "30 Autonomous MCQs & Recursion stack tracing"
      ],
      aidsConnection: "Divide-and-conquer machine learning algorithms (Decision Tree splitting, MergeSort, Fast Fourier Transform) and recursive AST parsers."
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
        "Relationship between arrays and pointers *(a+i)"
      ],
      programs: [
        "Linear search & Binary search",
        "Bubble sorting / Selection sorting",
        "Matrix addition & Transpose",
        "Matrix multiplication (2D dot products)"
      ],
      examFocus: [
        "*(a+i) address dereferencing concept",
        "Contiguous memory address calculation: Base + (i * size)",
        "Pointer increment/decrement precedence"
      ],
      aidsConnection: "Arrays and 2D matrices are the primary foundation for tensors, numerical computing, machine learning datasets, and image processing."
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
        "Formatted file I/O: fprintf(), fscanf()"
      ],
      programs: [
        "Dynamic array creation and resizing",
        "Student database file storage",
        "File-based mark persistence & retrieval"
      ],
      examFocus: [
        "Memory leaks & proper free() invocation",
        "File access modes (\"w\", \"r\", \"a\")",
        "Pointer handling & allocation validation (NULL checks)"
      ],
      aidsConnection: "Dynamic batch loading for streaming big datasets that exceed RAM, saving model weight checkpoints, and persistent training telemetry."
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
        "Insert and delete operations"
      ],
      programs: [
        "Student record using structure",
        "Employee database system",
        "Singly linked list implementation (insert, traverse, free)"
      ],
      examFocus: [
        "Structure padding & sizeof(struct) calculations",
        "Pointer arrow dereferencing ptr->member",
        "Linked list insertion and pointer boundary safety"
      ],
      aidsConnection: "Custom node representations are required for AI search graph nodes (A*, Dijkstra), decision tree branches, and sparse graph processing."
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
        "Comprehensive Exam Strategy & Problem Solving"
      ],
      programs: [
        "Comprehensive diagnostic program",
        "Previous years' examination problem solving",
        "100-Question Full Comprehensive Mock Examination"
      ],
      examFocus: [
        "Day 1–2: Revise core concepts",
        "Day 3–4: Solve previous examination questions",
        "Day 5: Full mock test (100 questions)",
        "Day 6: Analyse mistakes & diagnose weak spots",
        "Day 7: Final revision"
      ],
      aidsConnection: "Consolidates rigorous systems programming competency required for competitive coding, placement interviews, and AI engineering."
    }
  ];

  const AI_DS_MINI_PROJECTS = [
    {
      id: "proj-1",
      title: "1. Student Performance Analysis System",
      desc: "Calculates cohort averages, GPA distributions, grade ranking, and identifies students requiring academic intervention using arrays, loops, and file persistence.",
      concepts: ["Arrays", "Functions", "Structs", "File I/O"],
      highlight: "AI&DS Analytics Foundation"
    },
    {
      id: "proj-2",
      title: "2. Attendance Management System",
      desc: "Tracks daily student attendance records, computes percentage statistics, and flags shortage alerts with file-based persistence and date indexing.",
      concepts: ["2D Arrays", "Structures", "File Streams", "Conditionals"],
      highlight: "Operations Automation"
    },
    {
      id: "proj-3",
      title: "3. Simple Data Analytics Tool",
      desc: "Computes statistical metrics (mean, median, mode, variance, standard deviation, and min-max normalization) on dynamic floating-point datasets.",
      concepts: ["Pointers", "Dynamic Memory", "Math", "Sorting"],
      highlight: "Data Science Primitive"
    },
    {
      id: "proj-4",
      title: "4. Library Management System",
      desc: "Performs book catalog indexing, issue/return timestamp tracking, fine calculation, and search queries with structured records and disk persistence.",
      concepts: ["Array of Structs", "Searching", "File I/O", "Menus"],
      highlight: "Database Simulation"
    },
    {
      id: "proj-5",
      title: "5. File-based Customer Database",
      desc: "Provides CRUD operations (Create, Read, Update, Delete) on encrypted customer profile records stored permanently in binary disk files.",
      concepts: ["Binary File Streams", "malloc/free", "Structs", "Pointers"],
      highlight: "Enterprise Systems"
    },
    {
      id: "proj-6",
      title: "6. Linked List Based Task Manager",
      desc: "Implements a dynamic prioritized task scheduler with insert, delete, and priority reordering operations utilizing dynamic self-referential nodes.",
      concepts: ["Singly Linked List", "Pointers", "Dynamic Memory", "Queues"],
      highlight: "AI Scheduling Engine"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-muted/20 pt-28 sm:pt-36 pb-14">
        {/* Discipline Breadcrumbs & Rating Header Banner matching Screenshots 112419 - 112512 */}
        <LabHeaderBanner
          discipline={lab.department || "Artificial Intelligence & Data Science"}
          labName={lab.name}
          labId={lab.id}
        />

        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-6 font-sans">
          {/* Header Banner */}
          <div className="bg-card rounded-lg border border-border/80 p-6 sm:p-7 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-semibold">
                    <span>{lab.shortTitle}</span>
                    <span className="w-1.5 h-1.5 bg-primary" />
                    <span className="font-mono text-xs font-bold">{lab.code}</span>
                  </div>
                  <span className="text-xs sm:text-sm text-muted-foreground font-medium">• {lab.institute}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-primary font-heading tracking-tight">
                  {lab.name}
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium">
                  {lab.department} • <span className="text-[#ea580c] dark:text-[#f97316] font-semibold">{lab.semester}</span>
                </p>
              </div>

              {lab.id === "c-programming" && (
                <div className="flex items-center gap-2 shrink-0">
                  <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30 px-3 py-1 text-xs font-mono font-bold rounded-lg">
                    ★ 8-Week AI&amp;DS Foundation Track
                  </Badge>
                  <Button
                    size="sm"
                    onClick={() => setActiveTab("c-study-plan")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs gap-1.5 cursor-pointer rounded-lg"
                  >
                    <BookOpen className="h-4 w-4" />
                    View Study Plan
                  </Button>
                </div>
              )}
            </div>

            {/* C PROGRAMMING EXCLUSIVE: WEEKLY LEARNING PATTERN WORKFLOW RIBBON */}
            {lab.id === "c-programming" && (
              <div className="mt-6 pt-5 border-t border-border/60">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-xs font-bold uppercase tracking-wider text-foreground font-mono">
                      Weekly Learning Pattern &amp; Engineering Workflow
                    </span>
                  </div>
                  <span className="text-[11px] text-muted-foreground font-medium">
                    Continuous 7-Day Cycle for Laboratory Success
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/25 flex flex-col justify-between space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold font-mono text-primary">Mon – Wed</span>
                      <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-primary/30 text-primary rounded-md">Day 1-3</Badge>
                    </div>
                    <p className="text-xs font-bold text-foreground">Concept Learning</p>
                    <p className="text-[11px] text-muted-foreground">+ Video Lectures &amp; Notes</p>
                  </div>

                  <div className="p-3 rounded-lg bg-accent/60 border border-border flex flex-col justify-between space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold font-mono text-accent-foreground">Thursday</span>
                      <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-border text-muted-foreground rounded-md">Day 4</Badge>
                    </div>
                    <p className="text-xs font-bold text-foreground">Program Practice</p>
                    <p className="text-[11px] text-muted-foreground">Hands-on Sandbox Coding</p>
                  </div>

                  <div className="p-3 rounded-lg bg-muted/50 border border-border flex flex-col justify-between space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold font-mono text-foreground">Friday</span>
                      <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-border text-muted-foreground rounded-md">Day 5</Badge>
                    </div>
                    <p className="text-xs font-bold text-foreground">MCQ / MSQ Practice</p>
                    <p className="text-[11px] text-muted-foreground">Diagnostic Questions</p>
                  </div>

                  <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex flex-col justify-between space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold font-mono text-emerald-700 dark:text-emerald-400">Saturday</span>
                      <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-emerald-500/30 text-emerald-700 dark:text-emerald-400 rounded-md">Day 6</Badge>
                    </div>
                    <p className="text-xs font-bold text-foreground">Coding Assignment</p>
                    <p className="text-[11px] text-muted-foreground">+ Peer Discussion Circle</p>
                  </div>

                  <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25 flex flex-col justify-between space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold font-mono text-amber-700 dark:text-amber-400">Sunday</span>
                      <Badge variant="outline" className="text-[9px] px-1.5 py-0 border-amber-500/30 text-amber-700 dark:text-amber-400 rounded-md">Day 7</Badge>
                    </div>
                    <p className="text-xs font-bold text-foreground">Revision &amp; Mock Test</p>
                    <p className="text-[11px] text-muted-foreground">Weekly Evaluation Assessment</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Main Layout: If Roadmap tab, render the 3-block top row + centered compiler studio; otherwise render 2-column sidebar layout */}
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
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Left Sidebar */}
              <LabSidebar
                activeTab={activeTab}
                onTabChange={setActiveTab}
                experimentsCount={experiments.length}
                resourcesCount={lab.resources?.length || 6}
                labId={lab.id}
              />

              {/* Right Tab Content View */}
              <div className="flex-1 w-full min-w-0">
                {/* TAB: 8-WEEK STUDY PLAN (C PROGRAMMING CORE) */}
                {activeTab === "c-study-plan" && (
                  <div className="space-y-6">
                    {/* Goal & Department Alignment Card */}
                    <Card className="border border-border/80 bg-card rounded-lg shadow-xs overflow-hidden border-l-4 border-l-primary">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <Trophy className="h-5 w-5 text-amber-500" />
                            <CardTitle className="text-xl font-bold text-primary font-heading">
                              C Programming Foundation – 8 Week Study Plan
                            </CardTitle>
                          </div>
                          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 font-mono text-xs rounded-lg">
                            For AI&amp;DS Students (Engineering Level)
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4 text-sm leading-relaxed">
                        <div className="p-3.5 rounded-lg bg-primary/5 border border-primary/20">
                          <p className="font-semibold text-foreground">
                            <strong>Goal:</strong> To help AI&amp;DS students build a strong computational and algorithmic foundation required for <strong>Data Structures, AI/ML programming, competitive coding, and departmental laboratory projects</strong>.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                          <div className="p-3.5 rounded-lg bg-muted/30 border border-border space-y-1">
                            <div className="flex items-center gap-2 text-primary font-bold text-xs">
                              <BrainCircuit className="h-4 w-4" />
                              <span>Memory Management</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Understanding contiguous buffers, stack frames, and dynamic heap allocation.
                            </p>
                          </div>

                          <div className="p-3.5 rounded-lg bg-muted/30 border border-border space-y-1">
                            <div className="flex items-center gap-2 text-indigo-500 font-bold text-xs">
                              <Cpu className="h-4 w-4" />
                              <span>AI &amp; Tensor Foundation</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Low-level C/C++ foundation powering PyTorch, TensorFlow XLA, and CUDA kernels.
                            </p>
                          </div>

                          <div className="p-3.5 rounded-lg bg-muted/30 border border-border space-y-1">
                            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                              <ShieldCheck className="h-4 w-4" />
                              <span>Department Certification</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Structured 8-week path to master C fundamentals and autonomous curriculum.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* 8 Weeks Accordion & Details View */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-foreground font-heading flex items-center gap-2">
                          <ListTree className="h-5 w-5 text-primary" />
                          <span>Week-by-Week Curriculum Breakdown (Weeks 1 – 8)</span>
                        </h3>
                        <span className="text-xs text-muted-foreground font-mono">
                          Click any week to expand details
                        </span>
                      </div>

                      <div className="space-y-3">
                        {C_WEEKS_DATA.map((w) => {
                          const isExpanded = expandedWeek === w.week;

                          return (
                            <div
                              key={w.week}
                              className={`rounded-lg border transition-colors overflow-hidden ${
                                isExpanded
                                  ? "bg-card border-primary/50 shadow-xs ring-1 ring-primary/20"
                                  : "bg-card/70 border-border hover:border-border/80"
                              }`}
                            >
                              {/* Week Header Row */}
                              <button
                                type="button"
                                aria-expanded={isExpanded}
                                onClick={() => setExpandedWeek(isExpanded ? null : w.week)}
                                className="w-full p-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                              >
                                <div className="flex items-center gap-3.5 min-w-0">
                                  <div className={`flex items-center justify-center h-9 w-9 rounded-lg font-bold text-xs shrink-0 font-mono shadow-2xs ${
                                    isExpanded ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                                  }`}>
                                    W{w.week}
                                  </div>
                                  <div className="space-y-0.5 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="font-bold text-sm text-foreground">
                                        Week {w.week}: {w.title}
                                      </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate">
                                      Assessment: <span className="font-semibold text-primary">{w.assessment}</span> • {w.programs.length} Practice Programs
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2.5 shrink-0">
                                  <Badge variant="outline" className="text-[11px] font-mono hidden sm:inline-flex rounded-lg">
                                    {w.assessment}
                                  </Badge>
                                  <ChevronRight className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                                    isExpanded ? "rotate-90 text-primary" : ""
                                  }`} />
                                </div>
                              </button>

                              {/* Expanded Week Content */}
                              {isExpanded && (
                                <div className="px-5 pb-5 pt-2 border-t border-border/50 space-y-4 bg-muted/10">
                                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
                                    {/* Topics */}
                                    <div className="p-3.5 rounded-lg bg-card border border-border space-y-2">
                                      <div className="flex items-center gap-2">
                                        <CheckSquare className="h-4 w-4 text-primary" />
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground font-mono">
                                          Core Topics
                                        </h4>
                                      </div>
                                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                                        {w.topics.map((top, tIdx) => (
                                          <li key={tIdx} className="flex items-start gap-2">
                                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                                            <span className="text-foreground/90 font-medium">{top}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>

                                    {/* Programs to Practice */}
                                    <div className="p-3.5 rounded-lg bg-card border border-border space-y-2">
                                      <div className="flex items-center gap-2">
                                        <Code2 className="h-4 w-4 text-primary" />
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-foreground font-mono">
                                          Programs to Practice
                                        </h4>
                                      </div>
                                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                                        {w.programs.map((prog, pIdx) => (
                                          <li key={pIdx} className="flex items-start gap-2">
                                            <span className="text-primary font-mono font-bold">•</span>
                                            <span className="text-foreground/90 font-semibold">{prog}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>

                                  {/* Curriculum Focus & AI&DS Connection */}
                                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    {/* Focus Area */}
                                    <div className="p-3.5 rounded-lg bg-amber-500/5 border border-amber-500/20 space-y-2">
                                      <div className="flex items-center gap-2">
                                        <Award className="h-4 w-4 text-amber-500" />
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 font-mono">
                                          Curriculum Focus &amp; Evaluation
                                        </h4>
                                      </div>
                                      <ul className="space-y-1 text-xs text-muted-foreground">
                                        {w.examFocus.map((foc, fIdx) => (
                                          <li key={fIdx} className="flex items-start gap-2">
                                            <span className="text-amber-500">★</span>
                                            <span>{foc}</span>
                                          </li>
                                        ))}
                                      </ul>
                                      {w.miniTask && (
                                        <div className="mt-2 pt-2 border-t border-amber-500/20 text-xs font-medium text-foreground">
                                          <strong className="text-amber-600 dark:text-amber-400">Mini Task:</strong> {w.miniTask}
                                        </div>
                                      )}
                                    </div>

                                    {/* AI&DS Connection */}
                                    <div className="p-3.5 rounded-lg bg-primary/5 border border-primary/20 space-y-2">
                                      <div className="flex items-center gap-2">
                                        <BrainCircuit className="h-4 w-4 text-primary" />
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-primary font-mono">
                                          AI&amp;DS Engineering Connection
                                        </h4>
                                      </div>
                                      <p className="text-xs text-muted-foreground leading-relaxed">
                                        {w.aidsConnection}
                                      </p>
                                    </div>
                                  </div>

                                  {/* Action Buttons */}
                                  <div className="flex items-center justify-between pt-2 border-t border-border/50">
                                    <div className="text-xs text-muted-foreground">
                                      Assessment: <strong className="text-foreground font-mono">{w.assessment}</strong>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => {
                                          setSelectedQuizExpId(w.expId);
                                          setActiveTab("quizzes");
                                        }}
                                        className="text-xs gap-1.5 font-semibold border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 cursor-pointer rounded-lg"
                                      >
                                        <HelpCircle className="h-3.5 w-3.5" />
                                        <span>Take {w.assessment}</span>
                                      </Button>

                                      <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs gap-1.5 font-semibold cursor-pointer rounded-lg">
                                        <Link href={`/experiments/${w.slug}`}>
                                          <PlayCircle className="h-4 w-4" />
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
                    </div>

                    {/* WEEKLY EVALUATION PATTERN TABLE */}
                    <Card className="border border-border/80 bg-card rounded-lg shadow-xs p-5 sm:p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-base sm:text-lg font-bold text-primary font-heading flex items-center gap-2">
                            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                            <span>Weekly Evaluation Pattern for Students</span>
                          </CardTitle>
                          <CardDescription className="text-xs mt-0.5">
                            Weekly milestone assessments aligned directly with the autonomous curriculum schedule.
                          </CardDescription>
                        </div>
                        <Badge variant="outline" className="text-xs font-mono bg-primary/10 text-primary border-primary/20 rounded-lg">
                          8 Weekly Tests
                        </Badge>
                      </div>

                      <div className="overflow-x-auto rounded-lg border border-border">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-muted/60 border-b border-border text-muted-foreground font-mono uppercase text-[11px]">
                              <th className="p-2.5 font-bold">Week</th>
                              <th className="p-2.5 font-bold">Assessment Name</th>
                              <th className="p-2.5 font-bold">Core Topic Coverage</th>
                              <th className="p-2.5 font-bold">Questions</th>
                              <th className="p-2.5 font-bold text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border/60 text-foreground">
                            {C_WEEKS_DATA.map((w) => (
                              <tr key={w.week} className="hover:bg-muted/30 transition-colors">
                                <td className="p-2.5 font-mono font-bold text-primary">Week {w.week}</td>
                                <td className="p-2.5 font-bold">{w.assessment}</td>
                                <td className="p-2.5 text-muted-foreground">{w.title}</td>
                                <td className="p-2.5 font-mono text-muted-foreground">5 Questions</td>
                                <td className="p-2.5 text-right">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => {
                                      setSelectedQuizExpId(w.expId);
                                      setActiveTab("quizzes");
                                    }}
                                    className="text-xs py-1 h-7 font-semibold border-primary/30 text-primary hover:bg-primary/10 cursor-pointer rounded-lg"
                                  >
                                    Launch Test
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </Card>
                  </div>
                )}

              {/* TAB: AI&DS MINI PROJECTS & FACULTY CHAMPIONS */}
              {activeTab === "mini-projects" && (
                <div className="space-y-6">
                  {/* Mini Projects Showcase Card */}
                  <Card className="border border-border/80 bg-card rounded-lg shadow-xs p-5 sm:p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border/60 pb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 rounded-lg">
                            Hands-on Engineering
                          </Badge>
                          <Badge variant="outline" className="text-xs font-mono text-primary border-primary/30 bg-primary/10 rounded-lg">
                            C Applications in AI&amp;DS
                          </Badge>
                        </div>
                        <CardTitle className="text-xl font-bold text-primary font-heading flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-amber-500" />
                          <span>Suggested AI&amp;DS Mini Projects Using C</span>
                        </CardTitle>
                        <CardDescription className="text-xs mt-1">
                          Practical engineering mini-projects applying C procedural design, dynamic memory, structs, and disk persistence to AI&amp;DS use cases.
                        </CardDescription>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">
                      {AI_DS_MINI_PROJECTS.map((proj) => (
                        <div
                          key={proj.id}
                          className="p-4 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors flex flex-col justify-between space-y-3 shadow-2xs group"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <Badge variant="outline" className="text-[10px] font-mono font-bold bg-primary/10 text-primary border-primary/20 rounded-lg">
                                {proj.highlight}
                              </Badge>
                            </div>
                            <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                              {proj.title}
                            </h4>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {proj.desc}
                            </p>
                          </div>

                          <div className="space-y-2.5 pt-2 border-t border-border/50">
                            <div className="flex flex-wrap gap-1">
                              {proj.concepts.map((c, cIdx) => (
                                <span key={cIdx} className="px-1.5 py-0.5 rounded-lg text-[10px] font-mono bg-muted text-foreground/80">
                                  {c}
                                </span>
                              ))}
                            </div>

                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setActiveTab("experiments")}
                              className="w-full text-xs font-semibold border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer rounded-lg"
                            >
                              Explore Related Labs <ArrowRight className="h-3.5 w-3.5 ml-1" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>

                  {/* Faculty Implementation Idea Card */}
                  <Card className="border border-border/80 bg-card rounded-lg shadow-xs p-5 sm:p-6 space-y-4 border-l-4 border-l-primary">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                          <Users className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <CardTitle className="text-base sm:text-lg font-bold text-foreground font-heading">
                            Faculty Implementation Idea: C Programming Champions
                          </CardTitle>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Peer Learning &amp; Department Academic Success Framework
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-primary/10 text-primary border-primary/20 font-mono text-xs rounded-lg">
                        20–30 Champions Roster
                      </Badge>
                    </div>

                    <div className="p-3.5 rounded-lg bg-primary/5 border border-primary/20 text-xs text-foreground leading-relaxed">
                      Select <strong>20–30 interested students as C Programming Champions</strong>. They support peer learning and student retention by conducting:
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                        <span className="text-primary font-mono font-bold text-xs block">01. Practice Circles</span>
                        <h5 className="text-xs font-bold text-foreground">Weekly Coding Practice</h5>
                        <p className="text-[11px] text-muted-foreground">
                          Hands-on Thursday problem-solving circles in college computer labs.
                        </p>
                      </div>

                      <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                        <span className="text-primary font-mono font-bold text-xs block">02. Mentorship</span>
                        <h5 className="text-xs font-bold text-foreground">Doubt-Clearing Sessions</h5>
                        <p className="text-[11px] text-muted-foreground">
                          Targeted peer support on pointer arithmetic, recursion, and memory bugs.
                        </p>
                      </div>

                      <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                        <span className="text-primary font-mono font-bold text-xs block">03. Certification</span>
                        <h5 className="text-xs font-bold text-foreground">Weekly Quiz Discussions</h5>
                        <p className="text-[11px] text-muted-foreground">
                          Friday MCQ/MSQ problem analysis and Sunday mock test reviews.
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground italic pt-1">
                      <strong>Department Impact:</strong> This initiative dramatically improves the <strong>engineering programming culture</strong> and foundational problem-solving across the Artificial Intelligence &amp; Data Science department.
                    </p>
                  </Card>
                </div>
              )}

              {/* TAB 1: INTRODUCTION (Screenshot 112419 & Official Lab Manual) */}
              {activeTab === "introduction" && (
                <div className="space-y-6">
                  {manual && (
                    <div className="p-4 sm:p-5 bg-primary/5 border border-primary/20 rounded-lg space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                          {manual.institution}
                        </span>
                        <Badge variant="outline" className="font-mono text-[11px] rounded-lg bg-primary/10 text-primary border-primary/30">
                          {manual.courseCode} • {manual.regulation}
                        </Badge>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                        {manual.courseTitle}
                      </h2>
                      <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                        {manual.department} • {manual.academicYear}
                      </p>
                    </div>
                  )}

                  <Card className="border-border bg-card shadow-xs rounded-lg">
                    <CardHeader className="pb-2">
                      <h2 className="text-2xl sm:text-3xl font-normal text-primary font-sans">
                        {manual ? "Laboratory Overview & Scope" : lab.name}
                      </h2>
                    </CardHeader>
                    <CardContent className="space-y-6 text-sm leading-relaxed text-muted-foreground">
                      <p className="text-foreground text-sm sm:text-base font-normal leading-relaxed">
                        {manual ? manual.overview : lab.description}
                      </p>

                      {/* Vision & Mission of Institution & Department */}
                      {manual && (
                        <div className="space-y-4 pt-4 border-t border-border/50">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 bg-muted/30 border border-border/60 rounded-lg space-y-2">
                              <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-primary">
                                College Vision &amp; Mission
                              </h4>
                              <p className="text-xs text-foreground/90 leading-relaxed font-sans">
                                <strong>Vision:</strong> {INSTITUTION_VISION_MISSION.vision}
                              </p>
                              <p className="text-xs text-muted-foreground leading-relaxed pt-1 font-sans">
                                <strong>Mission:</strong> {INSTITUTION_VISION_MISSION.mission}
                              </p>
                            </div>

                            <div className="p-4 bg-muted/30 border border-border/60 rounded-lg space-y-2">
                              <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-[#ea580c] dark:text-[#f97316]">
                                Department Vision &amp; Mission
                              </h4>
                              <div className="text-xs text-foreground/90 space-y-1 font-sans">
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
                        </div>
                      )}

                  {/* LAB VIDEO TUTORIALS: SEPARATE ENGLISH & TAMIL SECTIONS */}
                  <div className="py-2 my-4 space-y-4">
                    {/* Language Selection Header */}
                    <div className="flex items-center justify-between gap-2 p-1.5 bg-muted/60 rounded-lg border border-border">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setVideoLanguageTab("english")}
                          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                            videoLanguageTab === "english"
                              ? "bg-primary text-primary-foreground shadow-xs font-bold"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <Video className="h-3.5 w-3.5" />
                          <span>English</span>
                          <Badge variant="outline" className={`text-[9px] px-1.5 py-0 border-0 rounded-lg ${videoLanguageTab === "english" ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"}`}>
                            {lab.englishVideo?.timestamps?.length ? `${lab.englishVideo.timestamps.length} Chapters` : (lab.englishVideo?.duration || "Full Course")}
                          </Badge>
                        </button>
                        {lab.tamilVideo && (
                          <button
                            type="button"
                            onClick={() => setVideoLanguageTab("tamil")}
                            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                              videoLanguageTab === "tamil"
                                ? "bg-[#ea580c] text-white shadow-xs font-bold"
                                : "text-muted-foreground hover:text-orange-500"
                            }`}
                          >
                            <Video className="h-3.5 w-3.5" />
                            <span>Tamil</span>
                            <Badge variant="outline" className={`text-[9px] px-1.5 py-0 border-0 rounded-lg ${videoLanguageTab === "tamil" ? "bg-white/20 text-white" : "bg-orange-500/10 text-orange-600 dark:text-orange-400"}`}>
                              {lab.tamilVideo.timestamps?.length ? `${lab.tamilVideo.timestamps.length} Chapters` : (lab.tamilVideo.duration || "Full Course")}
                            </Badge>
                          </button>
                        )}
                      </div>
                      <Badge variant="outline" className="hidden sm:inline-flex text-[10px] font-mono text-muted-foreground rounded-lg">
                        {videoLanguageTab === "english" ? "English Video Track" : "Tamil Video Track"}
                      </Badge>
                    </div>

                    {/* ENGLISH VIDEO SECTION */}
                    {videoLanguageTab === "english" && (() => {
                      const activeEnglishItem = activeEnglishTimestampIdx !== null && lab.englishVideo?.timestamps
                        ? lab.englishVideo.timestamps[activeEnglishTimestampIdx]
                        : null;
                      const baseEnglishUrl = selectedEnglishVideoUrl || lab.englishVideo?.url || lab.videoUrl;
                      const iframeEnglishSrc = englishVideoTime > 0
                        ? `${baseEnglishUrl}${baseEnglishUrl.includes("?") ? "&" : "?"}start=${englishVideoTime}&autoplay=1`
                        : baseEnglishUrl;

                      return (
                        <div className="space-y-4">
                          <div className="aspect-video w-full rounded-lg bg-black/90 border border-primary/30 flex flex-col items-center justify-center relative overflow-hidden shadow-sm">
                            <iframe
                              key={`english-overview-${baseEnglishUrl}-${englishVideoTime}`}
                              src={iframeEnglishSrc}
                              title={`${lab.name} English Video Tutorial`}
                              className="w-full h-full rounded-lg border-0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>

                          <div className="p-4 bg-primary/5 rounded-lg border border-primary/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-[10px] font-mono font-bold text-primary bg-primary/10 border-primary/30 rounded-lg inline-flex items-center gap-1">
                                  <Video className="h-3 w-3" />
                                  <span>{activeEnglishItem?.category || "English Video Tutorial & Theory"}</span>
                                </Badge>
                                {lab.englishVideo?.channel && (
                                  <Badge variant="outline" className="text-[10px] font-mono border-border bg-background/50 rounded-lg">
                                    {lab.englishVideo.channel}
                                  </Badge>
                                )}
                                <span className="text-xs text-muted-foreground font-mono">
                                  • {activeEnglishItem?.time || lab.englishVideo?.duration || "Full Course Video"}
                                </span>
                              </div>
                              <h4 className="text-sm font-bold text-foreground">
                                {activeEnglishItem?.title || lab.englishVideo?.title || `${lab.name} — English Full Lecture & Practical Demonstration`}
                              </h4>
                              <p className="text-xs text-muted-foreground line-clamp-2">
                                {activeEnglishItem?.description || lab.englishVideo?.description || lab.description}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                              <a
                                href={activeEnglishItem?.url || (lab.englishVideo?.url || lab.videoUrl).replace("youtube-nocookie.com/embed/", "youtube.com/watch?v=")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/30 text-xs font-semibold text-primary hover:bg-primary/10 transition-colors"
                              >
                                <span>Watch on YouTube</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          </div>

                          {lab.englishVideo?.timestamps && lab.englishVideo.timestamps.length > 0 && (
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

                    {/* TAMIL VIDEO SECTION */}
                    {videoLanguageTab === "tamil" && lab.tamilVideo && (() => {
                      const activeTamilItem = activeTamilTimestampIdx !== null && lab.tamilVideo?.timestamps
                        ? lab.tamilVideo.timestamps[activeTamilTimestampIdx]
                        : null;
                      const baseTamilUrl = selectedTamilVideoUrl || lab.tamilVideo.url;
                      const iframeTamilSrc = tamilVideoTime > 0
                        ? `${baseTamilUrl}${baseTamilUrl.includes("?") ? "&" : "?"}start=${tamilVideoTime}&autoplay=1`
                        : baseTamilUrl;

                      return (
                        <div className="space-y-4">
                          <div className="aspect-video w-full rounded-lg bg-black/90 border border-[#ea580c]/30 flex flex-col items-center justify-center relative overflow-hidden shadow-sm">
                            <iframe
                              key={`tamil-overview-${baseTamilUrl}-${tamilVideoTime}`}
                              src={iframeTamilSrc}
                              title={lab.tamilVideo.title}
                              className="w-full h-full rounded-lg border-0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>

                          <div className="p-4 bg-orange-500/5 rounded-lg border border-[#ea580c]/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-[10px] font-mono font-bold text-[#ea580c] dark:text-[#f97316] bg-orange-500/10 border-[#ea580c]/30 rounded-lg">
                                  {activeTamilItem?.category || "தமிழ் Full Course Tutorial"}
                                </Badge>
                                {lab.tamilVideo.channel && (
                                  <Badge variant="outline" className="text-[10px] font-mono border-border bg-background/50 rounded-lg">
                                    {lab.tamilVideo.channel}
                                  </Badge>
                                )}
                                <span className="text-xs text-muted-foreground font-mono">
                                  • {activeTamilItem?.time || lab.tamilVideo.duration || "Full Course"}
                                </span>
                              </div>
                              <h4 className="text-sm font-bold text-foreground">
                                {activeTamilItem?.title || lab.tamilVideo.title}
                              </h4>
                              <p className="text-xs text-muted-foreground line-clamp-2">
                                {activeTamilItem?.description || lab.tamilVideo.description}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                              <a
                                href={activeTamilItem?.url || lab.tamilVideo.url.replace("youtube-nocookie.com/embed/", "youtube.com/watch?v=")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#ea580c]/30 text-xs font-semibold text-[#ea580c] dark:text-[#f97316] hover:bg-orange-500/10 transition-colors"
                              >
                                <span>Watch on YouTube</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            </div>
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
                  </div>
                  </CardContent>
                </Card>
                </div>
              )}

              {/* TAB 2: VIDEO TUTORIALS */}
              {activeTab === "video-tutorials" && (
                <div className="space-y-6">
                  <Card className="border-border bg-card shadow-xs rounded-lg">
                    <CardHeader className="pb-4 border-b border-border/50">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs font-mono bg-primary/10 text-primary border-primary/20 rounded-lg">
                              Comprehensive Masterclasses
                            </Badge>
                            <Badge variant="outline" className="text-xs font-mono text-[#059669] dark:text-emerald-400 border-emerald-500/30 bg-emerald-500/10 rounded-lg">
                              2 Language Tracks
                            </Badge>
                          </div>
                          <CardTitle className="text-xl sm:text-2xl font-bold text-primary font-heading">
                            {lab.name} — Full Video Tutorial Series
                          </CardTitle>
                          <CardDescription className="text-xs mt-1">
                            Follow step-by-step video lectures in English or Tamil with timestamped experiment chapter navigation.
                          </CardDescription>
                        </div>

                        {/* Language Selector */}
                        <div className="flex items-center gap-1.5 p-1 bg-muted/60 rounded-lg border border-border shrink-0">
                          <button
                            type="button"
                            onClick={() => setVideoLanguageTab("english")}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                              videoLanguageTab === "english"
                                ? "bg-primary text-primary-foreground shadow-xs font-bold"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            <Video className="h-3.5 w-3.5" />
                            <span>English</span>
                          </button>
                          {lab.tamilVideo && (
                            <button
                              type="button"
                              onClick={() => setVideoLanguageTab("tamil")}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                                videoLanguageTab === "tamil"
                                  ? "bg-[#ea580c] text-white shadow-xs font-bold"
                                  : "text-muted-foreground hover:text-orange-500"
                              }`}
                            >
                              <Video className="h-3.5 w-3.5" />
                              <span>Tamil</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="p-6 space-y-6">
                      {/* ENGLISH SECTION */}
                      {videoLanguageTab === "english" && (() => {
                        const activeEnglishItem = activeEnglishTimestampIdx !== null && lab.englishVideo?.timestamps
                          ? lab.englishVideo.timestamps[activeEnglishTimestampIdx]
                          : null;
                        const baseEnglishUrl = selectedEnglishVideoUrl || lab.englishVideo?.url || lab.videoUrl;
                        const iframeEnglishSrc = englishVideoTime > 0
                          ? `${baseEnglishUrl}${baseEnglishUrl.includes("?") ? "&" : "?"}start=${englishVideoTime}&autoplay=1`
                          : baseEnglishUrl;

                        return (
                          <div className="space-y-6">
                            <div className="aspect-video w-full rounded-lg bg-black/90 border border-primary/30 flex flex-col items-center justify-center relative overflow-hidden shadow-sm">
                              <iframe
                                key={`english-tab-${baseEnglishUrl}-${englishVideoTime}`}
                                src={iframeEnglishSrc}
                                title={`${lab.name} English Video Suite`}
                                className="w-full h-full rounded-lg border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                            </div>

                            <div className="p-5 bg-primary/5 rounded-lg border border-primary/20 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-[10px] font-mono font-bold text-primary bg-primary/10 border-primary/30 rounded-lg inline-flex items-center gap-1">
                                    <Video className="h-3 w-3" />
                                    <span>{activeEnglishItem?.category || "English Lecture & Practical Demonstration"}</span>
                                  </Badge>
                                  {lab.englishVideo?.channel && (
                                    <Badge variant="outline" className="text-[10px] font-mono border-border bg-background/50 rounded-lg">
                                      Channel: {lab.englishVideo.channel}
                                    </Badge>
                                  )}
                                  <span className="text-xs text-muted-foreground font-mono">
                                    • {activeEnglishItem?.time || lab.englishVideo?.duration || "Full Course"}
                                  </span>
                                </div>
                                <h3 className="text-base font-bold text-foreground font-heading">
                                  {activeEnglishItem?.title || lab.englishVideo?.title || `${lab.name} — Full Laboratory Video Walkthrough`}
                                </h3>
                                <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
                                  {activeEnglishItem?.description || lab.englishVideo?.description || lab.description}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                                <a
                                  href={activeEnglishItem?.url || (lab.englishVideo?.url || lab.videoUrl).replace("youtube-nocookie.com/embed/", "youtube.com/watch?v=")}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/30 text-xs font-semibold text-primary hover:bg-primary/10 transition-colors"
                                >
                                  <span>Watch on YouTube</span>
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                                <Button onClick={() => setActiveTab("experiments")} size="sm" className="text-xs font-bold gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg">
                                  Practice Experiments <ChevronRight className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>

                            {lab.englishVideo?.timestamps && lab.englishVideo.timestamps.length > 0 && (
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

                      {/* TAMIL FULL COURSE SECTION */}
                      {videoLanguageTab === "tamil" && lab.tamilVideo && (() => {
                        const activeTamilItem = activeTamilTimestampIdx !== null && lab.tamilVideo?.timestamps
                          ? lab.tamilVideo.timestamps[activeTamilTimestampIdx]
                          : null;
                        const baseTamilUrl = selectedTamilVideoUrl || lab.tamilVideo.url;
                        const iframeTamilSrc = tamilVideoTime > 0
                          ? `${baseTamilUrl}${baseTamilUrl.includes("?") ? "&" : "?"}start=${tamilVideoTime}&autoplay=1`
                          : baseTamilUrl;

                        return (
                          <div className="space-y-6">
                            <div className="aspect-video w-full rounded-lg bg-black/90 border border-[#ea580c]/30 flex flex-col items-center justify-center relative overflow-hidden shadow-sm">
                              <iframe
                                key={`tamil-tab-${baseTamilUrl}-${tamilVideoTime}`}
                                src={iframeTamilSrc}
                                title={lab.tamilVideo.title}
                                className="w-full h-full rounded-lg border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                            </div>

                            <div className="p-5 bg-orange-500/5 rounded-lg border border-[#ea580c]/20 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-[10px] font-mono font-bold text-[#ea580c] dark:text-[#f97316] bg-orange-500/10 border-[#ea580c]/30 rounded-lg">
                                    {activeTamilItem?.category || "தமிழ் Full Course Tutorial"}
                                  </Badge>
                                  {lab.tamilVideo.channel && (
                                    <Badge variant="outline" className="text-[10px] font-mono border-border bg-background/50 rounded-lg">
                                      Channel: {lab.tamilVideo.channel}
                                    </Badge>
                                  )}
                                  <span className="text-xs text-muted-foreground font-mono">
                                    • {activeTamilItem?.time || lab.tamilVideo.duration || "Full Course"}
                                  </span>
                                </div>
                                <h3 className="text-base font-bold text-foreground font-heading">
                                  {activeTamilItem?.title || lab.tamilVideo.title}
                                </h3>
                                <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
                                  {activeTamilItem?.description || lab.tamilVideo.description}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                                <a
                                  href={activeTamilItem?.url || lab.tamilVideo.url.replace("youtube-nocookie.com/embed/", "youtube.com/watch?v=")}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#ea580c]/30 text-xs font-semibold text-[#ea580c] dark:text-[#f97316] hover:bg-orange-500/10 transition-colors"
                                >
                                  <span>Watch on YouTube</span>
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                                <Button onClick={() => setActiveTab("experiments")} size="sm" className="text-xs font-bold gap-1.5 bg-[#ea580c] hover:bg-[#c2410c] text-white rounded-lg">
                                  Practice Experiments <ChevronRight className="h-4 w-4" />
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
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* TAB 3: OBJECTIVE (Screenshot 112447) */}
              {/* TAB 3: OBJECTIVE (Official College Lab Manual Curriculum) */}
              {activeTab === "objective" && (
                <div className="space-y-6">
                  {manual ? (
                    <>
                      {/* Institutional Lab Header */}
                      <div className="p-4 sm:p-5 bg-primary/5 border border-primary/20 rounded-lg space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                            {manual.institution}
                          </span>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="font-mono text-[11px] rounded-lg bg-primary/10 text-primary border-primary/30">
                              {manual.courseCode}
                            </Badge>
                            <Badge variant="outline" className="font-mono text-[11px] rounded-lg border-border">
                              {manual.regulation}
                            </Badge>
                          </div>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                          {manual.courseTitle}
                        </h2>
                        <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                          {manual.department} • {manual.academicYear}
                        </p>
                      </div>

                      {/* Course Objectives */}
                      <Card className="border-border bg-card shadow-xs rounded-lg">
                        <CardHeader className="pb-3 border-b border-border/50">
                          <div className="flex items-center gap-2">
                            <Target className="h-5 w-5 text-primary" />
                            <h3 className="text-lg sm:text-xl font-bold text-foreground">
                              Course Objectives
                            </h3>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            The syllabus and instructional objectives defined for {manual.courseCode}:
                          </p>
                        </CardHeader>
                        <CardContent className="pt-4 space-y-3">
                          <ol className="list-decimal pl-5 space-y-2.5 text-sm text-foreground">
                            {manual.courseObjectives.map((obj, i) => (
                              <li key={i} className="leading-relaxed pl-1">
                                <span>{obj}</span>
                              </li>
                            ))}
                          </ol>
                        </CardContent>
                      </Card>

                      {/* Course Outcomes (COs) */}
                      <Card className="border-border bg-card shadow-xs rounded-lg">
                        <CardHeader className="pb-3 border-b border-border/50">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                              <GraduationCap className="h-5 w-5 text-[#ea580c] dark:text-[#f97316]" />
                              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                                Course Outcomes (COs)
                              </h3>
                            </div>
                            <span className="text-xs font-mono text-muted-foreground">
                              Mapped with Bloom&apos;s Taxonomy
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Upon successful completion of {manual.courseCode}, students will be able to:
                          </p>
                        </CardHeader>
                        <CardContent className="p-0">
                          <div className="divide-y divide-border/60">
                            {manual.courseOutcomes.map((co) => (
                              <div key={co.code} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start gap-3 hover:bg-muted/30 transition-colors">
                                <div className="flex items-center gap-2 sm:flex-col sm:items-start shrink-0 sm:w-28">
                                  <Badge className="bg-primary text-primary-foreground font-mono text-xs rounded-lg px-2 py-0.5 font-bold shadow-2xs">
                                    {co.code}
                                  </Badge>
                                  {co.bloomsLevel && (
                                    <Badge variant="outline" className="text-[10px] font-mono text-[#ea580c] dark:text-[#f97316] border-[#ea580c]/30 bg-orange-500/5 rounded-lg px-1.5 py-0">
                                      {co.bloomsLevel}
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-foreground leading-relaxed flex-1">
                                  {co.statement}
                                </p>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* CO-PO and CO-PSO Correlation Articulation Matrix */}
                      <Card className="border-border bg-card shadow-xs rounded-lg">
                        <CardHeader className="pb-3 border-b border-border/50">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                              <Layers className="h-5 w-5 text-primary" />
                              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                                CO-PO &amp; CO-PSO Correlation Mapping Matrix
                              </h3>
                            </div>
                            <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
                              <span>3: High</span> • <span>2: Medium</span> • <span>1: Low</span> • <span>-: None</span>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Course Articulation Matrix showing correlation weights between Course Outcomes and Program Outcomes / Specific Outcomes.
                          </p>
                        </CardHeader>
                        <CardContent className="p-0 overflow-x-auto">
                          <table className="w-full text-center text-xs font-mono border-collapse min-w-[650px]">
                            <thead>
                              <tr className="bg-muted/70 text-foreground border-b border-border">
                                <th className="p-2.5 text-left font-bold border-r border-border min-w-[70px]">COs</th>
                                {manual.coPoMapping.headersPO.map((po) => (
                                  <th key={po} className="p-2 font-bold border-r border-border/60">
                                    {po}
                                  </th>
                                ))}
                                {manual.coPoMapping.headersPSO.map((pso, idx) => (
                                  <th
                                    key={pso}
                                    className={`p-2 font-bold bg-[#ea580c]/10 text-[#ea580c] dark:text-[#f97316] ${
                                      idx < manual.coPoMapping.headersPSO.length - 1 ? "border-r border-border/60" : ""
                                    }`}
                                  >
                                    {pso}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {manual.coPoMapping.rows.map((row, rIdx) => (
                                <tr
                                  key={row.coCode}
                                  className={`border-b border-border/50 hover:bg-muted/40 transition-colors ${
                                    rIdx % 2 === 0 ? "bg-background" : "bg-muted/20"
                                  }`}
                                >
                                  <td className="p-2 text-left font-bold text-primary border-r border-border">
                                    {row.coCode}
                                  </td>
                                  {row.po.map((val, pIdx) => (
                                    <td
                                      key={`po-${pIdx}`}
                                      className={`p-2 border-r border-border/40 ${
                                        val === 3
                                          ? "font-bold text-foreground bg-primary/10"
                                          : val === 2
                                          ? "text-foreground/90 font-medium"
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
                                      className={`p-2 font-bold bg-orange-500/5 ${
                                        sIdx < row.pso.length - 1 ? "border-r border-border/40" : ""
                                      } ${
                                        val === 3
                                          ? "text-[#ea580c] dark:text-[#f97316] bg-orange-500/15"
                                          : val === 2
                                          ? "text-[#ea580c]/90"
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
                              <tr className="bg-primary/10 font-bold border-t-2 border-primary/40 text-foreground">
                                <td className="p-2.5 text-left text-primary border-r border-border">
                                  Average
                                </td>
                                {manual.coPoMapping.averageRow.po.map((avgVal, pIdx) => (
                                  <td key={`avg-po-${pIdx}`} className="p-2 border-r border-border/40 text-primary">
                                    {avgVal}
                                  </td>
                                ))}
                                {manual.coPoMapping.averageRow.pso.map((avgVal, sIdx) => (
                                  <td
                                    key={`avg-pso-${sIdx}`}
                                    className={`p-2 text-[#ea580c] dark:text-[#f97316] bg-orange-500/10 ${
                                      sIdx < manual.coPoMapping.averageRow.pso.length - 1 ? "border-r border-border/40" : ""
                                    }`}
                                  >
                                    {avgVal}
                                  </td>
                                ))}
                              </tr>
                            </tbody>
                          </table>
                        </CardContent>
                      </Card>

                      {/* Department PEOs & PSOs */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-border bg-card shadow-xs rounded-lg">
                          <CardHeader className="pb-3 border-b border-border/50">
                            <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                              <Award className="h-4 w-4 text-primary" />
                              Program Educational Objectives (PEOs)
                            </h4>
                          </CardHeader>
                          <CardContent className="pt-4 space-y-3">
                            {manual.peos.map((peo) => (
                              <div key={peo.code} className="text-xs space-y-1">
                                <span className="font-bold text-primary font-mono">{peo.code}:</span>
                                <p className="text-muted-foreground leading-relaxed">{peo.text}</p>
                              </div>
                            ))}
                          </CardContent>
                        </Card>

                        <Card className="border-border bg-card shadow-xs rounded-lg">
                          <CardHeader className="pb-3 border-b border-border/50">
                            <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                              <Sparkles className="h-4 w-4 text-[#ea580c]" />
                              Program Specific Outcomes (PSOs)
                            </h4>
                          </CardHeader>
                          <CardContent className="pt-4 space-y-3">
                            {manual.psos.map((pso) => (
                              <div key={pso.code} className="text-xs space-y-1">
                                <span className="font-bold text-[#ea580c] font-mono">{pso.code}:</span>
                                <p className="text-muted-foreground leading-relaxed">{pso.text}</p>
                              </div>
                            ))}
                          </CardContent>
                        </Card>
                      </div>
                    </>
                  ) : lab.id === "artificial-intelligence" ? (
                    <Card className="border-border bg-card shadow-xs rounded-lg">
                      <CardHeader className="pb-3 border-b border-border/50">
                        <div className="flex items-center gap-2">
                          <Target className="h-5 w-5 text-primary" />
                          <h2 className="text-2xl sm:text-3xl font-normal text-primary font-sans">
                            {lab.name}
                          </h2>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6 pt-6 text-sm leading-relaxed text-foreground">
                        <div className="space-y-4 font-sans">
                          <p className="text-foreground text-sm sm:text-base font-medium leading-relaxed">
                            The key objectives of the Artificial Intelligence I Virtual Lab are:
                          </p>
                          <ol className="list-decimal pl-6 space-y-3 text-foreground text-sm font-sans">
                            <li className="pl-1 leading-relaxed">
                              To provide students with hands-on experience in foundational and advanced AI concepts such as search algorithms, Bayesian networks, and reinforcement learning.
                            </li>
                            <li className="pl-1 leading-relaxed">
                              To enhance comprehension of AI methodologies through interactive simulations that allow for visualization, experimentation, and exploration of various algorithms.
                            </li>
                            <li className="pl-1 leading-relaxed">
                              To align with AI curricula in academic institutions, supporting learning objectives and augmenting theoretical understanding with practical applications.
                            </li>
                          </ol>
                        </div>

                        <div className="pt-4 border-t border-border/60 space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-primary font-mono">
                            Interactive Laboratory Modules (8 Experiments)
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="p-3.5 bg-muted/20 border border-border space-y-1">
                              <h5 className="font-bold text-xs text-foreground">Reinforcement Learning &amp; MDPs</h5>
                              <p className="text-xs text-muted-foreground">
                                Formulate Markov Decision Processes, simulate dynamic programming through Policy Iteration and Value Iteration, and explore model-free Q-Learning in Gridworld.
                              </p>
                            </div>
                            <div className="p-3.5 bg-muted/20 border border-border space-y-1">
                              <h5 className="font-bold text-xs text-foreground">Uninformed &amp; Heuristic Search</h5>
                              <p className="text-xs text-muted-foreground">
                                Evaluate Depth First Search (DFS), Greedy Best-First Search, state space exploration, path costs, and completeness criteria.
                              </p>
                            </div>
                            <div className="p-3.5 bg-muted/20 border border-border space-y-1">
                              <h5 className="font-bold text-xs text-foreground">Adversarial Game Search</h5>
                              <p className="text-xs text-muted-foreground">
                                Implement Minimax game-tree search for zero-sum turn-based games, utility evaluation functions, and optimal decision making.
                              </p>
                            </div>
                            <div className="p-3.5 bg-muted/20 border border-border space-y-1">
                              <h5 className="font-bold text-xs text-foreground">Probabilistic Reasoning</h5>
                              <p className="text-xs text-muted-foreground">
                                Construct Directed Acyclic Graphs (DAGs) for Bayesian Networks, assign Conditional Probability Tables (CPTs), and perform exact inference.
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="border-border bg-card shadow-xs rounded-lg">
                      <CardHeader className="pb-2">
                        <h2 className="text-2xl sm:text-3xl font-normal text-primary font-sans">
                          {lab.name}
                        </h2>
                      </CardHeader>
                      <CardContent className="space-y-6 text-sm leading-relaxed text-muted-foreground">
                        <div className="space-y-3">
                          <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-[#ea580c] underline-offset-4">
                            Key Learning Outcomes:
                          </h3>
                          <ol className="list-decimal pl-6 space-y-2 text-foreground font-sans text-sm">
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
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}

              {/* TAB: TARGET AUDIENCE (Screenshot 112910) */}
              {activeTab === "target-audience" && (
                <Card className="border-border bg-card shadow-xs rounded-lg">
                  <CardHeader className="pb-2">
                    <h2 className="text-2xl sm:text-3xl font-normal text-primary font-sans">
                      {lab.name}
                    </h2>
                  </CardHeader>
                  <CardContent className="space-y-6 text-sm leading-relaxed text-muted-foreground">
                    <div className="space-y-3 font-sans text-sm text-foreground">
                      {lab.id === "artificial-intelligence" ? (
                        <ul className="list-disc pl-6 space-y-3">
                          <li>
                            <strong className="text-foreground">UG</strong>
                            <ul className="list-disc pl-6 space-y-1 mt-1 text-muted-foreground">
                              <li>2nd and 3rd year students of Computer Science and Engineering, Artificial Intelligence and Data Science, Information Technology.</li>
                            </ul>
                          </li>
                          <li>
                            <strong className="text-foreground">PG</strong>
                            <ul className="list-disc pl-6 space-y-1 mt-1 text-muted-foreground">
                              <li>M.Tech / M.S / Ph.D in Computer Science, Artificial Intelligence, and Data Science.</li>
                            </ul>
                          </li>
                        </ul>
                      ) : (
                        <ul className="list-disc pl-6 space-y-3">
                          <li>
                            <strong className="text-foreground">UG</strong>
                            <ul className="list-disc pl-6 space-y-1 mt-1 text-muted-foreground">
                              <li>3rd Year</li>
                              <li>4th Year</li>
                            </ul>
                          </li>
                          <li>
                            <strong className="text-foreground">PG</strong>
                            <ul className="list-disc pl-6 space-y-1 mt-1 text-muted-foreground">
                              <li>Graduate Students</li>
                            </ul>
                          </li>
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-border/50">
                      <p className="text-foreground text-sm font-medium mb-3">
                        The {lab.name} curriculum, algorithmic visualizations, and interactive sandboxes are designed for:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div className="p-4 rounded-lg bg-card border border-border space-y-2 shadow-2xs">
                        <div className="flex items-center gap-2 text-primary font-bold text-sm">
                          <GraduationCap className="h-4 w-4" />
                          <span>Undergraduate Students</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          B.E. / B.Tech students in Artificial Intelligence &amp; Data Science taking autonomous core laboratory courses.
                        </p>
                      </div>

                      <div className="p-4 rounded-lg bg-card border border-border space-y-2 shadow-2xs">
                        <div className="flex items-center gap-2 text-primary font-bold text-sm">
                          <Users className="h-4 w-4" />
                          <span>Postgraduate &amp; Research Scholars</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          M.E. / M.Tech and Ph.D. scholars requiring foundational computational simulation models, asymptotic complexity benchmarking, and data structures analysis.
                        </p>
                      </div>

                      <div className="p-4 rounded-lg bg-card border border-border space-y-2 shadow-2xs">
                        <div className="flex items-center gap-2 text-[#ea580c] dark:text-[#f97316] font-bold text-sm">
                          <Trophy className="h-4 w-4" />
                          <span>Competitive Coders &amp; GATE Aspirants</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Learners preparing for GATE CSE/DA, Technical Certifications, LeetCode / HackerRank technical interview rounds, and university evaluations.
                        </p>
                      </div>

                      <div className="p-4 rounded-lg bg-card border border-border space-y-2 shadow-2xs">
                        <div className="flex items-center gap-2 text-[#059669] dark:text-emerald-400 font-bold text-sm">
                          <BookOpen className="h-4 w-4" />
                          <span>Faculty Educators &amp; Instructors</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Academic faculty seeking classroom demonstration tools, live call stack visualizations, interactive algorithm walkthroughs, and automated rubric assessments.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* TAB 4: LIST OF EXPERIMENTS (Screenshot 112512) */}
              {activeTab === "experiments" && (
                <div className="space-y-6">
                  {/* If Machine Learning Lab, show the Prerequisite NumPy/Pandas Track first! */}
                  {lab.id === "ai-machine-learning" && (
                    <MLPrerequisitesTrack />
                  )}

                  {/* Experiments List Card matching Screenshot 112512 */}
                  <Card className="border-border bg-card shadow-xs rounded-lg">
                    <CardHeader className="pb-3 border-b border-border/50">
                      <div className="flex flex-col gap-1">
                        <h2 className="text-2xl sm:text-3xl font-normal text-primary font-sans">
                          {lab.name}
                        </h2>
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-mono">
                            List of experiments ({experiments.length})
                          </span>
                          <Badge variant="outline" className="text-xs font-mono rounded-lg">
                            {LAB_ROADMAPS_DATA[lab.id]?.badge || "Engineering Sandbox"}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 sm:p-6 space-y-4">
                      {experiments.map((exp, idx) => (
                        <div
                          key={exp.id}
                          className="py-2.5 border-b border-border/40 last:border-b-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 group"
                        >
                          <div className="flex items-center gap-3 flex-wrap flex-1">
                            <span className="font-semibold text-sm sm:text-base text-foreground">
                              {idx + 1}.
                            </span>
                            <Link
                              href={`/experiments/${exp.slug}`}
                              className="text-sm sm:text-base font-normal text-primary hover:underline hover:text-[#ea580c] transition-colors"
                            >
                              {exp.title}
                            </Link>

                            {/* 5-Star Rating matching Screenshot 112512 */}
                            <div className="flex items-center gap-0.5 ml-2" title={`Rating: ${exp.rating || 4.8}/5`}>
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`h-3.5 w-3.5 ${
                                    s <= Math.round(exp.rating || 4.5)
                                      ? "fill-amber-400 text-amber-400"
                                      : "text-amber-400/40"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedQuizExpId(exp.id);
                                setActiveTab("quizzes");
                              }}
                              className="text-xs h-7.5 px-3 font-semibold border-primary/30 text-primary hover:bg-primary/10 cursor-pointer shadow-2xs rounded-lg"
                            >
                              <HelpCircle className="h-3.5 w-3.5 mr-1" />
                              <span>5-Q Quiz</span>
                            </Button>
                            <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs h-7.5 px-3.5 font-bold shadow-xs rounded-lg">
                              <Link href={`/experiments/${exp.slug}`}>
                                <PlayCircle className="h-3.5 w-3.5 mr-1" />
                                <span>Start Experiment</span>
                              </Link>
                            </Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* TAB: EVALUATION RUBRIC & SYSTEM SPECIFICATIONS FROM MD MANUAL */}
              {activeTab === "manual-specs" && (
                <div className="space-y-6">
                  {manual ? (
                    <>
                      {/* Institutional Lab Header */}
                      <div className="p-4 sm:p-5 bg-primary/5 border border-primary/20 rounded-lg space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                            {manual.institution}
                          </span>
                          <Badge variant="outline" className="font-mono text-[11px] rounded-lg bg-primary/10 text-primary border-primary/30">
                            {manual.courseCode} • {manual.regulation}
                          </Badge>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                          Continuous Assessment Evaluation Scheme &amp; Lab Specifications
                        </h2>
                        <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                          {manual.department} • Academic Year {manual.academicYear}
                        </p>
                      </div>

                      {/* Continuous Assessment 75-Mark Evaluation Rubric */}
                      <Card className="border-border bg-card shadow-xs rounded-lg">
                        <CardHeader className="pb-3 border-b border-border/50">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Award className="h-5 w-5 text-[#ea580c] dark:text-[#f97316]" />
                              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                                Laboratory Continuous Assessment Rubric (75 Marks)
                              </h3>
                            </div>
                            <Badge className="bg-[#ea580c] text-white rounded-lg font-mono">
                              Total: {manual.marksRubric.total} Marks
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            Official evaluation criteria defined in the laboratory manual for regular practical sessions and continuous internal assessment (CIA):
                          </p>
                        </CardHeader>
                        <CardContent className="pt-4 space-y-5">
                          {/* 3 Core Metric Cards */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 text-center space-y-1">
                              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold">
                                Performance / Execution
                              </span>
                              <div className="text-3xl font-black text-primary">
                                {manual.marksRubric.performance}
                              </div>
                              <span className="text-[11px] text-muted-foreground block">
                                Algorithm logic, syntax &amp; test run
                              </span>
                            </div>

                            <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 text-center space-y-1">
                              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold">
                                Viva-Voce
                              </span>
                              <div className="text-3xl font-black text-amber-600 dark:text-amber-400">
                                {manual.marksRubric.viva}
                              </div>
                              <span className="text-[11px] text-muted-foreground block">
                                Theoretical rationale &amp; complexity
                              </span>
                            </div>

                            <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1">
                              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold">
                                Lab Record / Observation
                              </span>
                              <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                                {manual.marksRubric.record}
                              </div>
                              <span className="text-[11px] text-muted-foreground block">
                                Neat documentation &amp; verification
                              </span>
                            </div>
                          </div>

                          {/* Detailed Component Breakdown Table */}
                          <div className="overflow-x-auto border border-border">
                            <table className="w-full text-left text-xs font-sans">
                              <thead className="bg-muted/80 text-foreground uppercase font-mono text-[11px] border-b border-border">
                                <tr>
                                  <th className="p-3">Evaluation Component</th>
                                  <th className="p-3 w-28 text-center">Marks Allotted</th>
                                  <th className="p-3">Assessment Criteria &amp; Deliverables</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-border/60">
                                {manual.marksRubric.breakdown.map((row, idx) => (
                                  <tr key={idx} className="hover:bg-muted/30 transition-colors">
                                    <td className="p-3 font-semibold text-foreground">
                                      {row.component}
                                    </td>
                                    <td className="p-3 text-center font-mono font-bold text-primary">
                                      {row.marks} Marks
                                    </td>
                                    <td className="p-3 text-muted-foreground">
                                      {row.description}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </CardContent>
                      </Card>

                      {/* System Hardware & Software Requirements */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Hardware Specs */}
                        <Card className="border-border bg-card shadow-xs rounded-lg">
                          <CardHeader className="pb-3 border-b border-border/50">
                            <div className="flex items-center gap-2">
                              <Cpu className="h-5 w-5 text-primary" />
                              <h3 className="text-base font-bold text-foreground">
                                Hardware Requirements
                              </h3>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-4">
                            <ul className="space-y-2 text-xs text-muted-foreground">
                              {manual.systemRequirements.hardware.map((hw, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                                  <span>{hw}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>

                        {/* Software Specs */}
                        <Card className="border-border bg-card shadow-xs rounded-lg">
                          <CardHeader className="pb-3 border-b border-border/50">
                            <div className="flex items-center gap-2">
                              <Terminal className="h-5 w-5 text-[#ea580c] dark:text-[#f97316]" />
                              <h3 className="text-base font-bold text-foreground">
                                Software &amp; Tool Environment
                              </h3>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-4">
                            <ul className="space-y-2 text-xs text-muted-foreground">
                              {manual.systemRequirements.software.map((sw, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-[#ea580c] shrink-0 mt-0.5" />
                                  <span>{sw}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Student Lab Code of Conduct & Guidelines */}
                      <Card className="border-border bg-card shadow-xs rounded-lg">
                        <CardHeader className="pb-3 border-b border-border/50">
                          <div className="flex items-center gap-2">
                            <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                            <h3 className="text-base font-bold text-foreground">
                              Laboratory Guidelines &amp; Student Code of Conduct
                            </h3>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-4">
                          <ol className="list-decimal pl-5 space-y-2 text-xs text-muted-foreground">
                            {manual.guidelines.map((g, i) => (
                              <li key={i} className="leading-relaxed pl-1 text-foreground/90">
                                <span>{g}</span>
                              </li>
                            ))}
                          </ol>
                        </CardContent>
                      </Card>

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

              {/* TAB: INDUSTRIAL CASE STUDY FROM MD MANUAL */}
              {activeTab === "case-study" && (
                <div className="space-y-6">
                  {manual ? (
                    <>
                      {/* Case Study Banner */}
                      <div className="p-4 sm:p-5 bg-primary/5 border border-primary/20 rounded-lg space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge className="bg-primary text-primary-foreground rounded-md font-mono text-[10px] uppercase">
                            {manual.caseStudy.domain}
                          </Badge>
                          <Badge variant="outline" className="font-mono text-[11px] rounded-md border-border">
                            {manual.courseCode} Capstone Manual
                          </Badge>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                          {manual.caseStudy.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                          Real-world industry application extracted directly from the autonomous curriculum manual
                        </p>
                      </div>

                      {/* Scenario Narrative */}
                      <Card className="border-border bg-card shadow-xs rounded-lg">
                        <CardHeader className="pb-3 border-b border-border/50">
                          <div className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-[#ea580c] dark:text-[#f97316]" />
                            <h3 className="text-lg font-bold text-foreground">
                              Problem Scenario &amp; System Specifications
                            </h3>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-4 space-y-4">
                          <p className="text-sm leading-relaxed text-foreground/90 font-sans">
                            {manual.caseStudy.scenario}
                          </p>

                          {/* Architectural Highlights */}
                          <div className="space-y-2 pt-2 border-t border-border/50">
                            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                              Key Architecture &amp; Implementation Highlights
                            </h4>
                            <ul className="space-y-1.5 text-xs text-muted-foreground">
                              {manual.caseStudy.architectureHighlights.map((hl, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckSquare className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Code Snippet & Terminal Output */}
                      {manual.caseStudy.codeSnippet && (
                        <div className="space-y-4">
                          <Card className="border-stone-800 bg-stone-950 text-stone-100 shadow-xs rounded-lg overflow-hidden font-mono">
                            <CardHeader className="py-2.5 px-4 bg-stone-900 border-b border-stone-800 flex flex-row items-center justify-between">
                              <span className="text-xs text-stone-300">
                                Implementation Script / Schema DDL
                              </span>
                              <Badge variant="outline" className="text-[10px] border-stone-700 bg-stone-800 text-stone-300 rounded-md">
                                Verified Code
                              </Badge>
                            </CardHeader>
                            <CardContent className="p-4 sm:p-5 text-[13px] overflow-x-auto leading-6">
                              <pre className="text-stone-100">
                                <code>{manual.caseStudy.codeSnippet}</code>
                              </pre>
                            </CardContent>
                          </Card>

                          {manual.caseStudy.outputSnippet && (
                            <Card className="border-stone-800 bg-stone-950 text-emerald-400 shadow-xs rounded-lg overflow-hidden font-mono">
                              <CardHeader className="py-2.5 px-4 bg-stone-900 border-b border-stone-800 flex flex-row items-center justify-between">
                                <span className="text-xs text-emerald-400 flex items-center gap-1.5">
                                  <Terminal className="h-3.5 w-3.5" />
                                  Execution Console Output
                                </span>
                                <Badge variant="outline" className="text-[10px] border-emerald-900 bg-emerald-950/40 text-emerald-400 rounded-md">
                                  Exit Code 0
                                </Badge>
                              </CardHeader>
                              <CardContent className="p-4 sm:p-5 text-[13px] overflow-x-auto leading-relaxed">
                                <pre className="text-emerald-300">
                                  <code>{manual.caseStudy.outputSnippet}</code>
                                </pre>
                              </CardContent>
                            </Card>
                          )}
                        </div>
                      )}

                      {/* Analysis Conclusion */}
                      {manual.caseStudy.analysisConclusion && (
                        <div className="p-4 bg-muted/40 border border-border rounded-lg space-y-1">
                          <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-[#ea580c] dark:text-[#f97316]">
                            Engineering Takeaway &amp; Cost/Performance Trade-Off
                          </h4>
                          <p className="text-xs text-foreground/90 leading-relaxed font-sans">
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

              {/* TAB 5: 5-QUESTION EXPERIMENT EVALUATION QUIZZES */}
              {activeTab === "quizzes" && (() => {
                const currentQuizExp = experiments.find((e) => e.id === selectedQuizExpId) || experiments[0];
                const activeQuiz = currentQuizExp
                  ? (QUIZZES_DATA[currentQuizExp.quizId] || getQuizForExperiment(currentQuizExp.id, currentQuizExp.title))
                  : Object.values(QUIZZES_DATA)[0];

                return (
                  <div className="space-y-8">
                    {/* Section 1: Interactive 5-Question Lab Assessment */}
                    <Card className="border-border bg-card shadow-xs p-6 space-y-6 rounded-lg">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border/60 pb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs font-mono bg-primary/10 text-primary border-primary/20 rounded-lg">
                              {lab.id === "c-programming" ? "Weekly Evaluation Assessment" : "5-Question Assessment"}
                            </Badge>
                            <Badge variant="outline" className="text-xs font-mono text-[#059669] dark:text-emerald-400 border-emerald-500/30 bg-emerald-500/10 rounded-lg">
                              Passing: 80% (4/5)
                            </Badge>
                          </div>
                          <CardTitle className="text-xl sm:text-2xl font-bold text-primary font-heading flex items-center gap-2">
                            <Award className="h-5 w-5 text-amber-500" />
                            <span>{lab.name} — Evaluation Tests</span>
                          </CardTitle>
                          <CardDescription className="text-xs mt-1">
                            Select an assessment below to test your conceptual and complexity mastery with instant scoring synced to your student profile and faculty admin roster.
                          </CardDescription>
                        </div>
                      </div>

                      {/* Experiment Selector Pills */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block">
                          Select Assessment ({experiments.length} Available):
                        </label>
                        <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1">
                          {experiments.map((exp, idx) => {
                            const isSelected = (selectedQuizExpId || experiments[0]?.id) === exp.id;
                            return (
                              <button
                                key={exp.id}
                                type="button"
                                onClick={() => setSelectedQuizExpId(exp.id)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border flex items-center gap-1.5 cursor-pointer ${
                                  isSelected
                                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                                    : "bg-card hover:bg-muted text-muted-foreground hover:text-foreground border-border"
                                }`}
                              >
                                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-lg ${
                                  isSelected ? "bg-white/20 text-white" : "bg-muted text-foreground"
                                }`}>
                                  {lab.id === "c-programming" ? `Week ${idx + 1}` : `Exp ${idx + 1}`}
                                </span>
                                <span>{exp.title}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Render Interactive Quiz Engine */}
                      {activeQuiz ? (
                        <div className="pt-2">
                          <QuizEngine key={activeQuiz.id} quiz={activeQuiz} />
                        </div>
                      ) : (
                        <div className="p-8 text-center text-sm text-muted-foreground bg-muted/20 rounded-lg border border-border">
                          Select an assessment above to launch its evaluation quiz.
                        </div>
                      )}
                    </Card>
                  </div>
                );
              })()}

              {/* TAB 6: COURSE ALIGNMENT (Screenshot 112924 & Official Portal) */}
              {activeTab === "course-alignment" && (
                <div className="space-y-6">
                  {lab.id === "artificial-intelligence" ? (
                    <Card className="border-border bg-card shadow-xs rounded-lg">
                      <CardHeader className="pb-3 border-b border-border/50">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-5 w-5 text-primary" />
                          <h2 className="text-2xl sm:text-3xl font-normal text-primary font-sans">
                            {lab.name}
                          </h2>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4 pt-6 text-sm leading-relaxed text-muted-foreground">
                        <p className="text-foreground text-sm font-normal">
                          The syllabi of this lab aligns to the following university courses (as specified on the official Virtual Labs portal):
                        </p>
                        <div className="space-y-3 font-sans text-sm text-foreground pt-1">
                          <div className="p-3.5 bg-muted/20 border border-border flex items-start gap-3">
                            <span className="flex items-center justify-center h-6 w-6 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold shrink-0 mt-0.5">1</span>
                            <div>
                              <h4 className="font-bold text-foreground">Pondicherry University</h4>
                              <p className="text-xs text-muted-foreground">Course: Artificial Intelligence (Computer Science &amp; Engineering)</p>
                            </div>
                          </div>
                          <div className="p-3.5 bg-muted/20 border border-border flex items-start gap-3">
                            <span className="flex items-center justify-center h-6 w-6 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold shrink-0 mt-0.5">2</span>
                            <div>
                              <h4 className="font-bold text-foreground">Jawaharlal Nehru Technological University (JNTU)</h4>
                              <p className="text-xs text-muted-foreground">Course: Artificial Intelligence (B.Tech CSE / IT)</p>
                            </div>
                          </div>
                          <div className="p-3.5 bg-muted/20 border border-border flex items-start gap-3">
                            <span className="flex items-center justify-center h-6 w-6 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold shrink-0 mt-0.5">3</span>
                            <div>
                              <h4 className="font-bold text-foreground">Malla Reddy College of Engineering and Technology (MRCET)</h4>
                              <p className="text-xs text-muted-foreground">Course: Artificial Intelligence Laboratory</p>
                            </div>
                          </div>
                          <div className="p-3.5 bg-muted/20 border border-border flex items-start gap-3">
                            <span className="flex items-center justify-center h-6 w-6 rounded-lg bg-[#ea580c]/10 text-[#ea580c] font-mono text-xs font-bold shrink-0 mt-0.5">4</span>
                            <div>
                              <h4 className="font-bold text-foreground">Anna University / V.S.B. Engineering College</h4>
                              <p className="text-xs text-muted-foreground">Course: Artificial Intelligence and Machine Learning Laboratory (B.Tech AI&amp;DS, Regulation 2021/2023)</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="border-border bg-card shadow-xs rounded-lg">
                      <CardHeader className="pb-2">
                        <h2 className="text-2xl sm:text-3xl font-normal text-primary font-sans">
                          {lab.name}
                        </h2>
                      </CardHeader>
                      <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                        <p className="text-foreground text-sm font-normal">
                          The syllabi of this lab aligns to the following course in the AICTE / Anna University model curriculum:
                        </p>
                        <ol className="list-decimal pl-6 space-y-2 text-foreground font-sans text-sm">
                          <li>
                            <strong>{manual ? manual.courseTitle : lab.name}</strong> ({manual ? manual.courseCode : (lab.code || "PEC-CS-SXXX")}) is a mandatory laboratory practical course in {manual ? manual.department : "Artificial Intelligence and Data Science"}.
                          </li>
                          <li>
                            <strong>{manual ? manual.institution : "V.S.B. Engineering College"}</strong> autonomous curriculum under {manual ? manual.regulation : "Anna University Regulation 2021/2023"}.
                          </li>
                          <li>
                            <strong>Academic Session:</strong> {manual ? manual.academicYear : "Academic Practical Curriculum"} mapped with Bloom&apos;s Taxonomy levels K3, K4, and K6.
                          </li>
                        </ol>
                      </CardContent>
                    </Card>
                  )}

                  <CourseAlignmentCard />
                </div>
              )}

              {/* TAB 7: RESOURCES & TUTORIALS */}
              {activeTab === "resources" && (
                <div className="space-y-6">
                  <Card className="border-border bg-card shadow-xs rounded-lg overflow-hidden">
                    <CardHeader className="pb-4 border-b border-border/60">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <Badge variant="outline" className="text-xs font-mono bg-primary/10 text-primary border-primary/25 rounded-md">
                              In-App Study Material
                            </Badge>
                            <Badge variant="outline" className="text-xs font-mono border-emerald-500/30 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 rounded-md">
                              GeeksforGeeks
                            </Badge>
                            <Badge variant="outline" className="text-xs font-mono border-border text-accent-foreground bg-accent rounded-md">
                              W3Schools
                            </Badge>
                          </div>
                          <CardTitle className="text-xl sm:text-2xl font-bold text-foreground font-heading">
                            {lab.name} — Handbooks &amp; Interactive Tutorials
                          </CardTitle>
                          <CardDescription className="text-xs mt-1">
                            Click any study guide, GeeksforGeeks handbook, or W3Schools tutorial below to open it directly inside the Virtual Labs AI&amp;DS reader.
                          </CardDescription>
                        </div>

                        {/* Source Filter Buttons */}
                        <div className="flex items-center gap-1 p-1 bg-muted/60 rounded-lg border border-border shrink-0">
                          <button
                            type="button"
                            onClick={() => setResourceSourceFilter("ALL")}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                              resourceSourceFilter === "ALL"
                                ? "bg-primary text-primary-foreground shadow-2xs"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            All ({lab.resources?.length || 0})
                          </button>
                          <button
                            type="button"
                            onClick={() => setResourceSourceFilter("GeeksforGeeks")}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                              resourceSourceFilter === "GeeksforGeeks"
                                ? "bg-primary text-primary-foreground shadow-2xs"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            GeeksforGeeks
                          </button>
                          <button
                            type="button"
                            onClick={() => setResourceSourceFilter("W3Schools")}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                              resourceSourceFilter === "W3Schools"
                                ? "bg-primary text-primary-foreground shadow-2xs"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            W3Schools
                          </button>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {(lab.resources || [])
                          .filter((res) => resourceSourceFilter === "ALL" || res.source === resourceSourceFilter)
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
                                className="group w-full text-left p-5 rounded-lg bg-card hover:bg-accent/40 border border-border hover:border-primary/40 transition-colors shadow-2xs flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <div className="space-y-3 w-full">
                                  <div className="flex items-center justify-between gap-2">
                                    <Badge
                                      variant="outline"
                                      className={`text-[10px] font-bold font-mono rounded-md inline-flex items-center gap-1 ${
                                        isOfficial
                                          ? "bg-primary/10 text-primary border-primary/25"
                                          : isGfg
                                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30"
                                          : "bg-accent text-accent-foreground border-border"
                                      }`}
                                    >
                                      {isOfficial ? (
                                        <>
                                          <Award className="h-3 w-3" />
                                          <span>Official Manual</span>
                                        </>
                                      ) : isGfg ? (
                                        <>
                                          <BookOpen className="h-3 w-3" />
                                          <span>GeeksforGeeks Guide</span>
                                        </>
                                      ) : (
                                        <>
                                          <Code2 className="h-3 w-3" />
                                          <span>W3Schools Tutorial</span>
                                        </>
                                      )}
                                    </Badge>

                                    <Badge variant="outline" className="text-[10px] font-mono text-muted-foreground rounded-md">
                                      {res.category}
                                    </Badge>
                                  </div>

                                  <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                                    {res.title}
                                  </h4>

                                  <p className="text-xs text-muted-foreground leading-relaxed">
                                    {res.description}
                                  </p>
                                </div>

                                <div className="pt-3.5 mt-4 w-full border-t border-border/60 flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                                    <BookOpen className="h-3.5 w-3.5" />
                                    <span>Open In-App Reader</span>
                                  </span>
                                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-transform" />
                                </div>
                              </button>
                            );
                          })}
                      </div>

                      {/* In-App Curated Portal Quick Openers */}
                      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6 border-t border-border/60">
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
                          className="p-4 rounded-lg bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 block font-mono">
                              GeeksforGeeks Lab Materials
                            </span>
                            <p className="text-[11px] text-muted-foreground">
                              Theory, algorithms, code &amp; viva Q&amp;A
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded-md border border-emerald-500/30 shrink-0">
                            Read In-App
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
                          className="p-4 rounded-lg bg-accent/40 hover:bg-accent/70 border border-border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-primary block font-mono">
                              W3Schools In-App Guides
                            </span>
                            <p className="text-[11px] text-muted-foreground">
                              Interactive syntax cheatsheets &amp; tips
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-primary px-2.5 py-1 rounded-md border border-primary/30 shrink-0">
                            Read In-App
                          </span>
                        </button>

                        <div className="p-4 rounded-lg bg-muted/40 border border-border flex items-center justify-between gap-3 sm:col-span-2 lg:col-span-1">
                          <div className="space-y-0.5">
                            <span className="text-xs font-bold text-foreground block font-mono">
                              Resource Vault &amp; Notes
                            </span>
                            <p className="text-[11px] text-muted-foreground">
                              All academic lab materials &amp; guides
                            </p>
                          </div>
                          <Button asChild size="sm" variant="outline" className="text-xs border-border hover:border-primary/40 hover:text-primary font-semibold shrink-0 rounded-md">
                            <Link href="/resources">
                              Open Vault
                            </Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* TAB 8: FEEDBACK */}
              {activeTab === "feedback" && (
                <Card className="border-border bg-card shadow-xs rounded-lg">
                  <CardHeader className="pb-2">
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary font-heading tracking-tight">
                      {lab.name}
                    </h2>
                  </CardHeader>
                  <CardContent className="space-y-6 text-sm leading-relaxed max-w-3xl">
                    <div className="space-y-4 font-sans text-foreground">
                      <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4">
                        Feedback
                      </h3>
                      <p className="font-bold text-foreground">
                        Dear User,
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        Thanks for using Virtual Labs. Your opinion is valuable to us. To help us improve, we&apos;d like to ask you a few questions about your experience. It will only take 3 minutes and your answers will help us make Virtual Labs better for you and other users.
                      </p>

                      <div>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsShareModalOpen(true)}
                          className="h-9 px-4 text-xs font-semibold rounded-lg border-primary/40 text-primary hover:bg-primary/10 cursor-pointer"
                        >
                          Share Your Experience
                        </Button>
                      </div>

                      <div className="pt-2 text-foreground space-y-0.5">
                        <p>Thanks for your time!</p>
                        <p className="font-bold underline decoration-primary/50 underline-offset-4">
                          The Virtual Labs Team
                        </p>
                      </div>
                    </div>

                    {/* Dialog Modal Feedback */}
                    <Dialog open={isShareModalOpen} onOpenChange={setIsShareModalOpen}>
                      <DialogContent className="max-w-md rounded-lg p-6">
                        <DialogHeader>
                          <DialogTitle className="text-lg font-bold font-heading">Share Your Experience</DialogTitle>
                          <DialogDescription className="text-xs text-muted-foreground">
                            Help us improve Virtual Labs for all students and faculty.
                          </DialogDescription>
                        </DialogHeader>

                        {feedbackSent ? (
                          <div className="py-6 text-center space-y-2 text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-10 w-10 mx-auto" />
                            <p className="font-bold text-sm">Thank you for your feedback!</p>
                            <p className="text-xs text-muted-foreground">— The Virtual Labs Team</p>
                          </div>
                        ) : (
                          <form onSubmit={handleSendFeedback} className="space-y-4 pt-2">
                            <div className="space-y-1.5">
                              <span className="text-xs font-semibold block">Laboratory Rating (1 – 5)</span>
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
                                    className={`h-8 w-8 rounded-md text-xs font-bold border transition-colors cursor-pointer ${
                                      s === feedbackRating
                                        ? "bg-primary text-primary-foreground border-primary shadow-2xs"
                                        : "bg-muted/50 hover:bg-muted text-muted-foreground border-border"
                                    }`}
                                  >
                                    {s}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <label htmlFor="lab-feedback-textarea" className="text-xs font-semibold">
                                Your Review &amp; Suggestions
                              </label>
                              <Textarea
                                id="lab-feedback-textarea"
                                value={feedbackText}
                                onChange={(e) => setFeedbackText(e.target.value)}
                                placeholder="Type your feedback here regarding simulations or curriculum preparation..."
                                rows={4}
                                className="text-xs rounded-lg"
                                required
                              />
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="rounded-lg cursor-pointer"
                                onClick={() => setIsShareModalOpen(false)}
                              >
                                Cancel
                              </Button>
                              <Button type="submit" size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 shadow-xs rounded-lg cursor-pointer">
                                <Send className="h-3.5 w-3.5" /> Submit Experience
                              </Button>
                            </div>
                          </form>
                        )}
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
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
