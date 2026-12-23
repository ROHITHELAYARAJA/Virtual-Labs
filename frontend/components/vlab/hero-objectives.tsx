import React from "react";
import Link from "next/link";
import { LABS_DATA } from "@/data/labs";
import { EXPERIMENTS_DATA } from "@/data/experiments";
import { DSA_SECTIONS } from "@/data/dsa-sections";
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
} from "lucide-react";

const DEPARTMENT_TRACKS = [
  {
    id: "foundations",
    title: "Foundations",
    subjects: "C & Python",
    semester: "Sem I – II",
    href: "/labs",
    icon: Code2,
  },
  {
    id: "core-cs",
    title: "Core CS",
    subjects: "DSA, Java & DBMS",
    semester: "Sem III",
    href: "/labs",
    icon: Database,
  },
  {
    id: "ai-systems",
    title: "AI & Systems",
    subjects: "ML, Analytics, CN & OS",
    semester: "Sem IV",
    href: "/labs",
    icon: Cpu,
  },
  {
    id: "scale",
    title: "Scale",
    subjects: "AI, Big Data & Cloud",
    semester: "Sem V",
    href: "/labs",
    icon: Cloud,
  },
];

export function HeroObjectives() {
  const totalLabs = LABS_DATA.length;
  const totalExperiments =
    EXPERIMENTS_DATA.length ||
    LABS_DATA.reduce((sum, lab) => sum + lab.experimentsCount, 0);
  const totalVisualizers = DSA_SECTIONS.reduce(
    (sum, section) => sum + section.items.length,
    0
  );

  const kpiItems = [
    { value: `${totalLabs}`, label: "Labs" },
    { value: `${totalExperiments}+`, label: "Experiments" },
    { value: `${totalVisualizers}`, label: "Visualizers" },
  ];

  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-24 bg-background relative overflow-hidden border-b border-border/70">
      {/* Subtle architectural dot grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-primary/[0.04] blur-3xl dark:bg-primary/[0.07]"
        aria-hidden="true"
      />

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-card border border-border/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <span
                className="w-2 h-2 rounded-full bg-primary shrink-0"
                aria-hidden="true"
              />
              <span>
                V.S.B. Engineering College · Dept. of AI &amp; Data Science
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] leading-[1.06] text-foreground">
              Engineering labs, reimagined for hands-on mastery.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              Interactive simulations, practical manuals, and real-time
              algorithm visualizers built for the B.Tech Artificial Intelligence
              &amp; Data Science curriculum.
            </p>

            {/* Primary Button-in-Button + Secondary Pill CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/labs"
                className="group rounded-full bg-primary text-primary-foreground pl-6 pr-2 py-2 inline-flex items-center gap-3 font-semibold text-sm hover:bg-primary/90 active:scale-[0.98] transition-all shadow-sm"
              >
                <span>Browse Laboratories</span>
                <span className="w-8 h-8 rounded-full bg-white/15 dark:bg-black/15 flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                href="/dsa-visualization"
                className="inline-flex items-center gap-2 rounded-full bg-card border border-border/80 px-5 h-12 text-sm font-semibold text-foreground hover:border-primary/40 hover:text-primary hover:bg-accent/60 active:scale-[0.98] transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <Layers className="w-4 h-4 text-primary" />
                <span>Explore DSA Visualizer</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Double-Bezel Machined Bento Showcase */}
          <div className="lg:col-span-5">
            <div className="p-1.5 rounded-[1.5rem] bg-zinc-100/90 dark:bg-zinc-900/80 ring-1 ring-black/[0.06] dark:ring-white/[0.08]">
              <div className="rounded-[1.15rem] bg-card p-6 border border-border/60 shadow-sm">
                {/* Showcase Header */}
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-border/60">
                  <div>
                    <h2 className="font-heading text-sm font-bold text-foreground tracking-tight">
                      Department Track Index
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Structured practical progression
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-accent text-accent-foreground border border-primary/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold shrink-0">
                    Sem I – V
                  </span>
                </div>

                {/* 4 Clickable Track Rows */}
                <div className="mt-4 space-y-2">
                  {DEPARTMENT_TRACKS.map((track) => {
                    const Icon = track.icon;
                    return (
                      <Link
                        key={track.id}
                        href={track.href}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/60 hover:bg-accent/50 hover:border-primary/35 px-3.5 py-2.5 transition-all duration-200"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-8 h-8 rounded-lg bg-accent text-primary flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                              {track.title}
                              <span className="text-muted-foreground/50 font-normal mx-1.5">
                                ·
                              </span>
                              <span className="font-normal text-xs text-muted-foreground">
                                {track.subjects}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-[10px] text-muted-foreground hidden sm:inline">
                            {track.semester}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-muted-foreground/70 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* 3-Column Tabular KPI Footer */}
                <div className="mt-5 pt-5 border-t border-border/60 grid grid-cols-3 gap-3">
                  {kpiItems.map((item) => (
                    <div key={item.label} className="space-y-0.5">
                      <div className="font-heading text-xl sm:text-2xl font-bold text-foreground tracking-tight tabular-nums">
                        {item.value}
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
