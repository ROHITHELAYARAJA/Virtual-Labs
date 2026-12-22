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
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1 container max-w-7xl mx-auto px-4 sm:px-6 pt-32 sm:pt-36 pb-16">
        {/* Header Banner */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-3">
            <GraduationCap className="h-4 w-4" />
            <span>Anna University Approved Regulation 2021/2026</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground font-heading">
            Curriculum &amp; <span className="text-primary">Semester Courses</span>
          </h1>
          <p className="mt-3 text-muted-foreground text-sm sm:text-base leading-relaxed">
            Explore foundational, core, and advanced Artificial Intelligence and Data Science
            courses. Review laboratory sessions, curriculum roadmaps, and integrated digital
            learning resources.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            <div className="p-3.5 bg-card border border-border rounded-lg shadow-xs">
              <div className="text-2xl font-bold text-foreground font-heading">{COURSES_DATA.length}</div>
              <div className="text-xs text-muted-foreground">Total Subjects</div>
            </div>
            <div className="p-3.5 bg-card border border-border rounded-lg shadow-xs">
              <div className="text-2xl font-bold text-primary font-heading">
                {COURSES_DATA.filter((c) => !c.isLab).length}
              </div>
              <div className="text-xs text-muted-foreground">Theory Courses</div>
            </div>
            <div className="p-3.5 bg-card border border-border rounded-lg shadow-xs">
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-heading">
                {COURSES_DATA.filter((c) => c.isLab).length}
              </div>
              <div className="text-xs text-muted-foreground">Practical Labs</div>
            </div>
            <div className="p-3.5 bg-card border border-border rounded-lg shadow-xs">
              <div className="text-2xl font-bold text-foreground font-heading">8</div>
              <div className="text-xs text-muted-foreground">Semesters</div>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="bg-card border border-border rounded-lg p-4 sm:p-6 mb-8 space-y-4 shadow-xs">
          <div>
            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2.5 block">
              Filter by Semester
            </label>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant={selectedSem === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSem("all")}
                className="text-xs rounded-lg"
              >
                All Semesters
              </Button>
              {semesters.map((sem) => (
                <Button
                  key={sem}
                  type="button"
                  variant={selectedSem === sem.toString() ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSem(sem.toString())}
                  className="text-xs rounded-lg"
                >
                  Sem {sem}
                </Button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by course code, name, or keywords (e.g., CS301, Machine Learning)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground"
              />
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((course) => {
            const Icon = getCourseIcon(course);

            return (
              <Card
                key={course.code}
                className="flex flex-col h-full border border-border rounded-lg bg-card hover:border-primary/50 transition-colors shadow-xs group"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-xs font-mono font-bold text-primary">{course.code}</div>
                        <Badge variant="outline" className="text-[10px] mt-0.5 rounded-md font-mono">
                          Sem {course.sem} • {course.credits} Cr
                        </Badge>
                      </div>
                    </div>
                    <Badge
                      variant={
                        course.type === "Foundation"
                          ? "secondary"
                          : course.type === "Core"
                          ? "default"
                          : course.type === "Advanced"
                          ? "destructive"
                          : "outline"
                      }
                      className="text-[10px] rounded-md"
                    >
                      {course.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-base font-bold text-foreground font-heading mt-2.5 group-hover:text-primary transition-colors">
                    {course.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between pt-0 space-y-4">
                  <CardDescription className="text-xs leading-relaxed line-clamp-3">
                    {course.desc}
                  </CardDescription>

                  <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-primary" />
                      <span>{course.resources} Study Materials</span>
                    </div>

                    {course.isLab ? (
                      <Button
                        asChild
                        size="sm"
                        variant="default"
                        className="text-xs h-7 gap-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
                      >
                        <Link href={course.labUrl || "/labs"}>
                          <FlaskConical className="h-3.5 w-3.5" /> Virtual Lab
                        </Link>
                      </Button>
                    ) : (
                      <Button asChild size="sm" variant="outline" className="text-xs h-7 gap-1 rounded-lg">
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
          <div className="text-center py-14 bg-card border border-border rounded-lg p-8 max-w-2xl mx-auto shadow-xs space-y-4">
            <div className="h-12 w-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto text-primary">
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
              className="mt-2 rounded-lg"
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
