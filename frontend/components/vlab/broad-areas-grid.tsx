"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { LABS_DATA } from "@/data/labs";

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
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-3">
        <h2 className="text-xl font-semibold text-foreground">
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
                    ? "text-sm border-b-2 border-foreground text-foreground font-medium pb-3 transition-colors cursor-pointer whitespace-nowrap"
                    : "text-sm border-b-2 border-transparent text-muted-foreground hover:text-foreground pb-3 transition-colors cursor-pointer whitespace-nowrap"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-border mt-1">
        {filteredLabs.length === 0 ? (
          <p className="py-8 text-sm text-muted-foreground">
            No laboratories listed for this semester.
          </p>
        ) : (
          filteredLabs.map((lab) => (
            <Link
              key={lab.id}
              href={`/labs/${lab.id}`}
              prefetch={true}
              className="group py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-muted/40 -mx-3 px-3 rounded-md transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                <span className="font-mono text-xs text-muted-foreground w-24 shrink-0">
                  {lab.code}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-medium text-foreground group-hover:underline underline-offset-4">
                    {lab.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
                    {lab.shortDesc}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 sm:pl-4">
                <span className="text-xs text-muted-foreground whitespace-nowrap tabular-nums">
                  {formatSemesterShort(lab.semester)} · {lab.experimentsCount}{" "}
                  Experiments
                </span>
                <span className="text-sm font-medium text-foreground whitespace-nowrap">
                  Open →
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </section>
  );
}
