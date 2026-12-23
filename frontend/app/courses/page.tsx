"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { COURSES_DATA, CourseItem } from "@/data/courses";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Search,
  FlaskConical,
  GraduationCap,
  ArrowRight,
  Terminal,
  Code2,
  Cpu,
  Layers,
  Database,
  BrainCircuit,
  BarChart3,
  Network,
  Settings,
  Bot,
  TrendingUp,
  Cloud,
} from "lucide-react";
import Link from "next/link";

function getCourseIcon(course: CourseItem): React.ElementType {
  const code = course.code.toUpperCase();
  if (code.startsWith("CS101")) return Terminal;
  if (code.startsWith("CS201")) return Code2;
  if (code.startsWith("CS301")) return Cpu;
  if (code.startsWith("CS302")) return Layers;
  if (code.startsWith("CS303")) return Database;
  if (code.startsWith("CS401")) return BrainCircuit;
  if (code.startsWith("CS402")) return BarChart3;
  if (code.startsWith("CS403")) return Network;
  if (code.startsWith("CS404")) return Settings;
  if (code.startsWith("CS501")) return Bot;
  if (code.startsWith("CS502")) return TrendingUp;
  if (code.startsWith("CS503")) return Cloud;
  return BookOpen;
}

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
      <main className="flex-1 container max-w-7xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20">
        {/* Header Banner */}
        <div className="mb-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-[11px] font-mono font-semibold uppercase tracking-wider">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Anna University Regulation 2021 / 2026
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
            Curriculum &amp; <span className="text-primary">Semester Courses</span>
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Explore foundational, core, and advanced Artificial Intelligence and Data Science
            courses, laboratory sessions, and curriculum roadmaps.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-4 bg-card border border-border/80 rounded-2xl surface-elevated">
              <div className="text-2xl font-bold text-foreground font-heading">{COURSES_DATA.length}</div>
              <div className="text-xs text-muted-foreground mt-0.5">Total Subjects</div>
            </div>
            <div className="p-4 bg-card border border-border/80 rounded-2xl surface-elevated">
              <div className="text-2xl font-bold text-primary font-heading">
                {COURSES_DATA.filter((c) => !c.isLab).length}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">Theory Courses</div>
            </div>
            <div className="p-4 bg-card border border-border/80 rounded-2xl surface-elevated">
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-heading">
                {COURSES_DATA.filter((c) => c.isLab).length}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">Practical Labs</div>
            </div>
            <div className="p-4 bg-card border border-border/80 rounded-2xl surface-elevated">
              <div className="text-2xl font-bold text-foreground font-heading">8</div>
              <div className="text-xs text-muted-foreground mt-0.5">Semesters</div>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="bg-card border border-border/80 rounded-2xl p-5 sm:p-6 mb-8 space-y-5 surface-elevated">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 block font-mono">
              Filter by Semester
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedSem("all")}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-150 cursor-pointer ${
                  selectedSem === "all"
                    ? "bg-foreground text-background shadow-xs"
                    : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
                }`}
              >
                All Semesters
              </button>
              {semesters.map((sem) => (
                <button
                  key={sem}
                  type="button"
                  onClick={() => setSelectedSem(sem.toString())}
                  className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-150 cursor-pointer ${
                    selectedSem === sem.toString()
                      ? "bg-foreground text-background shadow-xs"
                      : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
                  }`}
                >
                  Sem {sem}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-1">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by course code, name, or keywords (e.g., CS301, Machine Learning)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-background border border-border/80 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/40 text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const Icon = getCourseIcon(course);

            return (
              <Card
                key={course.code}
                className="flex flex-col h-full border border-border/80 rounded-2xl bg-card surface-elevated hover:border-primary/40 transition-all duration-200 group"
              >
                <CardHeader className="pb-3 p-6">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs font-mono font-bold text-primary">{course.code}</div>
                        <Badge
                          variant="outline"
                          className="text-[10px] mt-1 rounded-full font-mono bg-muted/50 border-border/80 px-2.5"
                        >
                          Sem {course.sem} • {course.credits} Cr
                        </Badge>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        course.type === "Core"
                          ? "text-[10px] rounded-full px-2.5 font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25"
                          : course.type === "Advanced"
                          ? "text-[10px] rounded-full px-2.5 font-semibold bg-accent text-accent-foreground border-primary/25"
                          : "text-[10px] rounded-full px-2.5 font-medium bg-muted text-muted-foreground border-border/80"
                      }
                    >
                      {course.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-base font-bold text-foreground font-heading mt-3 group-hover:text-primary transition-colors leading-snug">
                    {course.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between pt-0 px-6 pb-6 space-y-5">
                  <CardDescription className="text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {course.desc}
                  </CardDescription>

                  <div className="pt-4 border-t border-border/70 flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-primary" />
                      <span>{course.resources} Study Materials</span>
                    </div>

                    {course.isLab ? (
                      <Button
                        asChild
                        size="sm"
                        variant="default"
                        className="text-xs h-8 px-3.5 gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold"
                      >
                        <Link href={course.labUrl || "/labs"}>
                          <FlaskConical className="h-3.5 w-3.5" /> Virtual Lab
                        </Link>
                      </Button>
                    ) : (
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="text-xs h-8 px-3.5 gap-1 rounded-full border-border/80 hover:border-primary/40 hover:text-primary"
                      >
                        <Link href="/resources">
                          View Vault <ArrowRight className="h-3 w-3" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-14 bg-card border border-border/80 rounded-2xl p-8 max-w-2xl mx-auto surface-elevated space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground font-heading">
                {["6", "7", "8"].includes(selectedSem)
                  ? `Semester ${selectedSem} — Electives & Project Phase`
                  : "No matching courses found"}
              </h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {["6", "7", "8"].includes(selectedSem)
                  ? `No mandatory laboratory courses scheduled for Semester ${selectedSem}. This semester is dedicated to Industrial Internships, Professional Electives, Open Electives, and Capstone Project work.`
                  : "Try adjusting your semester filter or search keywords."}
              </p>
            </div>
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => {
                setSelectedSem("all");
                setSearchQuery("");
              }}
              className="mt-2 rounded-full px-5"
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
