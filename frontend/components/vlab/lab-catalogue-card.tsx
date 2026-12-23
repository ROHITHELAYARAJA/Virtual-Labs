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

  const visibleTags = (lab.tags || []).filter((t) => t !== "New").slice(0, 3);

  return (
    <div className="w-full rounded-2xl bg-card border border-border/80 p-6 surface-elevated hover:border-primary/40 transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
      {/* Left Content Area */}
      <div className="flex-1 space-y-3.5 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="text-[11px] font-mono font-semibold bg-accent text-accent-foreground border-primary/25 rounded-full px-2.5 py-0.5"
          >
            {lab.code}
          </Badge>
          <Badge
            variant="outline"
            className="text-[11px] font-mono text-muted-foreground border-border/80 bg-muted/40 rounded-full px-2.5 py-0.5"
          >
            {lab.semester}
          </Badge>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground font-mono pl-0.5">
            <Layers className="h-3.5 w-3.5 text-primary" />
            {lab.experimentsCount} Experiments
          </span>
          {lab.tags?.includes("New") && (
            <Badge
              variant="outline"
              className="text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25 rounded-full px-2 py-0.5"
            >
              NEW
            </Badge>
          )}
        </div>

        <div className="space-y-1.5">
          <Link
            href={`/labs/${lab.id}`}
            className="text-lg sm:text-xl font-bold text-foreground hover:text-primary transition-colors block font-heading tracking-tight"
          >
            {lab.name}
          </Link>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {lab.shortDesc}
          </p>
        </div>

        {/* Concise Syllabus Tags */}
        {visibleTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-muted/70 text-muted-foreground border border-border/60"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Reference & Syllabus Toggles */}
        <div className="flex flex-wrap items-center gap-4 pt-0.5 text-xs font-medium text-primary">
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
          <div className="p-3.5 bg-muted/40 rounded-xl border border-border/70 text-xs space-y-1.5 text-foreground/90">
            <p className="font-semibold text-foreground text-[11px] uppercase tracking-wider flex items-center gap-1.5">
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
          <div className="p-3.5 bg-muted/40 rounded-xl border border-border/70 text-xs space-y-1.5 text-foreground/90">
            <p className="font-semibold text-foreground text-[11px] uppercase tracking-wider flex items-center gap-1.5">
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

      {/* Right Institutional CTA Column */}
      <div className="md:w-48 flex md:flex-col items-center md:items-end justify-between gap-3 pt-4 md:pt-0 md:pl-6 shrink-0 border-t md:border-t-0 md:border-l border-border/70">
        <div className="text-left md:text-right space-y-0.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            Offered By
          </div>
          <div className="text-xs font-semibold text-foreground leading-snug">
            {lab.institute || "V.S.B. Engineering College"}
          </div>
        </div>

        <Button
          asChild
          size="sm"
          className="md:w-full h-9 px-5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold text-xs gap-1.5 transition-colors shadow-xs"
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
