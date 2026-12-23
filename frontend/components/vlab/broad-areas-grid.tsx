"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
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
  type LucideIcon,
} from "lucide-react";
import { LABS_DATA } from "@/data/labs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type SemesterFilter =
  | "All"
  | "Semester 1"
  | "Semester 2"
  | "Semester 3"
  | "Semester 4"
  | "Semester 5";

const SEMESTER_TABS: { label: string; value: SemesterFilter }[] = [
  { label: "All", value: "All" },
  { label: "Sem I", value: "Semester 1" },
  { label: "Sem II", value: "Semester 2" },
  { label: "Sem III", value: "Semester 3" },
  { label: "Sem IV", value: "Semester 4" },
  { label: "Sem V", value: "Semester 5" },
];

const SEMESTER_ORDER: Record<string, number> = {
  "Semester 1": 1,
  "Semester 2": 2,
  "Semester 3": 3,
  "Semester 4": 4,
  "Semester 5": 5,
};

const LAB_ICON_MAP: Record<string, LucideIcon> = {
  BarChart3,
  Network,
  BrainCircuit,
  Cpu,
  Code2,
  Layers,
  Database,
  Bot,
  Cloud,
};

export function BroadAreasGrid() {
  const [selectedSemester, setSelectedSemester] =
    useState<SemesterFilter>("All");

  const filteredLabs = useMemo(() => {
    const list =
      selectedSemester === "All"
        ? [...LABS_DATA]
        : LABS_DATA.filter((lab) => lab.semester === selectedSemester);

    return list.sort((a, b) => {
      const semDiff =
        (SEMESTER_ORDER[a.semester] ?? 99) - (SEMESTER_ORDER[b.semester] ?? 99);
      if (semDiff !== 0) return semDiff;
      return a.code.localeCompare(b.code);
    });
  }, [selectedSemester]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-3">
        <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-tight text-foreground">
          Laboratories by Semester
        </h2>

        <div
          role="tablist"
          aria-label="Filter laboratories by semester"
          className="flex flex-wrap items-center gap-4 sm:gap-5 -mb-[13px]"
        >
          {SEMESTER_TABS.map((tab) => {
            const isActive = selectedSemester === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedSemester(tab.value)}
                className={
                  isActive
                    ? "text-[14px] sm:text-[15px] border-b-2 border-primary text-primary font-semibold pb-3 transition-colors cursor-pointer whitespace-nowrap"
                    : "text-[14px] sm:text-[15px] border-b-2 border-transparent text-muted-foreground hover:text-foreground pb-3 transition-colors cursor-pointer whitespace-nowrap"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredLabs.length === 0 ? (
        <p className="py-10 text-[15px] text-muted-foreground">
          No laboratories listed for this semester.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mt-6">
          {filteredLabs.map((lab) => {
            const LabIcon = LAB_ICON_MAP[lab.iconName] ?? FlaskConical;
            const visibleTags = (lab.tags ?? [])
              .filter((tag) => tag !== "New")
              .slice(0, 4);

            return (
              <Card
                key={lab.id}
                className="rounded-lg border border-border bg-card hover:border-primary/50 shadow-xs flex flex-col justify-between group transition-colors"
              >
                <div>
                  <CardHeader className="space-y-3.5 pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="p-2.5 rounded-lg bg-accent text-primary border border-primary/20 shrink-0">
                        <LabIcon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="bg-accent text-primary border border-primary/15 font-mono text-[13px] font-medium px-2.5 py-1 rounded-md shrink-0">
                        {lab.shortTitle} · {lab.code}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <CardTitle className="text-lg sm:text-xl font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                        <Link
                          href={`/labs/${lab.id}`}
                          prefetch={true}
                          className="focus-visible:outline-none focus-visible:underline"
                        >
                          {lab.name}
                        </Link>
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {lab.semester} · {lab.department}
                      </p>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4 pb-5">
                    <CardDescription className="text-[14px] sm:text-[15px] text-muted-foreground leading-relaxed line-clamp-2">
                      {lab.shortDesc}
                    </CardDescription>

                    {visibleTags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {visibleTags.map((tag) => (
                          <span
                            key={tag}
                            className="bg-muted text-muted-foreground text-[13px] px-2.5 py-0.5 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </div>

                <CardFooter className="pt-4 border-t border-border/70 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground tabular-nums">
                    <Layers
                      className="h-4 w-4 text-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span>{lab.experimentsCount} Experiments</span>
                  </div>

                  <Button
                    asChild
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-md px-4 h-9 text-sm font-medium gap-1.5"
                  >
                    <Link href={`/labs/${lab.id}`} prefetch={true}>
                      <span>Open Lab</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
