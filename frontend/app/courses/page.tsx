"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { COURSES_DATA } from "@/data/courses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight } from "lucide-react";

export default function CoursesPage() {
  const [selectedSem, setSelectedSem] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchesSem =
      selectedSem === "all" ||
      searchQuery.trim() !== "" ||
      course.sem.toString() === selectedSem;
    const matchesSearch =
      searchQuery.trim() === "" ||
      course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSem && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 space-y-8">
        {/* Plain Editorial Header with Hairline Bottom Border */}
        <header className="pb-8 border-b border-border space-y-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Anna University Regulation 2021 / 2026
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
              Curriculum &amp; Semester Courses
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Explore foundational, core, and advanced Artificial Intelligence and Data Science
              courses, laboratory sessions, and curriculum roadmaps.
            </p>
          </div>

          {/* Monochrome Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-border rounded-md divide-y sm:divide-y-0 sm:divide-x divide-border bg-card">
            <div className="p-4">
              <div className="text-2xl font-bold font-mono text-foreground">{COURSES_DATA.length}</div>
              <div className="text-xs text-muted-foreground mt-0.5">Total Subjects</div>
            </div>
            <div className="p-4">
              <div className="text-2xl font-bold font-mono text-foreground">
                {COURSES_DATA.filter((c) => !c.isLab).length}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">Theory Courses</div>
            </div>
            <div className="p-4">
              <div className="text-2xl font-bold font-mono text-foreground">
                {COURSES_DATA.filter((c) => c.isLab).length}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">Practical Labs</div>
            </div>
            <div className="p-4">
              <div className="text-2xl font-bold font-mono text-foreground">8</div>
              <div className="text-xs text-muted-foreground mt-0.5">Semesters</div>
            </div>
          </div>
        </header>

        {/* Underline Semester Tabs & Search */}
        <div className="space-y-4">
          <div
            role="tablist"
            aria-label="Filter courses by semester"
            className="flex items-center gap-5 overflow-x-auto border-b border-border scrollbar-thin"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSem === "all"}
              onClick={() => setSelectedSem("all")}
              className={`pb-2.5 text-xs sm:text-sm whitespace-nowrap border-b-2 -mb-px transition-colors cursor-pointer ${
                selectedSem === "all"
                  ? "border-foreground text-foreground font-medium"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              All Semesters
            </button>
            {semesters.map((sem) => {
              const isActive = selectedSem === sem.toString();
              return (
                <button
                  key={sem}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedSem(sem.toString())}
                  className={`pb-2.5 text-xs sm:text-sm whitespace-nowrap border-b-2 -mb-px transition-colors cursor-pointer ${
                    isActive
                      ? "border-foreground text-foreground font-medium"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Sem {sem}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by course code, name, or keywords (e.g., CS301)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 h-9 text-sm bg-background border-border rounded-md text-foreground placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-foreground"
              />
            </div>

            <span className="text-xs font-mono text-muted-foreground">
              {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"}
            </span>
          </div>
        </div>

        {/* Structured Scannable Course Rows */}
        {filteredCourses.length > 0 ? (
          <div className="border border-border rounded-md divide-y divide-border bg-card">
            {filteredCourses.map((course) => (
              <div
                key={course.code}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-muted/30 transition-colors"
              >
                {/* Left Code & Semester */}
                <div className="sm:w-32 shrink-0 space-y-1">
                  <div className="text-xs font-mono font-semibold text-foreground">
                    {course.code}
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground">
                    Sem {course.sem} · {course.credits} Cr
                  </div>
                </div>

                {/* Middle Title & Description */}
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm sm:text-base font-semibold text-foreground font-heading leading-snug">
                      {course.name}
                    </h2>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider border border-border bg-muted/40 text-muted-foreground">
                      {course.type}
                    </span>
                    {course.isLab && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider border border-foreground/30 text-foreground">
                        Lab
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {course.desc}
                  </p>
                </div>

                {/* Right Materials & Action */}
                <div className="sm:w-36 shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-border">
                  <span className="text-xs font-mono text-muted-foreground">
                    {course.resources} Materials
                  </span>

                  {course.isLab ? (
                    <Button
                      asChild
                      size="sm"
                      className="h-8 px-3.5 text-xs font-medium rounded-md bg-[#0A0A0A] text-white hover:bg-[#0A0A0A]/90 dark:bg-foreground dark:text-background dark:hover:bg-foreground/90 gap-1"
                    >
                      <Link href={course.labUrl || "/labs"}>
                        <span>Open Lab</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  ) : (
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="h-8 px-3.5 text-xs font-medium rounded-md border-border text-foreground hover:bg-muted/60 gap-1"
                    >
                      <Link href="/resources">
                        <span>View Vault</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-card border border-border rounded-md px-6 max-w-2xl mx-auto space-y-3">
            <h3 className="text-lg font-semibold text-foreground font-heading">
              {["6", "7", "8"].includes(selectedSem)
                ? `Semester ${selectedSem} — Electives & Project Phase`
                : "No matching courses found"}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {["6", "7", "8"].includes(selectedSem)
                ? `No mandatory laboratory courses scheduled for Semester ${selectedSem}. This semester is dedicated to Industrial Internships, Professional Electives, Open Electives, and Capstone Project work.`
                : "Try adjusting your semester filter or search keywords."}
            </p>
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setSelectedSem("all");
                setSearchQuery("");
              }}
              className="mt-2 rounded-md px-4 text-xs bg-[#0A0A0A] text-white hover:bg-[#0A0A0A]/90 dark:bg-foreground dark:text-background dark:hover:bg-foreground/90 cursor-pointer"
            >
              Explore Semesters 1 – 5 Courses
            </Button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
