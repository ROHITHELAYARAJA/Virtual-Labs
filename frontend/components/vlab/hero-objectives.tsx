"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Code2, Layers, Monitor, CheckCircle2 } from "lucide-react";

const LAB_SLIDES = [
  {
    src: "/vsb-labs/lab-4.jpg",
    title: "Interactive Coding & DSA Studio",
    caption: "Students practicing live Java, Python, C++, and C programs in the VSB computing bay.",
  },
  {
    src: "/vsb-labs/lab-1.jpg",
    title: "AI & DS Computing Laboratory",
    caption: "Dedicated 60+ workstation programming hall at V.S.B. Engineering College, Karur.",
  },
  {
    src: "/vsb-labs/lab-2.jpg",
    title: "Faculty-Mentored Practical Sessions",
    caption: "Guided Anna University Regulation 2021 & 2026 laboratory experiments.",
  },
];

export function HeroObjectives() {
  const [activeSlide, setActiveSlide] = useState(0);
  const current = LAB_SLIDES[activeSlide];

  return (
    <section className="pt-28 sm:pt-32 pb-12 bg-[#F8F9FA] dark:bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Institutional Overview & Primary Actions */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white dark:bg-card px-3.5 py-1.5 text-xs font-semibold text-primary shadow-2xs">
              <Monitor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>V.S.B. Engineering College · Department of AI &amp; DS</span>
            </div>

            <h1 className="text-[32px] sm:text-[40px] leading-[1.12] font-bold tracking-tight text-foreground">
              Department Virtual Laboratories
            </h1>

            <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
              Experience V.S.B. Engineering College&apos;s computing laboratories
              online — complete with Anna University lab manuals, real-time
              Java, Python, C++ &amp; C compilation, and interactive algorithm
              visualizers.
            </p>

            {/* Quick Institutional Highlights */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="rounded-lg border border-border bg-white dark:bg-card px-3 py-2.5">
                <div className="text-lg sm:text-xl font-bold text-primary tabular-nums">
                  12
                </div>
                <div className="text-xs text-muted-foreground">
                  Core Virtual Labs
                </div>
              </div>
              <div className="rounded-lg border border-border bg-white dark:bg-card px-3 py-2.5">
                <div className="text-lg sm:text-xl font-bold text-primary tabular-nums">
                  130+
                </div>
                <div className="text-xs text-muted-foreground">
                  Guided Experiments
                </div>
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
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                href="/labs"
                className="inline-flex items-center gap-2 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 text-[15px] font-medium transition-colors"
              >
                <span>Browse Laboratories</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/compiler"
                className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-white dark:bg-card text-primary hover:bg-accent px-4 py-2.5 text-[15px] font-medium transition-colors"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Online Compiler</span>
              </Link>

              <Link
                href="/dsa-visualization"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-white dark:bg-card hover:border-primary/40 hover:text-primary hover:bg-accent px-4 py-2.5 text-[15px] font-medium text-foreground transition-colors"
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>DSA Visualizer</span>
              </Link>
            </div>
          </div>

          {/* Right: Real VSB Engineering College Laboratory Photo Showcase */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative rounded-xl overflow-hidden border border-border bg-white dark:bg-card shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                <img
                  src={current.src}
                  alt={current.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3.5 sm:p-4 bg-white dark:bg-card border-t border-border flex items-start justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                    <CheckCircle2
                      className="h-4 w-4 text-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{current.title}</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-muted-foreground line-clamp-1">
                    {current.caption}
                  </p>
                </div>
                <span className="text-[11px] font-mono font-semibold text-primary bg-accent px-2 py-0.5 rounded shrink-0">
                  VSBEC Lab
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
                    className={`group rounded-lg overflow-hidden border text-left transition-all cursor-pointer ${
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
