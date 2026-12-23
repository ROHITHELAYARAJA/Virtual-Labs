"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { LABS_DATA } from "@/data/labs";
import { LabCatalogueCard } from "@/components/vlab/lab-catalogue-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/context/auth-context";
import {
  Search,
  FlaskConical,
  Bell,
  Calendar,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  BookOpen,
  GraduationCap,
  Layers,
  Code2,
  BrainCircuit,
  Database,
  ShieldCheck,
  Cpu,
} from "lucide-react";

type SemesterFilter = "all" | "sem1" | "sem2" | "sem3" | "sem4" | "sem5";

const SEMESTER_OPTIONS: { id: SemesterFilter; label: string; icon: React.ElementType }[] = [
  { id: "all", label: "All Labs", icon: Layers },
  { id: "sem1", label: "Sem I", icon: Code2 },
  { id: "sem2", label: "Sem II", icon: Code2 },
  { id: "sem3", label: "Sem III", icon: Database },
  { id: "sem4", label: "Sem IV", icon: Cpu },
  { id: "sem5", label: "Sem V", icon: BrainCircuit },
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

      <main className="flex-1 pt-20 sm:pt-24 pb-20 bg-background">
        {/* Clean Airy Botanical Swiss Studio Header */}
        <section className="py-10 sm:py-12 border-b border-border/70 bg-card">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {/* Breadcrumb & Student Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground font-sans">
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" />
                <span className="text-foreground font-semibold">Virtual Laboratories</span>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" />
                <span className="text-primary font-mono font-semibold">{activeSemesterLabel}</span>
              </div>

              {studentProfile && (
                <Badge
                  variant="outline"
                  className="text-xs bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25 gap-1.5 font-mono rounded-full px-3 py-1"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{studentProfile.name}</span>
                  <span>({studentProfile.year || studentProfile.className})</span>
                </Badge>
              )}
            </div>

            {/* Concise Title, Subtitle & Pill Search */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-primary font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  V.S.B. Engineering College · AI &amp; Data Science
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight font-heading">
                  Virtual Laboratory Catalogue
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Interactive browser-based sandboxes for AI, Machine Learning, Deep Learning,
                  Big Data, Cloud Computing, DBMS, and Data Structures.
                </p>
              </div>

              {/* Search Input (rounded-full) */}
              <div className="relative w-full lg:w-96 shrink-0">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search labs by name, code, or topic..."
                  className="pl-10 pr-4 h-11 text-sm bg-background text-foreground placeholder:text-muted-foreground border-border/80 rounded-full focus-visible:ring-1 focus-visible:ring-primary"
                />
              </div>
            </div>

            {/* Crisp Semester Filter Pills & Reference Toggles */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                {SEMESTER_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isActive = selectedSemester === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedSemester(option.id)}
                      className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-150 cursor-pointer inline-flex items-center gap-1.5 ${
                        isActive
                          ? "bg-foreground text-background shadow-xs"
                          : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setIsDisciplineBooksOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-background hover:bg-accent hover:text-accent-foreground border border-border/80 text-foreground rounded-full cursor-pointer transition-colors"
                >
                  <BookOpen className="h-3.5 w-3.5 text-primary" />
                  <span>Textbooks</span>
                  {isDisciplineBooksOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={() => setIsDisciplineSyllabusOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-background hover:bg-accent hover:text-accent-foreground border border-border/80 text-foreground rounded-full cursor-pointer transition-colors"
                >
                  <GraduationCap className="h-3.5 w-3.5 text-primary" />
                  <span>Syllabus Map</span>
                  {isDisciplineSyllabusOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            {/* Collapsible Reference Books Panel */}
            {isDisciplineBooksOpen && (
              <div className="p-4 bg-muted/40 border border-border/80 rounded-2xl text-xs space-y-2 text-foreground">
                <h4 className="font-semibold text-primary uppercase tracking-wider text-[11px] font-mono">
                  Recommended Core Textbooks across Artificial Intelligence &amp; Data Science
                </h4>
                <ul className="list-disc list-inside space-y-1 pl-1 text-muted-foreground">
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
              <div className="p-4 bg-muted/40 border border-border/80 rounded-2xl text-xs space-y-2 text-foreground">
                <h4 className="font-semibold text-primary uppercase tracking-wider text-[11px] font-mono">
                  Anna University &amp; Autonomous Regulation Laboratory Mapping (AI &amp; DS)
                </h4>
                <ul className="list-disc list-inside space-y-1 pl-1 text-muted-foreground">
                  <li>Semester I &amp; II (I Year): GE3171 C Programming Lab • GE3271 Python Programming Lab</li>
                  <li>Semester III (II Year): AD8302 OOP (Java) Lab • AD8301 Data Structures Design Lab • AD8303 DBMS Lab</li>
                  <li>Semester IV (II Year): CS3461 Operating Systems Lab • AD8482 Business Analytics Lab • AD8581 Computer Networks Lab • AD8481 Deep Learning Lab</li>
                  <li>Semester V (III Year): AI3401 Artificial Intelligence Lab • CS8711 Big Data Analytics Lab • CS8811 Cloud Service Management Lab</li>
                </ul>
              </div>
            )}
          </div>
        </section>

        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
          {/* Main 2-Column Catalogue Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Filtered Labs List (8 Cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-sans flex items-center gap-2">
                  <span>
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
                  <Badge variant="outline" className="text-[10px] font-mono rounded-full px-2.5 bg-accent/60 text-accent-foreground border-primary/20">
                    {filteredLabs.length} Available
                  </Badge>
                </span>
                <span className="text-xs text-muted-foreground hidden sm:inline">
                  Select a laboratory to launch simulations
                </span>
              </div>

              <div className="space-y-4">
                {filteredLabs.map((lab) => (
                  <LabCatalogueCard key={lab.id} lab={lab} />
                ))}
              </div>

              {filteredLabs.length === 0 && (
                <div className="p-12 text-center bg-card rounded-2xl border border-dashed border-border/80 surface-elevated space-y-3">
                  <FlaskConical className="h-10 w-10 text-muted-foreground mx-auto" />
                  <h3 className="font-bold text-base font-heading">No laboratories matched your search</h3>
                  <p className="text-xs text-muted-foreground">
                    Try searching for AI, Big Data, Java, SQL, or switch the semester filter.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full px-5"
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

            {/* Right Column: Curriculum Guide, Announcements & Credits (4 Cols) */}
            <div className="lg:col-span-4 space-y-6">
              {/* Year-Wise Curriculum Mapping Card */}
              <Card className="border-border/80 bg-card surface-elevated overflow-hidden rounded-2xl">
                <CardHeader className="bg-muted/30 pb-3.5 border-b border-border/70">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-bold text-foreground font-heading flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-primary" />
                      <span>Academic Lab Mapping</span>
                    </CardTitle>
                    <Badge
                      variant="outline"
                      className="text-[10px] font-mono uppercase bg-accent text-accent-foreground border-primary/20 rounded-full px-2.5"
                    >
                      AI &amp; DS Dept
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="p-5 space-y-3 text-xs">
                  {/* III Year AIDS - Sem V */}
                  <div
                    className={`p-3.5 rounded-xl border transition-colors ${
                      selectedSemester === "sem5"
                        ? "bg-accent/70 border-primary/35"
                        : "bg-muted/30 border-border/60"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-foreground mb-1.5">
                      <span className="text-primary">III Year • Semester V</span>
                      <span className="font-mono text-[10px] px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                        2024–2028
                      </span>
                    </div>
                    <ul className="space-y-1 text-muted-foreground font-mono text-[11px] list-disc list-inside">
                      <li><strong className="text-foreground">AI3401:</strong> Artificial Intelligence Lab</li>
                      <li><strong className="text-foreground">CS8711:</strong> Big Data Analytics Lab</li>
                      <li><strong className="text-foreground">CS8811:</strong> Cloud Service Management Lab</li>
                    </ul>
                  </div>

                  {/* II Year AIDS - Sem IV */}
                  <div
                    className={`p-3.5 rounded-xl border transition-colors ${
                      selectedSemester === "sem4"
                        ? "bg-accent/70 border-primary/35"
                        : "bg-muted/30 border-border/60"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-foreground mb-1.5">
                      <span className="text-primary">II Year • Semester IV</span>
                      <span className="font-mono text-[10px] px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                        2025–2029
                      </span>
                    </div>
                    <ul className="space-y-1 text-muted-foreground font-mono text-[11px] list-disc list-inside">
                      <li><strong className="text-foreground">CS3461:</strong> Operating Systems Lab</li>
                      <li><strong className="text-foreground">AD8482:</strong> Business Analytics Lab</li>
                      <li><strong className="text-foreground">AD8581:</strong> Computer Networks Lab</li>
                      <li><strong className="text-foreground">AD8481:</strong> Deep Learning Lab</li>
                    </ul>
                  </div>

                  {/* II Year AIDS - Sem III */}
                  <div
                    className={`p-3.5 rounded-xl border transition-colors ${
                      selectedSemester === "sem3"
                        ? "bg-accent/70 border-primary/35"
                        : "bg-muted/30 border-border/60"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-foreground mb-1.5">
                      <span className="text-primary">II Year • Semester III</span>
                      <span className="font-mono text-[10px] px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                        2025–2029
                      </span>
                    </div>
                    <ul className="space-y-1 text-muted-foreground font-mono text-[11px] list-disc list-inside">
                      <li><strong className="text-foreground">AD8302:</strong> Object Oriented Programming (Java)</li>
                      <li><strong className="text-foreground">AD8301:</strong> Data Structures Design Lab</li>
                      <li><strong className="text-foreground">AD8303:</strong> Database Management Systems</li>
                    </ul>
                  </div>

                  {/* I Year - Sem I & II */}
                  <div
                    className={`p-3.5 rounded-xl border transition-colors ${
                      selectedSemester === "sem1" || selectedSemester === "sem2"
                        ? "bg-accent/70 border-primary/35"
                        : "bg-muted/30 border-border/60"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-foreground mb-1.5">
                      <span className="text-primary">I Year • Semester I &amp; II</span>
                      <span className="font-mono text-[10px] px-2 py-0.5 bg-primary/10 text-primary rounded-full">
                        Foundation
                      </span>
                    </div>
                    <ul className="space-y-1 text-muted-foreground font-mono text-[11px] list-disc list-inside">
                      <li><strong className="text-foreground">GE3171:</strong> C Programming Lab (Sem I)</li>
                      <li><strong className="text-foreground">GE3271:</strong> Python Programming Lab (Sem II)</li>
                    </ul>
                  </div>

                  {/* Universal DSA */}
                  <div className="p-3.5 rounded-xl border border-border/70 bg-muted/40">
                    <div className="flex items-center justify-between font-bold text-foreground mb-1">
                      <span>Universal For All Years</span>
                      <span className="font-mono text-[10px] px-2 py-0.5 bg-background text-muted-foreground rounded-full border border-border/80">
                        Core Studio
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      Interactive Algorithm Visualizer &amp; 75 DSA Problem Sheets are universal across all semesters.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Announcements Box */}
              <Card className="border-border/80 bg-card surface-elevated overflow-hidden rounded-2xl">
                <CardHeader className="bg-muted/30 pb-3.5 border-b border-border/70">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-bold text-foreground font-heading flex items-center gap-2">
                      <Bell className="h-4 w-4 text-primary" />
                      <span>Announcements</span>
                    </CardTitle>
                    <Badge
                      variant="outline"
                      className="text-[10px] font-sans font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25 rounded-full px-2.5"
                    >
                      Live Updates
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="p-5 space-y-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-muted/30 border border-border/70 space-y-1.5 hover:border-primary/40 transition-colors">
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="font-semibold text-primary">Upcoming Workshop</span>
                      <span className="flex items-center gap-1 font-medium">
                        <Calendar className="h-3 w-3" /> Oct 2026
                      </span>
                    </div>
                    <p className="font-semibold text-foreground leading-snug">
                      Faculty Development Program on Cloud &amp; AI Virtual Laboratories
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-[11px]">
                      Hands-on sandbox demonstrations, interactive algorithm tracing, and student evaluation pipelines.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-muted/30 border border-border/70 space-y-1.5 hover:border-primary/40 transition-colors">
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="font-semibold text-primary">Curriculum Alignment</span>
                      <span className="font-medium">Autonomous / AU</span>
                    </div>
                    <p className="font-semibold text-foreground leading-snug">
                      Semester V Big Data &amp; AI Lab Sandbox Live
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-[11px]">
                      Integrated Hadoop HDFS cluster emulation, PySpark jobs, and A* heuristic search visualizations.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-muted/30 border border-border/70 space-y-1.5 hover:border-primary/40 transition-colors">
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="font-semibold text-primary">New Simulators</span>
                      <span className="font-medium">v3.2</span>
                    </div>
                    <p className="font-semibold text-foreground leading-snug">
                      Interactive Call Stack &amp; Memory Buffer Visualizer
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-[11px]">
                      Recursion trees, stack pointer tracking, and variable scope inspector enabled across all labs.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Autonomous Academic Credit Box */}
              <Card className="border-border/80 bg-card surface-elevated p-5 space-y-3 rounded-2xl">
                <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider font-mono">
                  <GraduationCap className="h-4 w-4" />
                  <span>Academic Credit Mapping</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  All lab simulations are strictly mapped to the AICTE Model Curriculum and Anna
                  University Regulation 2021/2026 for continuous assessment and practical laboratory credits.
                </p>

                <button
                  type="button"
                  onClick={() => setIsCreditSyllabusOpen((prev) => !prev)}
                  aria-expanded={isCreditSyllabusOpen}
                  className="w-full pt-3 border-t border-border/70 flex items-center justify-between text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  <span>{isCreditSyllabusOpen ? "Hide Syllabus Mapping" : "View Syllabus Mapping"}</span>
                  {isCreditSyllabusOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>

                {isCreditSyllabusOpen && (
                  <div className="p-3.5 rounded-xl bg-muted/40 border border-border/70 text-[11px] space-y-2 text-muted-foreground">
                    <div className="font-semibold text-foreground">Credit &amp; Evaluation Weightage</div>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Practical Lab Credit: 1.5 – 2.0 Credits per course</li>
                      <li>Continuous Internal Assessment: 60% (Observation, Execution, Viva)</li>
                      <li>End-Semester Practical Exam: 40% (Algorithm, Code &amp; Output)</li>
                    </ul>
                    <Link
                      href="/courses"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline pt-1"
                    >
                      <span>Open Full Semester Curriculum</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
