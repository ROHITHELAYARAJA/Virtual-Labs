"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Code2,
  Layers,
  Search,
  X,
} from "lucide-react";
import { LABS_DATA } from "@/data/labs";

const LAB_SLIDES = [
  {
    src: "/vsb-labs/lab-4.jpg",
    title: "Interactive Coding Studio",
    caption: "In-browser practical environment",
  },
  {
    src: "/vsb-labs/lab-1.jpg",
    title: "Computing Labs I – VI",
    caption: "Department workstation bays",
  },
  {
    src: "/vsb-labs/lab-2.jpg",
    title: "Faculty-Guided Practicals",
    caption: "Structured laboratory coursework",
  },
];

const SEMESTER_JUMPS = [
  { label: "All Labs", tabLabel: "All" },
  { label: "Sem I", tabLabel: "Sem I" },
  { label: "Sem II", tabLabel: "Sem II" },
  { label: "Sem III", tabLabel: "Sem III" },
  { label: "Sem IV", tabLabel: "Sem IV" },
  { label: "Sem V", tabLabel: "Sem V" },
];

export function HeroObjectives() {
  const router = useRouter();
  const [activeSlide, setActiveSlide] = useState(0);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeJump, setActiveJump] = useState("All");
  const blurTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = LAB_SLIDES[activeSlide];

  const totalExperiments = useMemo(
    () => LABS_DATA.reduce((sum, lab) => sum + (lab.experimentsCount || 0), 0),
    []
  );

  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return LABS_DATA.filter((lab) => {
      const haystack = [
        lab.name,
        lab.code,
        lab.shortTitle,
        lab.semester,
        lab.shortDesc,
        ...(lab.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmed);
    }).slice(0, 6);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      setSearchFocused(false);
      router.push(`/labs/${searchResults[0].id}`);
      return;
    }
    router.push("/labs");
  };

  const handleSemesterJump = (tabLabel: string) => {
    setActiveJump(tabLabel);
    const tablist = document.querySelector(
      '[aria-label="Filter laboratories by semester"]'
    );
    if (!tablist) {
      router.push("/labs");
      return;
    }
    const buttons = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const target = buttons.find((btn) => btn.textContent?.trim() === tabLabel);
    if (target) {
      target.click();
    }
    const section = tablist.closest("section") ?? tablist;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="pt-16 md:pt-[108px] bg-card border-b border-border">
      {/* Institutional Identity Strip */}
      <div className="bg-primary/[0.04] dark:bg-muted/30 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
          <div className="flex items-center gap-2 text-foreground font-medium min-w-0">
            <Building2 className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
            <span className="truncate">
              V.S.B. Engineering College (Autonomous), Karur
            </span>
            <span className="text-border hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span className="text-muted-foreground font-normal hidden sm:inline truncate">
              Dept. of Artificial Intelligence &amp; Data Science
            </span>
          </div>
          <span className="font-mono text-[11px] font-medium text-primary shrink-0">
            Virtual Laboratories Portal
          </span>
        </div>
      </div>

      {/* Main Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Institutional Overview, Search & Semester Jump */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs font-mono font-semibold uppercase tracking-widest text-primary">
                Department Virtual Laboratories
              </p>
              <h1 className="text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.12] font-bold tracking-tight font-heading text-foreground">
                Practical Computing Labs for AI &amp; Data Science
              </h1>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                Curriculum-aligned laboratory manuals, an in-browser compiler, and
                interactive algorithm visualizers in one place.
              </p>
            </div>

            {/* Functional Quick Lab Search */}
            <form
              onSubmit={handleSearchSubmit}
              className="relative max-w-xl"
              role="search"
              aria-label="Quick search virtual laboratories"
            >
              <div className="flex items-center rounded-lg border border-input bg-background focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition-all">
                <Search
                  className="h-4 w-4 text-muted-foreground ml-3.5 shrink-0"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  onFocus={() => {
                    if (blurTimeoutRef.current) clearTimeout(blurTimeoutRef.current);
                    setSearchFocused(true);
                  }}
                  onBlur={() => {
                    blurTimeoutRef.current = setTimeout(() => setSearchFocused(false), 150);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setSearchFocused(false);
                      setQuery("");
                    }
                  }}
                  placeholder="Search a lab by name, course code, or topic (e.g. AD8301, DBMS, Python)..."
                  aria-label="Search laboratories"
                  className="w-full h-11 px-3 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => setQuery("")}
                    className="p-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="h-9 mr-1 px-4 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm font-medium transition-colors shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </div>

              {searchFocused && query.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-lg border border-border bg-popover shadow-md overflow-hidden">
                  {searchResults.length > 0 ? (
                    <ul className="divide-y divide-border" role="listbox">
                      {searchResults.map((lab) => (
                        <li key={lab.id}>
                          <Link
                            href={`/labs/${lab.id}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-accent transition-colors"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-foreground truncate">
                                {lab.name}
                              </p>
                              <p className="text-xs text-muted-foreground font-mono">
                                {lab.code} · {lab.semester}
                              </p>
                            </div>
                            <span className="text-xs font-mono text-primary shrink-0 tabular-nums">
                              {lab.experimentsCount} exps →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-3 text-xs text-muted-foreground">
                      No laboratory matched &ldquo;{query}&rdquo;. Press Enter to browse all labs.
                    </div>
                  )}
                </div>
              )}
            </form>

            {/* Semester Filter Jump */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-muted-foreground mr-1">
                Jump to:
              </span>
              {SEMESTER_JUMPS.map((item) => {
                const isActive = activeJump === item.tabLabel;
                return (
                  <button
                    key={item.tabLabel}
                    type="button"
                    onClick={() => handleSemesterJump(item.tabLabel)}
                    className={`h-7 px-2.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? "border-primary/40 bg-accent text-primary"
                        : "border-border bg-background text-muted-foreground hover:text-foreground hover:border-primary/30"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/labs"
                className="inline-flex items-center gap-2 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground px-4 h-10 text-sm font-medium transition-colors"
              >
                <span>Explore Labs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/compiler"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background text-foreground hover:border-primary/40 hover:text-primary hover:bg-accent px-4 h-10 text-sm font-medium transition-colors"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Online Compiler</span>
              </Link>
              <Link
                href="/dsa-visualization"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background text-foreground hover:border-primary/40 hover:text-primary hover:bg-accent px-4 h-10 text-sm font-medium transition-colors"
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>DSA Visualizer</span>
              </Link>
            </div>

            {/* Verified Curriculum Summary (derived from LABS_DATA) */}
            <dl className="pt-4 border-t border-border flex flex-wrap items-center gap-x-7 gap-y-2 text-sm">
              <div className="flex items-baseline gap-1.5">
                <dt className="text-muted-foreground">Labs</dt>
                <dd className="font-mono font-semibold text-foreground tabular-nums">
                  {LABS_DATA.length}
                </dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt className="text-muted-foreground">Experiments</dt>
                <dd className="font-mono font-semibold text-foreground tabular-nums">
                  {totalExperiments}
                </dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt className="text-muted-foreground">Semesters</dt>
                <dd className="font-mono font-semibold text-foreground">
                  I – V
                </dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt className="text-muted-foreground">Compiler</dt>
                <dd className="font-mono font-semibold text-foreground">
                  Java · Py · C++ · C
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Real VSBEC Laboratory Photography */}
          <div className="lg:col-span-5 space-y-2.5">
            <div className="rounded-xl overflow-hidden border border-border bg-background shadow-xs">
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                <img
                  src={current.src}
                  alt={`${current.title} — V.S.B. Engineering College`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-2.5 bg-card border-t border-border flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {current.title}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {current.caption}
                  </p>
                </div>
                <span className="text-[11px] font-mono font-medium text-primary bg-accent px-2 py-0.5 rounded shrink-0">
                  VSBEC
                </span>
              </div>
            </div>

            <div
              className="grid grid-cols-3 gap-2"
              role="group"
              aria-label="Laboratory photo selector"
            >
              {LAB_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`View photo: ${slide.title}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveSlide(idx)}
                    className={`rounded-md overflow-hidden border transition-all cursor-pointer ${
                      isActive
                        ? "border-primary ring-2 ring-primary/20"
                        : "border-border opacity-75 hover:opacity-100 hover:border-primary/40"
                    }`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-muted">
                      <img
                        src={slide.src}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
