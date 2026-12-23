"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { LABS_DATA } from "@/data/labs";
import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  FlaskConical,
  Layers,
  Network,
} from "lucide-react";

type SemesterFilter =
  | "All"
  | "Semester 1"
  | "Semester 2"
  | "Semester 3"
  | "Semester 4"
  | "Semester 5";

const SEMESTER_PILLS: { label: string; value: SemesterFilter }[] = [
  { label: "All", value: "All" },
  { label: "Sem I", value: "Semester 1" },
  { label: "Sem II", value: "Semester 2" },
  { label: "Sem III", value: "Semester 3" },
  { label: "Sem IV", value: "Semester 4" },
  { label: "Sem V", value: "Semester 5" },
];

const LAB_ICON_MAP: Record<string, React.ElementType> = {
  BarChart3,
  Bot,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Network,
};

function formatSemesterShort(semester: string): string {
  switch (semester) {
    case "Semester 1":
      return "Sem I";
    case "Semester 2":
      return "Sem II";
    case "Semester 3":
      return "Sem III";
    case "Semester 4":
      return "Sem IV";
    case "Semester 5":
      return "Sem V";
    default:
      return semester;
  }
}

export function BroadAreasGrid() {
  const [selectedSemester, setSelectedSemester] =
    useState<SemesterFilter>("All");

  const filteredLabs = useMemo(() => {
    if (selectedSemester === "All") return LABS_DATA;
    return LABS_DATA.filter((lab) => lab.semester === selectedSemester);
  }, [selectedSemester]);

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header Row + Interactive Semester Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary font-semibold">
              Curriculum Catalogue
            </p>
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Department Laboratories
              </h2>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {filteredLabs.length} of {LABS_DATA.length} labs
              </span>
            </div>
          </div>

          {/* Rounded-Full Semester Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter laboratories by semester"
            className="flex flex-wrap items-center gap-2"
          >
            {SEMESTER_PILLS.map((pill) => {
              const isActive = selectedSemester === pill.value;
              return (
                <button
                  key={pill.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedSemester(pill.value)}
                  className={
                    isActive
                      ? "rounded-full px-4 py-1.5 text-xs font-semibold bg-foreground text-background border border-foreground transition-all cursor-pointer"
                      : "rounded-full px-4 py-1.5 text-xs font-medium bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all cursor-pointer"
                  }
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Bento Lab Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredLabs.map((lab) => {
            const Icon = LAB_ICON_MAP[lab.iconName] ?? FlaskConical;

            return (
              <Link
                key={lab.id}
                href={`/labs/${lab.id}`}
                prefetch={true}
                className="group rounded-2xl bg-card border border-border/80 p-6 surface-elevated hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Top Icon + Course Code & Semester Row */}
                  <div className="flex items-start justify-between gap-3">
                    <span className="w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-accent/80 text-accent-foreground border border-primary/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wide">
                        {lab.code}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {formatSemesterShort(lab.semester)}
                      </span>
                    </div>
                  </div>

                  {/* Lab Title & 1-Line Clean Description */}
                  <div className="mt-5 space-y-1.5">
                    <h3 className="font-heading text-base sm:text-[1.0625rem] font-bold tracking-tight text-foreground group-hover:text-primary transition-colors leading-snug">
                      {lab.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-1">
                      {lab.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Bottom Bar: Experiment Count + Open Lab Link */}
                <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-xs">
                  <span className="font-mono text-muted-foreground tabular-nums">
                    {lab.experimentsCount} Experiments
                  </span>
                  <span className="font-semibold text-primary inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
                    <span>Open Lab</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
