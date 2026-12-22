"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, BookOpen, GraduationCap, ArrowRight, Layers } from "lucide-react";
import { Lab } from "@/data/labs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface LabCatalogueCardProps {
  lab: Lab;
}

export function LabCatalogueCard({ lab }: LabCatalogueCardProps) {
  const [isBooksOpen, setIsBooksOpen] = useState(false);
  const [isSyllabusOpen, setIsSyllabusOpen] = useState(false);

  const defaultBooks = lab.resources?.map((r) => `${r.title} (${r.category})`) || [
    "Mark Allen Weiss. Data Structures and Algorithm Analysis in Java, Pearson.",
    "Thomas H. Cormen et al. Introduction to Algorithms, MIT Press.",
    "Abraham Silberschatz et al. Operating System Concepts, Wiley.",
  ];

  const defaultSyllabus = [
    `AICTE Model Curriculum: ${lab.code || "AD8381"} - ${lab.name}`,
    `Anna University Regulation 2021/2026 Core Laboratory Course`,
    `Mapped Competency: Data Engineering, Simulation & Algorithmic Problem Solving`,
  ];

  return (
    <div className="w-full bg-card border border-border rounded-lg overflow-hidden shadow-xs hover:border-primary/50 transition-colors flex flex-col md:flex-row md:items-stretch justify-between">
      {/* Left Content Area */}
      <div className="p-4 sm:p-5 flex-1 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="text-[11px] font-mono font-bold bg-primary/10 text-primary border-primary/25 rounded-md"
          >
            {lab.code}
          </Badge>
          <Badge variant="outline" className="text-[11px] font-mono text-muted-foreground rounded-md">
            {lab.semester}
          </Badge>
          <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground font-mono">
            <Layers className="h-3 w-3 text-primary" />
            {lab.experimentsCount} Experiments
          </span>
          {lab.tags?.includes("New") && (
            <Badge
              variant="outline"
              className="text-[10px] font-mono font-bold bg-orange-500/10 text-[#ea580c] border-orange-500/25 rounded-md"
            >
              NEW
            </Badge>
          )}
        </div>

        <div className="space-y-1">
          <Link
            href={`/labs/${lab.id}`}
            className="text-base sm:text-lg font-bold text-foreground hover:text-primary transition-colors block font-heading"
          >
            {lab.name}
          </Link>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {lab.shortDesc}
          </p>
        </div>

        {/* Reference & Syllabus Toggles */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-primary">
          <button
            type="button"
            onClick={() => setIsBooksOpen((prev) => !prev)}
            className="inline-flex items-center gap-1 hover:underline cursor-pointer py-0.5"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Reference Books</span>
            {isBooksOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setIsSyllabusOpen((prev) => !prev)}
            className="inline-flex items-center gap-1 hover:underline cursor-pointer py-0.5"
          >
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Syllabus Mapping</span>
            {isSyllabusOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Expanded Reference Books Drawer */}
        {isBooksOpen && (
          <div className="p-3 bg-muted/40 rounded-lg border border-border text-xs space-y-1.5 text-foreground/90">
            <p className="font-bold text-foreground text-[11px] uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-primary" /> Recommended Textbooks
            </p>
            <ul className="list-disc list-inside space-y-1 pl-1 text-muted-foreground">
              {defaultBooks.slice(0, 3).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Expanded Syllabus Mapping Drawer */}
        {isSyllabusOpen && (
          <div className="p-3 bg-muted/40 rounded-lg border border-border text-xs space-y-1.5 text-foreground/90">
            <p className="font-bold text-foreground text-[11px] uppercase tracking-wider flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-primary" /> Curriculum Mapping
            </p>
            <ul className="list-disc list-inside space-y-1 pl-1 text-muted-foreground">
              {defaultSyllabus.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Right Institutional CTA Panel */}
      <div className="md:w-56 bg-muted/30 flex md:flex-col items-center justify-between md:justify-center gap-3 p-4 shrink-0 border-t md:border-t-0 md:border-l border-border">
        <div className="text-left md:text-center space-y-0.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            Offered By
          </div>
          <div className="text-xs font-bold text-foreground leading-snug">
            {lab.institute || "V.S.B. Engineering College"}
          </div>
        </div>

        <Button
          asChild
          size="sm"
          className="md:w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold text-xs gap-1.5 transition-colors"
        >
          <Link href={`/labs/${lab.id}`}>
            <span>Enter Lab</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
