"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Compass,
  FolderGit2,
  Home,
  Layers,
  Monitor,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { LABS_DATA } from "@/data/labs";

const SEMESTERS = [
  { key: "Semester 1", unit: "SEM I", title: "C Programming" },
  { key: "Semester 2", unit: "SEM II", title: "Python & Logic" },
  { key: "Semester 3", unit: "SEM III", title: "DSA, OOPS & DBMS" },
  { key: "Semester 4", unit: "SEM IV", title: "Networks, OS & AI" },
  { key: "Semester 5", unit: "SEM V", title: "ML, Big Data & Cloud" },
] as const;

const TOP_TABS = [
  { label: "Overview", href: "/", active: true },
  { label: "Laboratories", href: "/labs", active: false },
  { label: "Code Labs", href: "/compiler", active: false },
  { label: "DSA Visualizer", href: "/dsa-visualization", active: false },
  { label: "Curriculum", href: "/courses", active: false },
  { label: "Resources", href: "/resources", active: false },
];

export function SaradhiWorkspaceHome() {
  const { resolvedTheme, setTheme } = useTheme();
  const [viewMode, setViewMode] = useState<"semester" | "all">("semester");
  const [activeSemester, setActiveSemester] = useState<string>("Semester 3");
  const [searchTerm, setSearchTerm] = useState("");

  const semesterCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const lab of LABS_DATA) {
      counts[lab.semester] = (counts[lab.semester] || 0) + 1;
    }
    return counts;
  }, []);

  const visibleLabs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return LABS_DATA.filter((lab) => {
      if (viewMode === "semester" && !q && lab.semester !== activeSemester) {
        return false;
      }
      if (!q) return true;
      return (
        lab.name.toLowerCase().includes(q) ||
        lab.code.toLowerCase().includes(q) ||
        lab.shortTitle.toLowerCase().includes(q)
      );
    });
  }, [viewMode, activeSemester, searchTerm]);

  return (
    <div className="min-h-screen flex bg-[#F4F5F7] dark:bg-background text-foreground">
      {/* Thin Left App Rail */}
      <aside className="hidden md:flex w-14 shrink-0 flex-col items-center justify-between py-3 bg-white dark:bg-card border-r border-border">
        <div className="flex flex-col items-center gap-3 w-full">
          <Link
            href="/"
            title="V.S.B. Engineering College Virtual Labs"
            className="w-9 h-9 rounded-lg border border-border bg-white flex items-center justify-center overflow-hidden shadow-2xs"
          >
            <img
              src="/vsb-seal.png"
              alt="VSB Seal"
              className="w-7 h-7 object-contain"
            />
          </Link>

          <div className="w-7 h-px bg-border my-0.5" />

          <nav className="flex flex-col items-center gap-1.5 w-full px-1.5">
            <Link
              href="/"
              className="w-full py-2 rounded-lg bg-[#EEF1F5] dark:bg-accent text-foreground flex flex-col items-center gap-0.5 text-[10px] font-semibold"
            >
              <Home className="h-4 w-4" />
              <span>Desk</span>
            </Link>
            <Link
              href="/labs"
              className="w-full py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 flex flex-col items-center gap-0.5 text-[10px] font-medium transition-colors"
            >
              <Monitor className="h-4 w-4" />
              <span>Labs</span>
            </Link>
            <Link
              href="/compiler"
              className="w-full py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 flex flex-col items-center gap-0.5 text-[10px] font-medium transition-colors"
            >
              <Code2 className="h-4 w-4" />
              <span>Code</span>
            </Link>
            <Link
              href="/dsa-visualization"
              className="w-full py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 flex flex-col items-center gap-0.5 text-[10px] font-medium transition-colors"
            >
              <Layers className="h-4 w-4" />
              <span>DSA</span>
            </Link>
            <Link
              href="/courses"
              className="w-full py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 flex flex-col items-center gap-0.5 text-[10px] font-medium transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              <span>Syllabus</span>
            </Link>
          </nav>
        </div>

        <Link
          href="/resources"
          className="w-11 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 flex flex-col items-center gap-0.5 text-[10px] font-medium transition-colors"
        >
          <Compass className="h-4 w-4" />
          <span>Guide</span>
        </Link>
      </aside>

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean White Top Header */}
        <header className="bg-white dark:bg-card border-b border-border">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F1F3F6] dark:bg-muted text-muted-foreground border border-border shrink-0">
                AI&amp;DS
              </span>
              <span className="text-sm font-semibold text-foreground truncate">
                V.S.B. Engineering College · Virtual Labs
              </span>
            </div>

            {/* Center Segmented Mode */}
            <div className="hidden lg:flex items-center rounded-full border border-border bg-[#F8F9FB] dark:bg-muted p-0.5 text-xs">
              <Link
                href="/labs"
                className="px-3 py-1 rounded-full text-muted-foreground hover:text-foreground font-medium"
              >
                All Labs
              </Link>
              <span className="px-3 py-1 rounded-full bg-white dark:bg-card text-foreground font-semibold shadow-2xs border border-border/60 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00446D]" />
                Workspace
              </span>
              <Link
                href="/compiler"
                className="px-3 py-1 rounded-full text-muted-foreground hover:text-foreground font-medium"
              >
                Compiler
              </Link>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              <div className="relative hidden sm:block">
                <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Find a lab..."
                  className="h-8 w-44 lg:w-52 pl-8 pr-3 rounded-lg border border-border bg-[#F8F9FB] dark:bg-muted text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                type="button"
                aria-label="Toggle theme"
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                className="h-8 w-8 rounded-lg border border-border bg-white dark:bg-card hover:bg-muted flex items-center justify-center text-muted-foreground cursor-pointer"
              >
                <Sun className="h-3.5 w-3.5 hidden dark:block" />
                <Moon className="h-3.5 w-3.5 block dark:hidden" />
              </button>

              <Link
                href="/auth/login"
                className="h-8 px-3 rounded-lg bg-[#111827] hover:bg-[#1F2937] dark:bg-primary dark:hover:bg-primary/90 text-white text-xs font-semibold inline-flex items-center transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>

          {/* Sub-Navigation Tab Strip */}
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center gap-5 overflow-x-auto border-t border-border/60 text-xs">
            {TOP_TABS.map((tab) => (
              <Link
                key={tab.label}
                href={tab.href}
                className={`py-2.5 border-b-2 whitespace-nowrap transition-colors ${
                  tab.active
                    ? "border-[#111827] dark:border-primary text-foreground font-semibold"
                    : "border-transparent text-muted-foreground hover:text-foreground font-medium"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        </header>

        {/* Main Workspace Body */}
        <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-5 space-y-4">
          {/* Title Line */}
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                Department Virtual Laboratories
              </h1>
              <span className="text-xs text-muted-foreground">
                Anna University R2021 / R2026 · 12 Laboratories
              </span>
            </div>
          </div>

          {/* Top Summary Card (3 clean columns) */}
          <section className="rounded-xl border border-border bg-white dark:bg-card p-4 sm:px-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-border/70">
              <span className="text-xs font-semibold text-foreground">
                Platform Overview
              </span>
              <Link
                href="/labs"
                className="text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                View all 12 labs →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
              <div>
                <div className="text-[11px] text-muted-foreground">
                  Curriculum Coverage
                </div>
                <div className="text-sm font-semibold text-foreground mt-0.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  12 Laboratories · 130+ Experiments
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Semesters I through V
                </div>
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground">
                  Online Compiler
                </div>
                <div className="text-sm font-semibold text-foreground mt-0.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00446D]" />
                  Java 21 · Python 3.12 · C++ · C
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Instant output &amp; stdin support
                </div>
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground">
                  Interactive Studio
                </div>
                <div className="text-sm font-semibold text-foreground mt-0.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  DSA &amp; Algorithm Visualizers
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Step-by-step execution traces
                </div>
              </div>
            </div>
          </section>

          {/* Main 2-Column Split Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Left (8 cols): Semester & Laboratory Browser */}
            <section className="lg:col-span-8 rounded-xl border border-border bg-white dark:bg-card overflow-hidden">
              {/* Card Toolbar */}
              <div className="px-4 py-3 border-b border-border flex flex-wrap items-center justify-between gap-2 bg-[#FAFAFB] dark:bg-muted/40">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground mr-1">
                    Laboratories
                  </span>
                  <div className="inline-flex rounded-lg border border-border bg-white dark:bg-card p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setViewMode("semester")}
                      className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                        viewMode === "semester"
                          ? "bg-[#EEF1F5] dark:bg-accent text-foreground font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      By Semester
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("all")}
                      className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                        viewMode === "all"
                          ? "bg-[#EEF1F5] dark:bg-accent text-foreground font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      All 12 Labs
                    </button>
                  </div>
                </div>
                <span className="text-[11px] text-muted-foreground">
                  Select a laboratory to open manual &amp; code
                </span>
              </div>

              {/* 2-Pane Split: Left Semester Rail + Right Lab Rows */}
              <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[380px]">
                {viewMode === "semester" && !searchTerm.trim() && (
                  <div className="sm:col-span-4 border-b sm:border-b-0 sm:border-r border-border bg-[#FAFAFB] dark:bg-muted/20 p-2 space-y-1">
                    {SEMESTERS.map((sem) => {
                      const isActive = activeSemester === sem.key;
                      const count = semesterCounts[sem.key] || 0;
                      return (
                        <button
                          key={sem.key}
                          type="button"
                          onClick={() => setActiveSemester(sem.key)}
                          className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                            isActive
                              ? "bg-white dark:bg-card border-border shadow-2xs"
                              : "border-transparent hover:bg-white/60 dark:hover:bg-card/50"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                              {sem.unit}
                            </div>
                            <div
                              className={`text-xs truncate ${
                                isActive
                                  ? "font-semibold text-foreground"
                                  : "font-medium text-muted-foreground"
                              }`}
                            >
                              {sem.title}
                            </div>
                          </div>
                          <span
                            className={`w-5 h-5 rounded-full text-[11px] font-semibold flex items-center justify-center shrink-0 ${
                              isActive
                                ? "bg-[#111827] text-white dark:bg-primary"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div
                  className={`${
                    viewMode === "semester" && !searchTerm.trim()
                      ? "sm:col-span-8"
                      : "sm:col-span-12"
                  } p-3 space-y-2`}
                >
                  {visibleLabs.map((lab) => (
                    <Link
                      key={lab.id}
                      href={`/labs/${lab.id}`}
                      className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border border-border bg-white dark:bg-card hover:border-primary/40 hover:bg-[#FAFBFD] dark:hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-md border border-border bg-white p-1.5 shrink-0 flex items-center justify-center">
                          <img
                            src={`/lab-logos/${lab.id}.svg`}
                            alt={`${lab.name} logo`}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[13px] font-semibold text-foreground group-hover:text-primary truncate">
                            {lab.name}
                          </div>
                          <div className="text-[11px] text-muted-foreground flex items-center gap-2 font-mono">
                            <span>{lab.code}</span>
                            <span>·</span>
                            <span>{lab.experimentsCount} Experiments</span>
                          </div>
                        </div>
                      </div>

                      <span className="text-xs font-medium text-muted-foreground group-hover:text-primary inline-flex items-center gap-1 shrink-0">
                        <span>Open</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  ))}

                  {visibleLabs.length === 0 && (
                    <div className="py-12 text-center text-xs text-muted-foreground">
                      No laboratories match &ldquo;{searchTerm}&rdquo;.
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Right (4 cols): Quick Launch & VSBEC Computing Lab Card */}
            <aside className="lg:col-span-4 space-y-4">
              {/* Quick Launch Card */}
              <div className="rounded-xl border border-border bg-white dark:bg-card p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">
                    Quick Launch
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    Ready now
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Run Java, Python, C++, or C programs or step through live
                  algorithm traces.
                </p>
                <Link
                  href="/compiler"
                  className="w-full h-9 rounded-full bg-[#111827] hover:bg-[#1F2937] dark:bg-primary dark:hover:bg-primary/90 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Open Online Compiler</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Compact VSBEC Lab Photo & Tools Card */}
              <div className="rounded-xl border border-border bg-white dark:bg-card overflow-hidden">
                <div className="aspect-[16/9] w-full overflow-hidden bg-muted border-b border-border">
                  <img
                    src="/vsb-labs/lab-4.jpg"
                    alt="V.S.B. Engineering College Computing Lab"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">
                      VSBEC Computing Bays
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      Karur
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 pt-1">
                    <Link
                      href="/dsa-visualization"
                      className="h-8 px-3 rounded-lg border border-border hover:bg-muted/60 text-xs font-medium text-foreground inline-flex items-center justify-between transition-colors"
                    >
                      <span>DSA Visualizer Studio</span>
                      <Layers className="h-3.5 w-3.5 text-muted-foreground" />
                    </Link>
                    <Link
                      href="/courses"
                      className="h-8 px-3 rounded-lg border border-border hover:bg-muted/60 text-xs font-medium text-foreground inline-flex items-center justify-between transition-colors"
                    >
                      <span>Regulation 2021 / 2026 Syllabus</span>
                      <BookOpen className="h-3.5 w-3.5 text-muted-foreground" />
                    </Link>
                    <Link
                      href="/resources"
                      className="h-8 px-3 rounded-lg border border-border hover:bg-muted/60 text-xs font-medium text-foreground inline-flex items-center justify-between transition-colors"
                    >
                      <span>Department Resources</span>
                      <FolderGit2 className="h-3.5 w-3.5 text-muted-foreground" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </main>

        {/* Clean Bottom Status Bar */}
        <footer className="bg-white dark:bg-card border-t border-border mt-auto">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-3 text-xs">
            <span className="text-muted-foreground truncate">
              V.S.B. Engineering College · Department of Artificial Intelligence
              &amp; Data Science
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/labs"
                className="h-7 px-3 rounded-md border border-border hover:bg-muted text-xs font-medium text-foreground inline-flex items-center"
              >
                All Labs
              </Link>
              <Link
                href="/compiler"
                className="h-7 px-3.5 rounded-full bg-[#111827] hover:bg-[#1F2937] dark:bg-primary text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <span>Run Code</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
