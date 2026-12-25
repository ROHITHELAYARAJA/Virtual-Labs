"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  CodingProblem,
  CODING_PROBLEMS,
  CODING_SHEETS_META,
  SheetType
} from "@/data/coding-sheets";
import type { DoocsLanguage, DoocsSolution } from "@/data/doocs-solutions";
import { useAuth } from "@/context/auth-context";
import { NotesDialog } from "@/components/practice/notes-dialog";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from "@/components/ui/sheet";
import {
  CheckCircle2,
  Circle,
  Bookmark,
  ExternalLink,
  Search,
  BookOpen,
  FileText,
  Zap,
  Globe,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Code2,
  Copy,
  Check,
  Clock,
  HardDrive,
  Lightbulb,
  RotateCcw,
  Save,
  Sparkles,
  Trash2
} from "lucide-react";

const LANGUAGE_LABELS: Record<DoocsLanguage, string> = {
  python: "Python 3",
  java: "Java",
  cpp: "C++",
  sql: "MySQL"
};

const SHEET_ACCENTS: Record<
  SheetType,
  {
    activeBorder: string;
    activeBadge: string;
    activeDot: string;
    bar: string;
    tag: string;
  }
> = {
  "top-interview-150": {
    activeBorder:
      "border-indigo-600 dark:border-indigo-500 ring-2 ring-indigo-500/20 shadow-md shadow-indigo-950/5",
    activeBadge:
      "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/80",
    activeDot: "bg-indigo-600 dark:bg-indigo-400",
    bar: "[&>div]:bg-indigo-600 dark:[&>div]:bg-indigo-500",
    tag: "Core DSA"
  },
  "leetcode-75": {
    activeBorder:
      "border-emerald-600 dark:border-emerald-500 ring-2 ring-emerald-500/20 shadow-md shadow-emerald-950/5",
    activeBadge:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/80",
    activeDot: "bg-emerald-600 dark:bg-emerald-400",
    bar: "[&>div]:bg-emerald-600 dark:[&>div]:bg-emerald-500",
    tag: "High-Signal"
  },
  "sql-50": {
    activeBorder:
      "border-amber-500 dark:border-amber-400 ring-2 ring-amber-500/20 shadow-md shadow-amber-950/5",
    activeBadge:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/80",
    activeDot: "bg-amber-500 dark:bg-amber-400",
    bar: "[&>div]:bg-amber-500 dark:[&>div]:bg-amber-400",
    tag: "Database SQL"
  }
};

export function CodingSheetsView() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const { student, toggleProblemCompleted, toggleProblemStarred, saveProblemNote } = useAuth();

  const [activeSheet, setActiveSheet] = useState<SheetType>("top-interview-150");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [selectedCompany, setSelectedCompany] = useState<string>("ALL");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(25);

  const [activeNoteProblem, setActiveNoteProblem] = useState<CodingProblem | null>(null);

  // Doocs Notes & Solution Drawer state (lazy-loaded on first open)
  const [activeSolutionProblem, setActiveSolutionProblem] = useState<CodingProblem | null>(null);
  const [drawerTab, setDrawerTab] = useState<"solution" | "notes">("solution");
  const [doocsData, setDoocsData] = useState<Record<string, DoocsSolution> | null>(null);
  const [doocsLoading, setDoocsLoading] = useState(false);
  const [selectedLang, setSelectedLang] = useState<DoocsLanguage>("python");
  const [copiedCode, setCopiedCode] = useState(false);
  const [drawerNoteText, setDrawerNoteText] = useState("");
  const [drawerNoteSaved, setDrawerNoteSaved] = useState(false);
  const doocsLoadStarted = useRef(false);

  const completedSet = useMemo(
    () => new Set(mounted ? student?.completedProblems || [] : []),
    [mounted, student?.completedProblems]
  );
  const starredSet = useMemo(
    () => new Set(mounted ? student?.starredProblems || [] : []),
    [mounted, student?.starredProblems]
  );
  const notesMap = useMemo(
    () => (mounted ? student?.problemNotes || {} : {}),
    [mounted, student?.problemNotes]
  );

  // Load doocs solutions bundle on demand when drawer opens
  useEffect(() => {
    if (!activeSolutionProblem || doocsData || doocsLoadStarted.current) return;
    doocsLoadStarted.current = true;
    setDoocsLoading(true);
    import("@/data/doocs-solutions")
      .then((mod) => {
        setDoocsData(mod.DOOCS_SOLUTIONS);
      })
      .finally(() => {
        setDoocsLoading(false);
      });
  }, [activeSolutionProblem, doocsData]);

  const activeDoocsSolution = useMemo(() => {
    if (!activeSolutionProblem || !doocsData) return null;
    return doocsData[activeSolutionProblem.slug] || null;
  }, [activeSolutionProblem, doocsData]);

  const availableLanguages = useMemo<DoocsLanguage[]>(() => {
    if (!activeDoocsSolution) return [];
    const order: DoocsLanguage[] = activeSolutionProblem?.sheet.includes("sql-50")
      ? ["sql", "python"]
      : ["python", "java", "cpp", "sql"];
    return order.filter((lang) => Boolean(activeDoocsSolution.code[lang]));
  }, [activeDoocsSolution, activeSolutionProblem]);

  useEffect(() => {
    if (availableLanguages.length > 0 && !availableLanguages.includes(selectedLang)) {
      setSelectedLang(availableLanguages[0]);
    }
  }, [availableLanguages, selectedLang]);

  useEffect(() => {
    if (!activeSolutionProblem) return;
    setDrawerNoteText(notesMap[activeSolutionProblem.id]?.note || "");
    setDrawerNoteSaved(false);
    setCopiedCode(false);
  }, [activeSolutionProblem, notesMap]);

  const openSolutionDrawer = (problem: CodingProblem, initialTab: "solution" | "notes" = "solution") => {
    setActiveSolutionProblem(problem);
    setDrawerTab(initialTab);
    setCopiedCode(false);
    setDrawerNoteSaved(false);
  };

  const handleCopyCode = async (codeText: string) => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSaveDrawerNote = () => {
    if (!activeSolutionProblem) return;
    saveProblemNote(activeSolutionProblem.id, drawerNoteText);
    setDrawerNoteSaved(true);
    setTimeout(() => setDrawerNoteSaved(false), 1500);
  };

  const sheetProblems = useMemo(() => {
    return CODING_PROBLEMS.filter((p) => p.sheet.includes(activeSheet));
  }, [activeSheet]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    sheetProblems.forEach((p) => set.add(p.category));
    return ["ALL", ...Array.from(set)];
  }, [sheetProblems]);

  const companies = useMemo(() => {
    const counts = new Map<string, number>();
    sheetProblems.forEach((p) => {
      const seen = new Set([...p.productCompanies, ...p.serviceCompanies]);
      seen.forEach((c) => counts.set(c, (counts.get(c) || 0) + 1));
    });
    return [
      "ALL",
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 18)
        .map(([name]) => name)
    ];
  }, [sheetProblems]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "ALL" ||
    selectedDifficulty !== "ALL" ||
    selectedStatus !== "ALL" ||
    selectedCompany !== "ALL";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("ALL");
    setSelectedDifficulty("ALL");
    setSelectedStatus("ALL");
    setSelectedCompany("ALL");
    setCurrentPage(1);
  };

  const filteredProblems = useMemo(() => {
    return sheetProblems.filter((p) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesCat = p.category.toLowerCase().includes(q);
        const matchesNum = p.problemNumber.toString().includes(q);
        const matchesCompany = [...p.productCompanies, ...p.serviceCompanies].some((c) =>
          c.toLowerCase().includes(q)
        );
        if (!matchesTitle && !matchesCat && !matchesNum && !matchesCompany) return false;
      }

      if (selectedCategory !== "ALL" && p.category !== selectedCategory) return false;
      if (selectedDifficulty !== "ALL" && p.difficulty !== selectedDifficulty) return false;

      if (selectedStatus === "SOLVED" && !completedSet.has(p.id)) return false;
      if (selectedStatus === "UNSOLVED" && completedSet.has(p.id)) return false;
      if (selectedStatus === "STARRED" && !starredSet.has(p.id)) return false;

      if (selectedCompany !== "ALL") {
        const hasCompany = [...p.productCompanies, ...p.serviceCompanies].some((c) =>
          c.toLowerCase().includes(selectedCompany.toLowerCase())
        );
        if (!hasCompany) return false;
      }

      return true;
    });
  }, [
    sheetProblems,
    searchQuery,
    selectedCategory,
    selectedDifficulty,
    selectedStatus,
    selectedCompany,
    completedSet,
    starredSet
  ]);

  const totalItems = filteredProblems.length;
  const effectivePageSize = pageSize === -1 ? totalItems : pageSize;
  const totalPages = Math.max(1, Math.ceil(totalItems / (effectivePageSize || 1)));
  const validPage = Math.min(Math.max(1, currentPage), totalPages);

  const paginatedProblems = useMemo(() => {
    if (pageSize === -1) return filteredProblems;
    const start = (validPage - 1) * pageSize;
    return filteredProblems.slice(start, start + pageSize);
  }, [filteredProblems, validPage, pageSize]);

  const stats = useMemo(() => {
    const total = sheetProblems.length;
    let solved = 0;
    let easySolved = 0;
    let easyTotal = 0;
    let medSolved = 0;
    let medTotal = 0;
    let hardSolved = 0;
    let hardTotal = 0;
    let starredCount = 0;

    sheetProblems.forEach((p) => {
      const isDone = completedSet.has(p.id);
      if (isDone) solved++;
      if (starredSet.has(p.id)) starredCount++;

      if (p.difficulty === "Easy") {
        easyTotal++;
        if (isDone) easySolved++;
      } else if (p.difficulty === "Medium") {
        medTotal++;
        if (isDone) medSolved++;
      } else if (p.difficulty === "Hard") {
        hardTotal++;
        if (isDone) hardSolved++;
      }
    });

    const percent = total > 0 ? Math.round((solved / total) * 100) : 0;

    return {
      total,
      solved,
      easySolved,
      easyTotal,
      medSolved,
      medTotal,
      hardSolved,
      hardTotal,
      starredCount,
      percent
    };
  }, [sheetProblems, completedSet, starredSet]);

  const currentMeta = CODING_SHEETS_META[activeSheet];
  const currentAccent = SHEET_ACCENTS[activeSheet];

  return (
    <div className="space-y-6">
      {/* ============================================================== */}
      {/* 1. HERO HEADER & STUDY PLAN SELECTOR                           */}
      {/* ============================================================== */}
      <div className="space-y-4">
        <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 dark:from-slate-950 dark:via-slate-900/95 dark:to-indigo-950/30 p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className="text-[11px] font-mono uppercase tracking-wide bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800"
                >
                  Official LeetCode Study Plans
                </Badge>
                <Badge
                  variant="outline"
                  className="text-[11px] font-mono bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/80"
                >
                  <Sparkles className="h-3 w-3 mr-1" />
                  doocs/leetcode Notes &amp; Solutions
                </Badge>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black font-heading tracking-tight text-slate-900 dark:text-slate-50">
                Master Coding Interview Sheets
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                Verified 100% parity with official Top Interview 150, LeetCode 75, and Top SQL 50 manifests — enriched with key intuition, complexity analysis, multi-language reference solutions, company tags, bookmarks, and personal revision notes.
              </p>
            </div>

            {/* Progress Capsule */}
            <div className="p-4 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col gap-3 min-w-[270px] shrink-0">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 block font-mono">
                    Active Sheet Progress
                  </span>
                  <span className="text-2xl font-black text-slate-900 dark:text-slate-50 font-mono tabular-nums">
                    {stats.solved}
                    <span className="text-sm font-semibold text-slate-400 dark:text-slate-500">
                      {" "}/ {stats.total}
                    </span>
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold font-mono tabular-nums bg-indigo-50 text-indigo-700 border border-indigo-200/80 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800">
                  {stats.percent}%
                </span>
              </div>
              <Progress
                value={stats.percent}
                className={`h-2 bg-slate-200/80 dark:bg-slate-800 ${currentAccent.bar}`}
              />
              <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  {stats.total - stats.solved} remaining
                </span>
                <span className="text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1">
                  <Bookmark className="h-3 w-3 fill-current" />
                  {stats.starredCount} starred
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Master Sheet Switcher Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(["top-interview-150", "leetcode-75", "sql-50"] as SheetType[]).map((sheetKey) => {
            const meta = CODING_SHEETS_META[sheetKey];
            const accent = SHEET_ACCENTS[sheetKey];
            const isActive = activeSheet === sheetKey;
            const sheetCount = CODING_PROBLEMS.filter((p) => p.sheet.includes(sheetKey)).length;
            const sheetSolved = CODING_PROBLEMS.filter(
              (p) => p.sheet.includes(sheetKey) && completedSet.has(p.id)
            ).length;

            return (
              <button
                key={sheetKey}
                type="button"
                onClick={() => {
                  setActiveSheet(sheetKey);
                  setSelectedCategory("ALL");
                  setSelectedCompany("ALL");
                  setCurrentPage(1);
                }}
                className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between gap-2.5 cursor-pointer ${
                  isActive
                    ? `bg-white dark:bg-slate-900 ${accent.activeBorder}`
                    : "bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-900/70"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant="outline"
                    className={`text-[10px] font-mono font-bold uppercase tracking-wide ${
                      isActive
                        ? accent.activeBadge
                        : "text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {accent.tag} · {sheetCount} Qs
                  </Badge>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                      {sheetSolved}/{sheetCount}
                    </span>
                    {isActive && (
                      <span className={`h-2 w-2 rounded-full ${accent.activeDot}`} />
                    )}
                  </div>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-50">
                    {meta.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                    {meta.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. VERIFIED STUDY & PRACTICE HUBS BAR                          */}
      {/* ============================================================== */}
      <Card className="border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/60 p-3.5 sm:p-4 rounded-2xl shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 shrink-0">
              <Globe className="h-4 w-4" />
            </span>
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                Curated Practice &amp; Reference Hubs
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Submit solutions on LeetCode and explore open-source multi-language explanations:
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-8 text-xs font-semibold gap-1.5 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-amber-400 dark:hover:border-amber-500"
            >
              <a href="https://leetcode.com/studyplan/" target="_blank" rel="noopener noreferrer">
                <span className="text-amber-600 dark:text-amber-400 font-bold font-mono">LC</span>
                LeetCode Study Plans
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-8 text-xs font-semibold gap-1.5 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-500"
            >
              <a href="https://github.com/doocs/leetcode" target="_blank" rel="noopener noreferrer">
                <Code2 className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                doocs/leetcode
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-8 text-xs font-semibold gap-1.5 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-400 dark:hover:border-emerald-500"
            >
              <a href="https://www.geeksforgeeks.org/" target="_blank" rel="noopener noreferrer">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">GFG</span>
                GeeksforGeeks
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </Button>
          </div>
        </div>
      </Card>

      {/* ============================================================== */}
      {/* 3. METRICS BREAKDOWN & FILTER CONTROLS                         */}
      {/* ============================================================== */}
      <div className="space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">
              Total Problems
            </span>
            <div className="flex items-baseline justify-between font-mono tabular-nums">
              <span className="text-xl font-black text-slate-900 dark:text-slate-50">
                {stats.total}
              </span>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                {stats.solved} solved
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-emerald-900/60 shadow-xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-mono">
              Easy
            </span>
            <div className="flex items-baseline justify-between font-mono tabular-nums">
              <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                {stats.easySolved}
                <span className="text-xs font-semibold text-emerald-600/50 dark:text-emerald-400/50">
                  {" "}/ {stats.easyTotal}
                </span>
              </span>
              <span className="text-xs text-emerald-700/80 dark:text-emerald-300/80">
                {stats.easyTotal > 0 ? Math.round((stats.easySolved / stats.easyTotal) * 100) : 0}%
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-amber-900/60 shadow-xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 font-mono">
              Medium
            </span>
            <div className="flex items-baseline justify-between font-mono tabular-nums">
              <span className="text-xl font-black text-amber-600 dark:text-amber-400">
                {stats.medSolved}
                <span className="text-xs font-semibold text-amber-600/50 dark:text-amber-400/50">
                  {" "}/ {stats.medTotal}
                </span>
              </span>
              <span className="text-xs text-amber-700/80 dark:text-amber-300/80">
                {stats.medTotal > 0 ? Math.round((stats.medSolved / stats.medTotal) * 100) : 0}%
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-rose-200/80 dark:border-rose-900/60 shadow-xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 font-mono">
              Hard
            </span>
            <div className="flex items-baseline justify-between font-mono tabular-nums">
              <span className="text-xl font-black text-rose-600 dark:text-rose-400">
                {stats.hardSolved}
                <span className="text-xs font-semibold text-rose-600/50 dark:text-rose-400/50">
                  {" "}/ {stats.hardTotal}
                </span>
              </span>
              <span className="text-xs text-rose-700/80 dark:text-rose-300/80">
                {stats.hardTotal > 0 ? Math.round((stats.hardSolved / stats.hardTotal) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <Card className="border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 p-3.5 rounded-2xl shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5">
            <div className="relative sm:col-span-2 lg:col-span-4">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search title, #number, topic, or company..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9 text-xs rounded-xl bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 h-9 focus-visible:ring-indigo-500"
              />
            </div>

            <div className="lg:col-span-2">
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full h-9 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 px-2.5 text-xs text-slate-800 dark:text-slate-200 font-mono focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30"
              >
                <option value="ALL">All Topics ({sheetProblems.length})</option>
                {categories
                  .filter((c) => c !== "ALL")
                  .map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={selectedCompany}
                onChange={(e) => {
                  setSelectedCompany(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full h-9 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 px-2.5 text-xs text-slate-800 dark:text-slate-200 font-mono focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30"
              >
                <option value="ALL">All Companies</option>
                {companies
                  .filter((c) => c !== "ALL")
                  .map((comp) => (
                    <option key={comp} value={comp}>
                      {comp}
                    </option>
                  ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={selectedDifficulty}
                onChange={(e) => {
                  setSelectedDifficulty(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full h-9 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 px-2.5 text-xs text-slate-800 dark:text-slate-200 font-mono focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30"
              >
                <option value="ALL">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="lg:col-span-2 flex items-center gap-1.5">
              <select
                value={selectedStatus}
                onChange={(e) => {
                  setSelectedStatus(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full h-9 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 px-2.5 text-xs text-slate-800 dark:text-slate-200 font-mono focus:outline-hidden focus:ring-2 focus:ring-indigo-500/30"
              >
                <option value="ALL">All Statuses</option>
                <option value="SOLVED">Solved Only</option>
                <option value="UNSOLVED">Unsolved Only</option>
                <option value="STARRED">Starred Only</option>
              </select>

              {hasActiveFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  title="Reset all filters"
                  className="h-9 px-2 rounded-xl text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* ============================================================== */}
      {/* 4. MASTER INTERACTIVE PRACTICE TABLE                           */}
      {/* ============================================================== */}
      <Card className="border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-3.5 sm:p-4 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="font-bold text-sm sm:text-base font-heading text-slate-900 dark:text-slate-50">
              {currentMeta.title}
            </h3>
            <Badge
              variant="outline"
              className="text-[11px] font-mono tabular-nums border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300"
            >
              {paginatedProblems.length} / {filteredProblems.length} shown ({sheetProblems.length} total)
            </Badge>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-mono mr-1">
              <span>Rows:</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="h-7 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 px-2 text-xs text-slate-800 dark:text-slate-200 font-mono tabular-nums"
              >
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
                <option value="-1">All ({filteredProblems.length})</option>
              </select>
            </div>

            {totalPages > 1 && pageSize !== -1 && (
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={validPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="h-7 w-7 p-0 rounded-lg border-slate-200 dark:border-slate-700"
                  title="Previous Page"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </Button>
                <span className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-200 px-2">
                  {validPage} / {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={validPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="h-7 w-7 p-0 rounded-lg border-slate-200 dark:border-slate-700"
                  title="Next Page"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="overflow-x-auto max-w-full">
          <table className="w-full text-left text-xs border-collapse min-w-[980px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/70 border-b border-slate-200/90 dark:border-slate-800 text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 select-none">
                <th className="py-3 px-2.5 text-center w-11">Done</th>
                <th className="py-3 px-2 text-center w-11">Star</th>
                <th className="py-3 px-2 w-14">No.</th>
                <th className="py-3 px-3 min-w-[270px]">Problem &amp; Quick Actions</th>
                <th className="py-3 px-3 min-w-[140px]">Topic</th>
                <th className="py-3 px-2.5 text-center w-24">Difficulty</th>
                <th className="py-3 px-2 text-center w-16">Score</th>
                <th className="py-3 px-3 min-w-[165px]">Product Companies</th>
                <th className="py-3 px-3 min-w-[140px]">Service Companies</th>
                <th className="py-3 px-2 text-center w-24">References</th>
                <th className="py-3 px-3 text-center w-28">Study Guide</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {paginatedProblems.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-12 text-center text-slate-500 dark:text-slate-400">
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      No problems match your current filters.
                    </p>
                    <p className="text-xs mt-1">
                      Try clearing a filter or broadening your search query.
                    </p>
                  </td>
                </tr>
              ) : (
                paginatedProblems.map((problem) => {
                  const isCompleted = completedSet.has(problem.id);
                  const isStarred = starredSet.has(problem.id);
                  const hasNotes = Boolean(notesMap[problem.id]?.note);

                  return (
                    <tr
                      key={problem.id}
                      className={`hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors ${
                        isCompleted ? "bg-emerald-50/40 dark:bg-emerald-950/15" : ""
                      }`}
                    >
                      <td className="py-2.5 px-2.5 text-center">
                        <button
                          type="button"
                          onClick={() => toggleProblemCompleted(problem.id)}
                          className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          title={isCompleted ? "Mark as Incomplete" : "Mark as Solved"}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 fill-emerald-500/15" />
                          ) : (
                            <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 hover:text-indigo-500" />
                          )}
                        </button>
                      </td>

                      <td className="py-2.5 px-2 text-center">
                        <button
                          type="button"
                          onClick={() => toggleProblemStarred(problem.id)}
                          className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          title={isStarred ? "Remove Bookmark" : "Bookmark for Revision"}
                        >
                          <Bookmark
                            className={`h-4 w-4 transition-colors ${
                              isStarred
                                ? "text-amber-500 fill-amber-400"
                                : "text-slate-300 dark:text-slate-600 hover:text-amber-500"
                            }`}
                          />
                        </button>
                      </td>

                      <td className="py-2.5 px-2 font-mono tabular-nums text-slate-500 dark:text-slate-400 font-semibold">
                        #{problem.problemNumber}
                      </td>

                      <td className="py-2.5 px-3 font-medium">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <a
                            href={problem.leetcodeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-slate-900 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold transition-colors group"
                          >
                            <span
                              className={
                                isCompleted
                                  ? "line-through text-slate-400 dark:text-slate-500"
                                  : ""
                              }
                            >
                              {problem.title}
                            </span>
                            <ExternalLink className="h-3 w-3 opacity-35 group-hover:opacity-100 text-indigo-500 shrink-0" />
                          </a>

                          <button
                            type="button"
                            onClick={() => setActiveNoteProblem(problem)}
                            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono border transition-colors cursor-pointer ${
                              hasNotes
                                ? "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800 font-bold"
                                : "bg-slate-50 text-slate-500 border-slate-200/80 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-700/80 hover:text-indigo-600 hover:border-indigo-300"
                            }`}
                            title="Open / Edit Personal Notes"
                          >
                            <FileText className="h-2.5 w-2.5" />
                            <span>{hasNotes ? "Note" : "+Note"}</span>
                          </button>

                          {problem.visualizerUrl && (
                            <Link
                              href={problem.visualizerUrl}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-bold hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors"
                              title="Launch Interactive Step Visualizer Studio"
                            >
                              <Zap className="h-2.5 w-2.5" />
                              <span>Visualize</span>
                            </Link>
                          )}
                        </div>
                      </td>

                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/90 text-[10px] font-mono border border-slate-200/80 dark:border-slate-700/70 text-slate-700 dark:text-slate-300 font-medium whitespace-nowrap">
                          {problem.category}
                        </span>
                      </td>

                      <td className="py-2.5 px-2.5 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase inline-block ${
                            problem.difficulty === "Easy"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/70"
                              : problem.difficulty === "Medium"
                              ? "bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/70"
                              : "bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/70"
                          }`}
                        >
                          {problem.difficulty}
                        </span>
                      </td>

                      <td className="py-2.5 px-2 text-center font-mono tabular-nums font-bold">
                        <span
                          className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] ${
                            problem.importanceRating >= 9.5
                              ? "bg-amber-50 text-amber-700 border border-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60"
                              : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {problem.importanceRating.toFixed(1)}
                        </span>
                      </td>

                      <td className="py-2.5 px-3">
                        <div className="flex flex-wrap gap-1 max-w-[190px]">
                          {problem.productCompanies.slice(0, 3).map((comp, idx) => (
                            <span
                              key={idx}
                              className="px-1.5 py-0.5 rounded bg-indigo-50/80 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60 text-[9px] font-mono font-medium"
                            >
                              {comp}
                            </span>
                          ))}
                          {problem.productCompanies.length > 3 && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[9px] font-mono tabular-nums">
                              +{problem.productCompanies.length - 3}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-2.5 px-3">
                        <div className="flex flex-wrap gap-1 max-w-[155px]">
                          {problem.serviceCompanies.slice(0, 2).map((comp, idx) => (
                            <span
                              key={idx}
                              className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 dark:bg-slate-800/90 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 text-[9px] font-mono font-medium"
                            >
                              {comp}
                            </span>
                          ))}
                          {problem.serviceCompanies.length > 2 && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[9px] font-mono tabular-nums">
                              +{problem.serviceCompanies.length - 2}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-2.5 px-2 text-center">
                        <div className="inline-flex items-center gap-1">
                          {problem.takeUForwardUrl && (
                            <a
                              href={problem.takeUForwardUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="TakeUForward Article"
                              className="px-1.5 py-0.5 rounded bg-amber-50 hover:bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:hover:bg-amber-950/70 dark:text-amber-300 font-bold font-mono text-[9px] border border-amber-200/80 dark:border-amber-800/60 transition-colors"
                            >
                              TUF
                            </a>
                          )}
                          {problem.gfgUrl && (
                            <a
                              href={problem.gfgUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="GeeksforGeeks Tutorial"
                              className="px-1.5 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/70 dark:text-emerald-300 font-bold font-mono text-[9px] border border-emerald-200/80 dark:border-emerald-800/60 transition-colors"
                            >
                              GFG
                            </a>
                          )}
                          {!problem.takeUForwardUrl && !problem.gfgUrl && (
                            <a
                              href={problem.leetcodeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Solve on LeetCode"
                              className="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 font-bold font-mono text-[9px] border border-slate-200 dark:border-slate-700 transition-colors"
                            >
                              LC
                            </a>
                          )}
                        </div>
                      </td>

                      <td className="py-2.5 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => openSolutionDrawer(problem, "solution")}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border border-indigo-200 dark:border-indigo-800/80 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                          title="Open Notes & Solution (doocs)"
                        >
                          <BookOpen className="h-3 w-3" />
                          <span>Guide</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Pagination Bar */}
        {totalPages > 1 && pageSize !== -1 && (
          <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-900/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono tabular-nums">
              Page {validPage} of {totalPages} ({filteredProblems.length} questions)
            </span>

            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                disabled={validPage <= 1}
                onClick={() => setCurrentPage(1)}
                className="h-7 w-7 p-0 rounded-lg border-slate-200 dark:border-slate-700"
                title="First Page"
              >
                <ChevronsLeft className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={validPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="h-7 w-7 p-0 rounded-lg border-slate-200 dark:border-slate-700"
                title="Previous Page"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </Button>
              <span className="font-mono tabular-nums px-2 text-slate-900 dark:text-slate-100 font-bold">
                {validPage}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={validPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="h-7 w-7 p-0 rounded-lg border-slate-200 dark:border-slate-700"
                title="Next Page"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={validPage >= totalPages}
                onClick={() => setCurrentPage(totalPages)}
                className="h-7 w-7 p-0 rounded-lg border-slate-200 dark:border-slate-700"
                title="Last Page"
              >
                <ChevronsRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* ============================================================== */}
      {/* 5. INTERACTIVE NOTES & SOLUTION (DOOCS) DRAWER                 */}
      {/* ============================================================== */}
      <Sheet
        open={Boolean(activeSolutionProblem)}
        onOpenChange={(open) => {
          if (!open) setActiveSolutionProblem(null);
        }}
      >
        <SheetContent
          side="right"
          className="w-full sm:max-w-2xl overflow-y-auto bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 p-0 flex flex-col"
        >
          {activeSolutionProblem && (
            <>
              {/* Sticky Drawer Header */}
              <div className="sticky top-0 z-10 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <SheetHeader className="space-y-2 text-left pr-6">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge
                      variant="outline"
                      className="text-[10px] font-mono uppercase bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800"
                    >
                      Notes &amp; Solution (doocs)
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-[10px] font-mono tabular-nums border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                    >
                      #{activeSolutionProblem.problemNumber}
                    </Badge>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase ${
                        activeSolutionProblem.difficulty === "Easy"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/70"
                          : activeSolutionProblem.difficulty === "Medium"
                          ? "bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/70"
                          : "bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/70"
                      }`}
                    >
                      {activeSolutionProblem.difficulty}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-600 dark:text-slate-300">
                      {activeSolutionProblem.category}
                    </span>
                  </div>
                  <SheetTitle className="text-lg sm:text-xl font-bold font-heading text-slate-900 dark:text-slate-50">
                    {activeSolutionProblem.title}
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Study notes, key intuition, complexity analysis, and multi-language reference solutions sourced from doocs/leetcode.
                  </SheetDescription>
                </SheetHeader>

                {/* Quick Status & External Link Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => toggleProblemCompleted(activeSolutionProblem.id)}
                    className={`h-8 text-xs font-semibold gap-1.5 rounded-xl ${
                      completedSet.has(activeSolutionProblem.id)
                        ? "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {completedSet.has(activeSolutionProblem.id) ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Circle className="h-3.5 w-3.5" />
                    )}
                    {completedSet.has(activeSolutionProblem.id) ? "Solved" : "Mark Solved"}
                  </Button>

                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => toggleProblemStarred(activeSolutionProblem.id)}
                    className={`h-8 text-xs font-semibold gap-1.5 rounded-xl ${
                      starredSet.has(activeSolutionProblem.id)
                        ? "bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${
                        starredSet.has(activeSolutionProblem.id) ? "fill-amber-500" : ""
                      }`}
                    />
                    {starredSet.has(activeSolutionProblem.id) ? "Starred" : "Star"}
                  </Button>

                  <Button
                    asChild
                    size="sm"
                    className="h-8 text-xs font-semibold gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white"
                  >
                    <a
                      href={activeSolutionProblem.leetcodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open on LeetCode
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </Button>

                  {activeDoocsSolution?.githubUrl && (
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="h-8 text-xs font-semibold gap-1.5 rounded-xl border-slate-200 dark:border-slate-700"
                    >
                      <a
                        href={activeDoocsSolution.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub Source
                        <ExternalLink className="h-3 w-3 opacity-60" />
                      </a>
                    </Button>
                  )}
                </div>

                {/* Drawer Tabs */}
                <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 gap-1">
                  <button
                    type="button"
                    onClick={() => setDrawerTab("solution")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      drawerTab === "solution"
                        ? "bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Approach &amp; Solution
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerTab("notes")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      drawerTab === "notes"
                        ? "bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-xs"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Personal Notes
                    {notesMap[activeSolutionProblem.id]?.note && (
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* Drawer Body */}
              <div className="p-5 space-y-5 flex-1">
                {drawerTab === "solution" ? (
                  doocsLoading ? (
                    <div className="py-12 text-center space-y-2 text-xs text-slate-500 dark:text-slate-400">
                      <div className="h-6 w-6 mx-auto rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
                      <p className="font-mono">Loading study notes &amp; verified solutions…</p>
                    </div>
                  ) : activeDoocsSolution ? (
                    <>
                      {/* Approach & Complexity Strip */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                          <Sparkles className="h-3.5 w-3.5" />
                          {activeDoocsSolution.approach}
                        </span>
                        {activeDoocsSolution.timeComplexity && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/70 text-[11px] font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-300">
                            <Clock className="h-3 w-3" />
                            Time: {activeDoocsSolution.timeComplexity}
                          </span>
                        )}
                        {activeDoocsSolution.spaceComplexity && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-mono tabular-nums font-semibold text-slate-700 dark:text-slate-300">
                            <HardDrive className="h-3 w-3" />
                            Space: {activeDoocsSolution.spaceComplexity}
                          </span>
                        )}
                      </div>

                      {/* Key Intuition Callout */}
                      {activeDoocsSolution.intuition && (
                        <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/60 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                            <Lightbulb className="h-3.5 w-3.5" />
                            Key Intuition
                          </div>
                          <p className="text-xs leading-relaxed text-amber-950/90 dark:text-amber-100/85">
                            {activeDoocsSolution.intuition}
                          </p>
                        </div>
                      )}

                      {/* Approach Summary */}
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                          <BookOpen className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                          Solution Summary
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {activeDoocsSolution.summary}
                        </p>
                      </div>

                      {/* Multi-Language Reference Code */}
                      {availableLanguages.length > 0 && (
                        <div className="rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden shadow-md">
                          <div className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-900 border-b border-slate-800">
                            <div className="flex flex-wrap items-center gap-1">
                              {availableLanguages.map((lang) => (
                                <button
                                  key={lang}
                                  type="button"
                                  onClick={() => {
                                    setSelectedLang(lang);
                                    setCopiedCode(false);
                                  }}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                                    selectedLang === lang
                                      ? "bg-indigo-600 text-white"
                                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800"
                                  }`}
                                >
                                  {LANGUAGE_LABELS[lang]}
                                </button>
                              ))}
                            </div>

                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              onClick={() =>
                                handleCopyCode(activeDoocsSolution.code[selectedLang] || "")
                              }
                              className="h-7 px-2.5 text-[11px] font-mono text-slate-300 hover:text-white hover:bg-slate-800 gap-1"
                            >
                              {copiedCode ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-400" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  Copy
                                </>
                              )}
                            </Button>
                          </div>

                          <pre className="p-4 text-[11.5px] leading-relaxed font-mono text-slate-100 overflow-x-auto max-h-[420px]">
                            <code>{activeDoocsSolution.code[selectedLang]}</code>
                          </pre>
                        </div>
                      )}

                      {/* Attribution Footer */}
                      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                        <span>
                          Reference explanation &amp; code adapted from{" "}
                          <a
                            href="https://github.com/doocs/leetcode"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                          >
                            doocs/leetcode
                          </a>
                          .
                        </span>
                        <a
                          href={activeDoocsSolution.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          View full multi-language README
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </>
                  ) : (
                    <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-2">
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        No cached solution guide found for this problem.
                      </p>
                      <a
                        href="https://github.com/doocs/leetcode"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        Browse doocs/leetcode on GitHub
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          Your Revision Notes &amp; Edge Cases
                        </label>
                        {notesMap[activeSolutionProblem.id]?.timestamp && (
                          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                            Updated{" "}
                            {new Date(
                              notesMap[activeSolutionProblem.id].timestamp
                            ).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <Textarea
                        value={drawerNoteText}
                        onChange={(e) => setDrawerNoteText(e.target.value)}
                        placeholder="Write your own approach, dry-run examples, pitfalls, and time/space tradeoffs..."
                        rows={10}
                        className="font-mono text-xs leading-relaxed bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-xl focus-visible:ring-indigo-500"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setDrawerNoteText("");
                          saveProblemNote(activeSolutionProblem.id, "");
                        }}
                        className="text-xs text-slate-500 hover:text-rose-600 gap-1"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Clear
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        onClick={handleSaveDrawerNote}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold gap-1.5 text-xs rounded-xl"
                      >
                        {drawerNoteSaved ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Saved
                          </>
                        ) : (
                          <>
                            <Save className="h-3.5 w-3.5" />
                            Save Notes
                          </>
                        )}
                      </Button>
                    </div>

                    {/* Target companies reference inside notes tab */}
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2">
                      <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block">
                        Tagged Companies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeSolutionProblem.productCompanies.map((c, i) => (
                          <span
                            key={`p-${i}`}
                            className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/70 dark:border-indigo-800/70 text-[10px] font-mono text-indigo-700 dark:text-indigo-300"
                          >
                            {c}
                          </span>
                        ))}
                        {activeSolutionProblem.serviceCompanies.map((c, i) => (
                          <span
                            key={`s-${i}`}
                            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-mono text-slate-700 dark:text-slate-300"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Existing Quick Notes Dialog Modal */}
      <NotesDialog
        isOpen={Boolean(activeNoteProblem)}
        onClose={() => setActiveNoteProblem(null)}
        problem={activeNoteProblem}
        savedNote={activeNoteProblem ? notesMap[activeNoteProblem.id] : undefined}
        onSaveNote={(problemId, noteText) => {
          saveProblemNote(problemId, noteText);
        }}
      />
    </div>
  );
}
