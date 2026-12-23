"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { LABS_DATA } from "@/data/labs";
import { LabCatalogueCard } from "@/components/vlab/lab-catalogue-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/auth-context";
import {
  Search,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

type SemesterFilter = "all" | "sem1" | "sem2" | "sem3" | "sem4" | "sem5";

const SEMESTER_OPTIONS: { id: SemesterFilter; label: string }[] = [
  { id: "all", label: "All Labs" },
  { id: "sem1", label: "Sem I" },
  { id: "sem2", label: "Sem II" },
  { id: "sem3", label: "Sem III" },
  { id: "sem4", label: "Sem IV" },
  { id: "sem5", label: "Sem V" },
];

export default function LabsCataloguePage() {
  const { studentProfile } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSemester, setSelectedSemester] = useState<SemesterFilter>("all");
  const [isDisciplineBooksOpen, setIsDisciplineBooksOpen] = useState(false);
  const [isDisciplineSyllabusOpen, setIsDisciplineSyllabusOpen] = useState(false);
  const [isCreditSyllabusOpen, setIsCreditSyllabusOpen] = useState(false);

  useEffect(() => {
    if (studentProfile) {
      const reg = studentProfile.registerNumber || "";
      const year = studentProfile.year || "";
      const cohort = studentProfile.cohort || studentProfile.className || "";

      // Check III before II so "III" does not match substring "II"
      if (cohort.includes("III") || year.includes("III") || year.includes("Third") || reg.startsWith("922524")) {
        setSelectedSemester("sem5");
      } else if (cohort.includes("II") || year.includes("II") || year.includes("Second") || reg.startsWith("922525")) {
        setSelectedSemester("sem3");
      } else if (cohort.includes("I Year") || cohort.includes("1st") || year.includes("First") || reg.startsWith("922526")) {
        setSelectedSemester("sem1");
      } else {
        setSelectedSemester("all");
      }
    }
  }, [studentProfile]);

  const filteredLabs = useMemo(() => {
    return LABS_DATA.filter((lab) => {
      if (selectedSemester === "sem1") {
        if (lab.semester !== "Semester 1") return false;
      } else if (selectedSemester === "sem2") {
        if (lab.semester !== "Semester 2") return false;
      } else if (selectedSemester === "sem3") {
        if (lab.semester !== "Semester 3") return false;
      } else if (selectedSemester === "sem4") {
        if (lab.semester !== "Semester 4") return false;
      } else if (selectedSemester === "sem5") {
        if (lab.semester !== "Semester 5") return false;
      }

      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase();
      return (
        lab.name.toLowerCase().includes(query) ||
        lab.shortDesc.toLowerCase().includes(query) ||
        lab.shortTitle.toLowerCase().includes(query) ||
        lab.code?.toLowerCase().includes(query) ||
        lab.tags.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [selectedSemester, searchQuery]);

  const activeSemesterLabel =
    selectedSemester === "sem1"
      ? "Semester I"
      : selectedSemester === "sem2"
      ? "Semester II"
      : selectedSemester === "sem3"
      ? "Semester III"
      : selectedSemester === "sem4"
      ? "Semester IV"
      : selectedSemester === "sem5"
      ? "Semester V"
      : "All Semesters";

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pt-32 sm:pt-36 pb-20 bg-background">
        {/* Virtual Labs Institutional Header */}
        <section className="py-8 sm:py-10 border-b border-border bg-[#F8F9FA] dark:bg-background">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {/* Breadcrumb & Student Profile */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground font-sans">
                <Link href="/" className="text-primary hover:underline underline-offset-4 transition-colors">
                  Home
                </Link>
                <span aria-hidden="true" className="text-muted-foreground/50">/</span>
                <span className="text-foreground font-medium">Virtual Laboratories</span>
                <span aria-hidden="true" className="text-muted-foreground/50">/</span>
                <span className="font-mono text-primary font-semibold">{activeSemesterLabel}</span>
              </div>

              {studentProfile && (
                <span className="text-sm font-mono text-primary border border-primary/25 rounded-md px-3 py-1 bg-card dark:bg-accent">
                  {studentProfile.name} ({studentProfile.year || studentProfile.className})
                </span>
              )}
            </div>

            {/* Title, Subtitle & Search */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-sm font-mono uppercase tracking-wider text-primary font-semibold">
                  V.S.B. Engineering College · AI &amp; Data Science
                </p>
                <h1 className="text-[32px] sm:text-[36px] leading-[1.15] font-bold text-foreground tracking-tight font-heading">
                  Virtual Laboratory Catalogue
                </h1>
                <p className="text-[15px] sm:text-base text-muted-foreground leading-relaxed">
                  Interactive browser-based sandboxes for AI, Machine Learning, Deep Learning,
                  Big Data, Cloud Computing, DBMS, and Data Structures.
                </p>
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-80 shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search labs by name, code, or topic..."
                  className="pl-9 pr-3 h-10 text-[15px] bg-card text-foreground placeholder:text-muted-foreground border-border rounded-md focus-visible:ring-1 focus-visible:ring-primary"
                />
              </div>
            </div>

            {/* Underline Semester Tabs & Reference Toggles */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border">
              <div
                role="tablist"
                aria-label="Filter laboratories by semester"
                className="flex items-center gap-5 overflow-x-auto scrollbar-thin"
              >
                {SEMESTER_OPTIONS.map((option) => {
                  const isActive = selectedSemester === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedSemester(option.id)}
                      className={`pb-3 text-[14px] sm:text-[15px] whitespace-nowrap border-b-2 -mb-px transition-colors cursor-pointer ${
                        isActive
                          ? "border-primary text-primary font-semibold"
                          : "border-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4 pb-3 text-sm font-medium text-primary">
                <button
                  type="button"
                  onClick={() => setIsDisciplineBooksOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1 hover:underline underline-offset-4 cursor-pointer transition-colors"
                >
                  <span>Textbooks</span>
                  {isDisciplineBooksOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => setIsDisciplineSyllabusOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1 hover:underline underline-offset-4 cursor-pointer transition-colors"
                >
                  <span>Syllabus Map</span>
                  {isDisciplineSyllabusOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Collapsible Reference Books Panel */}
            {isDisciplineBooksOpen && (
              <div className="p-4 sm:p-5 bg-card border border-border rounded-md text-sm space-y-2 text-foreground">
                <h4 className="font-semibold text-primary uppercase tracking-wider text-sm font-mono">
                  Recommended Core Textbooks · Artificial Intelligence &amp; Data Science
                </h4>
                <ul className="list-disc list-inside space-y-1.5 pl-1 text-muted-foreground leading-relaxed">
                  <li>Stuart Russell, Peter Norvig. Artificial Intelligence: A Modern Approach, 4th Edition. Pearson.</li>
                  <li>Tom White. Hadoop: The Definitive Guide, 4th Edition. O&apos;Reilly Media.</li>
                  <li>Arshdeep Bahga, Vijay Madisetti. Cloud Computing: A Hands-On Approach. Universities Press.</li>
                  <li>Mark Allen Weiss. Data Structures and Algorithm Analysis in Java, 3rd Edition. Pearson.</li>
                  <li>Abraham Silberschatz, Peter B. Galvin, Greg Gagne. Operating System Concepts, 10th Edition. Wiley.</li>
                </ul>
              </div>
            )}

            {/* Collapsible Syllabus Mapping Panel */}
            {isDisciplineSyllabusOpen && (
              <div className="p-4 sm:p-5 bg-card border border-border rounded-md text-sm space-y-2 text-foreground">
                <h4 className="font-semibold text-primary uppercase tracking-wider text-sm font-mono">
                  Anna University &amp; Autonomous Regulation Laboratory Mapping (AI &amp; DS)
                </h4>
                <ul className="list-disc list-inside space-y-1.5 pl-1 text-muted-foreground leading-relaxed">
                  <li>Semester I &amp; II (I Year): GE3171 C Programming Lab · GE3271 Python Programming Lab</li>
                  <li>Semester III (II Year): AD8302 OOP (Java) Lab · AD8301 Data Structures Design Lab · AD8303 DBMS Lab</li>
                  <li>Semester IV (II Year): CS3461 Operating Systems Lab · AD8482 Business Analytics Lab · AD8581 Computer Networks Lab · AD8481 Deep Learning Lab</li>
                  <li>Semester V (III Year): AI3401 Artificial Intelligence Lab · CS8711 Big Data Analytics Lab · CS8811 Cloud Service Management Lab</li>
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Main 2-Column Editorial Catalogue Layout */}
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Filtered Labs List (8 Cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="text-sm font-mono uppercase tracking-wider text-primary font-semibold">
                  {selectedSemester === "sem1"
                    ? "First Year (Semester I) Laboratories"
                    : selectedSemester === "sem2"
                    ? "First Year (Semester II) Laboratories"
                    : selectedSemester === "sem3"
                    ? "Second Year (Semester III) Laboratories"
                    : selectedSemester === "sem4"
                    ? "Second Year (Semester IV) Laboratories"
                    : selectedSemester === "sem5"
                    ? "Third Year (Semester V) Laboratories"
                    : "All Department Laboratories"}
                </span>
                <span className="text-sm font-mono text-muted-foreground">
                  {filteredLabs.length} Available
                </span>
              </div>

              <div className="space-y-3">
                {filteredLabs.map((lab) => (
                  <LabCatalogueCard key={lab.id} lab={lab} />
                ))}
              </div>

              {filteredLabs.length === 0 && (
                <div className="p-10 text-center bg-card rounded-md border border-dashed border-border space-y-3">
                  <h3 className="font-semibold text-lg font-heading text-foreground">
                    No laboratories matched your search
                  </h3>
                  <p className="text-[15px] text-muted-foreground">
                    Try searching for AI, Big Data, Java, SQL, or switch the semester filter.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-md px-4 h-9 text-sm border-primary/40 text-primary hover:bg-accent cursor-pointer"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedSemester("all");
                    }}
                  >
                    Reset Filters
                  </Button>
                </div>
              )}
            </div>

            {/* Right Column: Academic Mapping, Announcements & Credits (4 Cols) */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Year-Wise Curriculum Mapping */}
              <section className="border border-border rounded-md bg-card overflow-hidden">
                <div className="px-4 py-3 border-b border-border bg-[#F8F9FA] dark:bg-muted/30 flex items-center justify-between">
                  <h2 className="text-base font-semibold text-foreground font-heading">
                    Academic Lab Mapping
                  </h2>
                  <span className="text-sm font-mono text-primary font-semibold">
                    AI &amp; DS
                  </span>
                </div>

                <div className="divide-y divide-border text-sm">
                  {/* III Year AIDS - Sem V */}
                  <div
                    className={`p-4 space-y-1.5 ${
                      selectedSemester === "sem5" ? "bg-accent/60" : "bg-card"
                    }`}
                  >
                    <div className="flex items-center justify-between font-medium text-foreground">
                      <span>III Year · Semester V</span>
                      <span className="font-mono text-xs text-muted-foreground">2024–2028</span>
                    </div>
                    <ul className="space-y-1 text-muted-foreground font-mono text-[13px]">
                      <li><strong className="text-primary">AI3401</strong> Artificial Intelligence Lab</li>
                      <li><strong className="text-primary">CS8711</strong> Big Data Analytics Lab</li>
                      <li><strong className="text-primary">CS8811</strong> Cloud Service Management Lab</li>
                    </ul>
                  </div>

                  {/* II Year AIDS - Sem IV */}
                  <div
                    className={`p-4 space-y-1.5 ${
                      selectedSemester === "sem4" ? "bg-accent/60" : "bg-card"
                    }`}
                  >
                    <div className="flex items-center justify-between font-medium text-foreground">
                      <span>II Year · Semester IV</span>
                      <span className="font-mono text-xs text-muted-foreground">2025–2029</span>
                    </div>
                    <ul className="space-y-1 text-muted-foreground font-mono text-[13px]">
                      <li><strong className="text-primary">CS3461</strong> Operating Systems Lab</li>
                      <li><strong className="text-primary">AD8482</strong> Business Analytics Lab</li>
                      <li><strong className="text-primary">AD8581</strong> Computer Networks Lab</li>
                      <li><strong className="text-primary">AD8481</strong> Deep Learning Lab</li>
                    </ul>
                  </div>

                  {/* II Year AIDS - Sem III */}
                  <div
                    className={`p-4 space-y-1.5 ${
                      selectedSemester === "sem3" ? "bg-accent/60" : "bg-card"
                    }`}
                  >
                    <div className="flex items-center justify-between font-medium text-foreground">
                      <span>II Year · Semester III</span>
                      <span className="font-mono text-xs text-muted-foreground">2025–2029</span>
                    </div>
                    <ul className="space-y-1 text-muted-foreground font-mono text-[13px]">
                      <li><strong className="text-primary">AD8302</strong> Object Oriented Programming (Java)</li>
                      <li><strong className="text-primary">AD8301</strong> Data Structures Design Lab</li>
                      <li><strong className="text-primary">AD8303</strong> Database Management Systems</li>
                    </ul>
                  </div>

                  {/* I Year - Sem I & II */}
                  <div
                    className={`p-4 space-y-1.5 ${
                      selectedSemester === "sem1" || selectedSemester === "sem2"
                        ? "bg-accent/60"
                        : "bg-card"
                    }`}
                  >
                    <div className="flex items-center justify-between font-medium text-foreground">
                      <span>I Year · Semester I &amp; II</span>
                      <span className="font-mono text-xs text-muted-foreground">Foundation</span>
                    </div>
                    <ul className="space-y-1 text-muted-foreground font-mono text-[13px]">
                      <li><strong className="text-primary">GE3171</strong> C Programming Lab (Sem I)</li>
                      <li><strong className="text-primary">GE3271</strong> Python Programming Lab (Sem II)</li>
                    </ul>
                  </div>

                  {/* Universal DSA */}
                  <div className="p-4 space-y-1 bg-[#F8F9FA] dark:bg-muted/20">
                    <div className="flex items-center justify-between font-medium text-foreground">
                      <span>Universal For All Years</span>
                      <span className="font-mono text-xs text-primary font-semibold">Core</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Interactive Algorithm Visualizer &amp; 75 DSA Problem Sheets are available across all semesters.
                    </p>
                  </div>
                </div>
              </section>

              {/* Announcements */}
              <section className="border border-border rounded-md bg-card overflow-hidden">
                <div className="px-4 py-3 border-b border-border bg-[#F8F9FA] dark:bg-muted/30 flex items-center justify-between">
                  <h2 className="text-base font-semibold text-foreground font-heading">
                    Announcements
                  </h2>
                  <span className="text-sm font-mono text-muted-foreground">
                    Updates
                  </span>
                </div>

                <div className="divide-y divide-border text-sm">
                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono text-primary">
                      <span>Workshop</span>
                      <span>Oct 2026</span>
                    </div>
                    <p className="font-semibold text-foreground leading-snug">
                      Faculty Development Program on Cloud &amp; AI Virtual Laboratories
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      Hands-on sandbox demonstrations, interactive algorithm tracing, and student evaluation pipelines.
                    </p>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono text-primary">
                      <span>Curriculum Alignment</span>
                      <span>Autonomous / AU</span>
                    </div>
                    <p className="font-semibold text-foreground leading-snug">
                      Semester V Big Data &amp; AI Lab Sandbox Live
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      Integrated Hadoop HDFS cluster emulation, PySpark jobs, and A* heuristic search visualizations.
                    </p>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono text-primary">
                      <span>New Simulators</span>
                      <span>v3.2</span>
                    </div>
                    <p className="font-semibold text-foreground leading-snug">
                      Interactive Call Stack &amp; Memory Buffer Visualizer
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      Recursion trees, stack pointer tracking, and variable scope inspector enabled across all labs.
                    </p>
                  </div>
                </div>
              </section>

              {/* Academic Credit Mapping */}
              <section className="border border-border rounded-md bg-card p-4 space-y-3">
                <h2 className="text-sm font-mono uppercase tracking-wider text-primary font-semibold">
                  Academic Credit Mapping
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  All lab simulations are strictly mapped to the AICTE Model Curriculum and Anna
                  University Regulation 2021/2026 for continuous assessment and practical laboratory credits.
                </p>

                <button
                  type="button"
                  onClick={() => setIsCreditSyllabusOpen((prev) => !prev)}
                  aria-expanded={isCreditSyllabusOpen}
                  className="w-full pt-3 border-t border-border flex items-center justify-between text-sm font-medium text-primary hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>{isCreditSyllabusOpen ? "Hide Syllabus Mapping" : "View Syllabus Mapping"}</span>
                  {isCreditSyllabusOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>

                {isCreditSyllabusOpen && (
                  <div className="pt-2 border-t border-border text-sm space-y-2 text-muted-foreground">
                    <div className="font-medium text-foreground">Credit &amp; Evaluation Weightage</div>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Practical Lab Credit: 1.5 – 2.0 Credits per course</li>
                      <li>Continuous Internal Assessment: 60% (Observation, Execution, Viva)</li>
                      <li>End-Semester Practical Exam: 40% (Algorithm, Code &amp; Output)</li>
                    </ul>
                    <Link
                      href="/courses"
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline underline-offset-4 pt-1"
                    >
                      <span>Open Full Semester Curriculum</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </section>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
