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
  const current = LAB_SLIDES[activeSlide];

  return (
    <section className="pt-28 sm:pt-32 pb-10 bg-[#F8F9FA] dark:bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Clean Institutional Overview */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white dark:bg-card px-3.5 py-1 text-xs font-semibold text-primary">
              <Monitor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>V.S.B. Engineering College · AI &amp; DS</span>
            </div>

            <h1 className="text-[32px] sm:text-[40px] leading-[1.12] font-bold tracking-tight text-foreground">
              Department Virtual Laboratories
            </h1>

            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed max-w-lg">
              Lab manuals, live Java/Python/C++/C compiler, and interactive DSA
              visualizers.
            </p>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-border bg-white dark:bg-card px-3 py-2.5">
                <div className="text-lg sm:text-xl font-bold text-primary tabular-nums">
                  12
                </div>
                <div className="text-xs text-muted-foreground">Virtual Labs</div>
              </div>
              <div className="rounded-lg border border-border bg-white dark:bg-card px-3 py-2.5">
                <div className="text-lg sm:text-xl font-bold text-primary tabular-nums">
                  130+
                </div>
                <div className="text-xs text-muted-foreground">Experiments</div>
              </div>
              <div className="rounded-lg border border-border bg-white dark:bg-card px-3 py-2.5">
                <div className="text-lg sm:text-xl font-bold text-primary">
                  4 Langs
                </div>
                <div className="text-xs text-muted-foreground">
                  Java · Py · C++ · C
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/labs"
                className="inline-flex items-center gap-2 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 text-sm font-medium transition-colors"
              >
                <span>Browse Labs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/compiler"
                className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-white dark:bg-card text-primary hover:bg-accent px-4 py-2.5 text-sm font-medium transition-colors"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Online Compiler</span>
              </Link>

              <Link
                href="/dsa-visualization"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-white dark:bg-card hover:border-primary/40 hover:text-primary hover:bg-accent px-4 py-2.5 text-sm font-medium text-foreground transition-colors"
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>DSA Visualizer</span>
              </Link>
            </div>
          </div>

          {/* Right: Real VSBEC Laboratory Photo Showcase */}
          <div className="lg:col-span-6 space-y-2.5">
            <div className="rounded-xl overflow-hidden border border-border bg-white dark:bg-card shadow-xs">
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                <img
                  src={current.src}
                  alt={current.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-4 py-3 bg-white dark:bg-card border-t border-border flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground min-w-0">
                  <CheckCircle2
                    className="h-4 w-4 text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="truncate">{current.title}</span>
                </div>
                <span className="text-[11px] font-mono font-semibold text-primary bg-accent px-2 py-0.5 rounded shrink-0">
                  VSBEC, Karur
                </span>
              </div>
            </div>

            {/* Thumbnail Switcher */}
            <div className="grid grid-cols-3 gap-2.5">
              {LAB_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`rounded-lg overflow-hidden border transition-all cursor-pointer ${
                      isActive
                        ? "border-primary ring-2 ring-primary/20"
                        : "border-border opacity-80 hover:opacity-100 hover:border-primary/40"
                    }`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-muted">
                      <img
                        src={slide.src}
                        alt={slide.title}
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
