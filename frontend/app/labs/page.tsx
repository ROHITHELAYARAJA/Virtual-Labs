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
  Info,
  ShieldCheck,
  Cpu,
} from "lucide-react";

type SemesterFilter = "all" | "sem1" | "sem2" | "sem3" | "sem4" | "sem5";

const SEMESTER_OPTIONS: { id: SemesterFilter; label: string; icon: React.ElementType }[] = [
  { id: "sem1", label: "Sem I", icon: Code2 },
  { id: "sem2", label: "Sem II", icon: Code2 },
  { id: "sem3", label: "Sem III", icon: Database },
  { id: "sem4", label: "Sem IV", icon: Cpu },
  { id: "sem5", label: "Sem V", icon: BrainCircuit },
  { id: "all", label: "All Labs", icon: Layers },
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

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="flex-1 pb-16 bg-background">
        {/* Clean Warm-Ivory & Crimson-Accented Institutional Academic Header */}
        <section className="bg-card border-b border-border pt-28 sm:pt-32 pb-8">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground font-sans">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-foreground font-semibold">Artificial Intelligence &amp; Data Science</span>
              <span>/</span>
              <span className="text-primary font-mono font-semibold">
                {selectedSemester === "sem1"
                  ? "I Year • Semester I Labs"
                  : selectedSemester === "sem2"
                  ? "I Year • Semester II Labs"
                  : selectedSemester === "sem3"
                  ? "II Year • Semester III Labs"
                  : selectedSemester === "sem4"
                  ? "II Year • Semester IV Labs"
                  : selectedSemester === "sem5"
                  ? "III Year • Semester V Labs"
                  : "All Academic Labs"}
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="block w-8 h-0.5 bg-primary shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-primary font-semibold">
                    V.S.B. Engineering College · Laboratory Catalogue
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight font-heading">
                  Department of Artificial Intelligence &amp; Data Science
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                  Virtual Laboratories in Artificial Intelligence, Machine Learning, Deep Learning,
                  Big Data Analytics, Cloud Computing, Database Systems, and Data Structures.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80 shrink-0">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search labs (e.g. AI, Big Data, Java, DSA)..."
                  className="pl-9 h-10 text-xs bg-background text-foreground placeholder:text-muted-foreground border-border rounded-lg focus-visible:ring-1 focus-visible:ring-primary"
                />
              </div>
            </div>

            {/* Expandable Discipline Reference & Syllabus Triggers */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setIsDisciplineBooksOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-background hover:bg-accent hover:text-accent-foreground border border-border text-foreground rounded-lg cursor-pointer transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5 text-primary" />
                <span>Reference Books</span>
                {isDisciplineBooksOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setIsDisciplineSyllabusOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-background hover:bg-accent hover:text-accent-foreground border border-border text-foreground rounded-lg cursor-pointer transition-colors"
              >
                <GraduationCap className="h-3.5 w-3.5 text-primary" />
                <span>Syllabus Mapping</span>
                {isDisciplineSyllabusOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            </div>

            {/* Collapsible Reference Books Panel */}
            {isDisciplineBooksOpen && (
              <div className="p-4 bg-muted/40 border border-border rounded-lg text-xs space-y-2 text-foreground">
                <h4 className="font-bold text-primary uppercase tracking-wider text-[11px] font-mono">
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
              <div className="p-4 bg-muted/40 border border-border rounded-lg text-xs space-y-2 text-foreground">
                <h4 className="font-bold text-primary uppercase tracking-wider text-[11px] font-mono">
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

        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">

          {/* Semester Awareness & Unified Filter Bar */}
          <div className="bg-card border border-border rounded-lg p-4 sm:p-5 shadow-xs space-y-4">
            <div className="p-3.5 rounded-lg bg-accent/50 border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-xs">
                  <p className="font-bold text-foreground">Year-Wise Laboratory Semesters</p>
                  <p className="text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">First Year (I AIDS):</span> Semester I &amp; II •{" "}
                    <span className="font-semibold text-foreground">Second Year (II AIDS):</span> Semester III &amp; IV •{" "}
                    <span className="font-semibold text-foreground">Third Year (III AIDS):</span> Semester V •{" "}
                    <span className="font-semibold text-foreground">DSA Studio:</span> Universal across all years.
                  </p>
                </div>
              </div>

              {studentProfile && (
                <div className="shrink-0 flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className="text-xs bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 gap-1 font-mono rounded-md"
                  >
                    <ShieldCheck className="h-3 w-3" />
                    <span>{studentProfile.name}</span>
                    <span>({studentProfile.year || studentProfile.className})</span>
                  </Badge>
                </div>
              )}
            </div>

            {/* Unified Institutional Semester Filter Pills */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 border-t border-border/60">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-1">
                  Filter by Semester:
                </span>

                {SEMESTER_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isActive = selectedSemester === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedSemester(option.id)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 border ${
                        isActive
                          ? "bg-primary text-primary-foreground border-primary shadow-xs"
                          : "bg-muted text-muted-foreground hover:text-foreground border-border"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <span className="text-xs text-muted-foreground font-mono">
                Showing {filteredLabs.length}{" "}
                {selectedSemester === "sem1"
                  ? "Semester I"
                  : selectedSemester === "sem2"
                  ? "Semester II"
                  : selectedSemester === "sem3"
                  ? "Semester III"
                  : selectedSemester === "sem4"
                  ? "Semester IV"
                  : selectedSemester === "sem5"
                  ? "Semester V"
                  : "Catalogue"}{" "}
                Labs
              </span>
            </div>
          </div>

          {/* Main 2-Column Catalogue Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Filtered Labs List (8 Cols) */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-sans flex items-center gap-2">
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
                  <Badge variant="outline" className="text-[10px] font-mono rounded-md">
                    {filteredLabs.length} Available
                  </Badge>
                </span>
                <span className="text-xs text-muted-foreground hidden sm:inline">
                  Select a laboratory to launch simulations
                </span>
              </div>

              <div className="space-y-3.5">
                {filteredLabs.map((lab) => (
                  <LabCatalogueCard key={lab.id} lab={lab} />
                ))}
              </div>

              {filteredLabs.length === 0 && (
                <div className="p-12 text-center bg-card rounded-lg border border-dashed border-border space-y-3">
                  <FlaskConical className="h-10 w-10 text-muted-foreground mx-auto" />
                  <h3 className="font-bold text-base">No laboratories matched your search query</h3>
                  <p className="text-xs text-muted-foreground">
                    Try searching for AI, Big Data, Java, SQL, or switch the semester filter.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-lg"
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
            <div className="lg:col-span-4 space-y-5">
              {/* Year-Wise Curriculum Mapping Card */}
              <Card className="border-border bg-card shadow-xs overflow-hidden rounded-lg">
                <CardHeader className="bg-muted/40 pb-3 border-b border-border/60">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-bold text-foreground font-heading flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-primary" />
                      <span>Academic Lab Mapping</span>
                    </CardTitle>
                    <Badge
                      variant="outline"
                      className="text-[10px] font-mono uppercase bg-accent text-accent-foreground border-primary/20 rounded-md"
                    >
                      AI &amp; DS Dept
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="p-4 space-y-3 text-xs">
                  {/* III Year AIDS - Sem V */}
                  <div
                    className={`p-3 rounded-lg border transition-colors ${
                      selectedSemester === "sem5"
                        ? "bg-primary/10 border-primary/40"
                        : "bg-muted/30 border-border/60"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-foreground mb-1">
                      <span className="text-primary">III Year • Semester V</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary rounded">
                        2024–2028 Batch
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
                    className={`p-3 rounded-lg border transition-colors ${
                      selectedSemester === "sem4"
                        ? "bg-primary/10 border-primary/40"
                        : "bg-muted/30 border-border/60"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-foreground mb-1">
                      <span className="text-primary">II Year • Semester IV</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary rounded">
                        2025–2029 Batch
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
                    className={`p-3 rounded-lg border transition-colors ${
                      selectedSemester === "sem3"
                        ? "bg-primary/10 border-primary/40"
                        : "bg-muted/30 border-border/60"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-foreground mb-1">
                      <span className="text-primary">II Year • Semester III</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary rounded">
                        2025–2029 Batch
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
                    className={`p-3 rounded-lg border transition-colors ${
                      selectedSemester === "sem1" || selectedSemester === "sem2"
                        ? "bg-primary/10 border-primary/40"
                        : "bg-muted/30 border-border/60"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-foreground mb-1">
                      <span className="text-primary">I Year • Semester I &amp; II</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary rounded">
                        Foundation
                      </span>
                    </div>
                    <ul className="space-y-1 text-muted-foreground font-mono text-[11px] list-disc list-inside">
                      <li><strong className="text-foreground">GE3171:</strong> C Programming Lab (Sem I)</li>
                      <li><strong className="text-foreground">GE3271:</strong> Python Programming Lab (Sem II)</li>
                    </ul>
                  </div>

                  {/* Universal DSA */}
                  <div className="p-3 rounded-lg border border-border/80 bg-muted/40">
                    <div className="flex items-center justify-between font-bold text-foreground mb-1">
                      <span>Universal For All Years</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 bg-muted text-muted-foreground rounded border border-border">
                        Core Studio
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      Interactive Algorithm Visualizer &amp; 75 DSA Problem Sheets are universal across all semesters.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Announcements Box */}
              <Card className="border-border bg-card shadow-xs overflow-hidden rounded-lg">
                <CardHeader className="bg-muted/40 pb-3 border-b border-border/60">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-bold text-foreground font-heading flex items-center gap-2">
                      <Bell className="h-4 w-4 text-primary" />
                      <span>Announcements</span>
                    </CardTitle>
                    <Badge
                      variant="outline"
                      className="text-[10px] font-sans font-semibold bg-accent text-accent-foreground border-primary/20 rounded-md"
                    >
                      Live Updates
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="p-4 space-y-3 text-xs">
                  <div className="p-3 rounded-lg bg-muted/40 border border-border/70 space-y-1.5 hover:border-primary/40 transition-colors">
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="font-semibold text-primary">Upcoming Workshop</span>
                      <span className="flex items-center gap-1 font-medium">
                        <Calendar className="h-3 w-3" /> Oct 2026
                      </span>
                    </div>
                    <p className="font-bold text-foreground leading-snug">
                      Faculty Development Program on Cloud &amp; AI Virtual Laboratories
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-[11px]">
                      Hands-on sandbox demonstrations, interactive algorithm tracing, and student evaluation pipelines.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-muted/40 border border-border/70 space-y-1.5 hover:border-primary/40 transition-colors">
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="font-semibold text-primary">Curriculum Alignment</span>
                      <span className="font-medium">Autonomous / AU</span>
                    </div>
                    <p className="font-bold text-foreground leading-snug">
                      Semester V Big Data &amp; AI Lab Sandbox Live
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-[11px]">
                      Integrated Hadoop HDFS cluster emulation, PySpark jobs, and A* heuristic search visualizations.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-muted/40 border border-border/70 space-y-1.5 hover:border-primary/40 transition-colors">
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="font-semibold text-primary">New Simulators</span>
                      <span className="font-medium">v3.2</span>
                    </div>
                    <p className="font-bold text-foreground leading-snug">
                      Interactive Call Stack &amp; Memory Buffer Visualizer
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-[11px]">
                      Recursion trees, stack pointer tracking, and variable scope inspector enabled across all labs.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Autonomous Academic Credit Box with Interactive Syllabus Mapping Toggle */}
              <Card className="border-border bg-card shadow-xs p-4 space-y-3 rounded-lg">
                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider font-sans">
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
                  className="w-full pt-2 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  <span>{isCreditSyllabusOpen ? "Hide Syllabus Mapping" : "View Syllabus Mapping"}</span>
                  {isCreditSyllabusOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>

                {isCreditSyllabusOpen && (
                  <div className="p-3 rounded-lg bg-muted/40 border border-border text-[11px] space-y-2 text-muted-foreground">
                    <div className="font-bold text-foreground">Credit &amp; Evaluation Weightage</div>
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
