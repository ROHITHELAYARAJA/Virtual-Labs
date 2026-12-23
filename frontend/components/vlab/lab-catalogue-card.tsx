"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, ArrowRight } from "lucide-react";
import { Lab } from "@/data/labs";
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
    <article className="w-full rounded-md border border-border bg-card p-5 transition-colors hover:border-primary/40 flex flex-col md:flex-row md:items-start justify-between gap-5">
      {/* Left Content Area */}
      <div className="flex-1 flex items-start gap-4 min-w-0">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden border border-border/80 bg-white p-0.5 shrink-0 flex items-center justify-center">
          <img
            src={`/lab-logos/${lab.id}.png`}
            alt={`${lab.name} logo`}
            className="w-full h-full object-contain rounded-md"
          />
        </div>
        <div className="flex-1 space-y-2.5 min-w-0">
        {/* Monospace Metadata Line */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-muted-foreground">
          <span className="font-semibold text-primary">{lab.code}</span>
          <span aria-hidden="true">·</span>
          <span>{lab.semester}</span>
          <span aria-hidden="true">·</span>
          <span>{lab.experimentsCount} Experiments</span>
          {lab.tags?.includes("New") && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                New
              </span>
            </>
          )}
        </div>

        {/* Title & Concise Description */}
        <div className="space-y-1">
          <Link
            href={`/labs/${lab.id}`}
            className="text-base sm:text-lg font-bold text-foreground hover:text-primary hover:underline underline-offset-4 block font-heading tracking-tight transition-colors"
          >
            {lab.name}
          </Link>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {lab.shortDesc}
          </p>
        </div>

        {/* Plain Text Topics */}
        {visibleTags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-muted/50 text-muted-foreground border border-border"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Expandable Plain Text Drawers Toggles */}
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-muted-foreground">
          <button
            type="button"
            onClick={() => setIsBooksOpen((prev) => !prev)}
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
          >
            <span>Reference Books</span>
            {isBooksOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setIsSyllabusOpen((prev) => !prev)}
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
          >
            <span>Syllabus Mapping</span>
            {isSyllabusOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Expanded Reference Books Drawer */}
        {isBooksOpen && (
          <div className="pt-2.5 mt-1 border-t border-border text-xs space-y-1.5 text-muted-foreground">
            <p className="font-mono font-semibold text-primary text-[11px] uppercase tracking-wider">
              Recommended Textbooks
            </p>
            <ul className="list-disc list-inside space-y-1 pl-1">
              {defaultBooks.slice(0, 3).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Expanded Syllabus Mapping Drawer */}
        {isSyllabusOpen && (
          <div className="pt-2.5 mt-1 border-t border-border text-xs space-y-1.5 text-muted-foreground">
            <p className="font-mono font-semibold text-primary text-[11px] uppercase tracking-wider">
              Curriculum Mapping
            </p>
            <ul className="list-disc list-inside space-y-1 pl-1">
              {defaultSyllabus.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      </div>

      {/* Right CTA Column */}
      <div className="md:w-44 flex md:flex-col items-center md:items-end justify-between gap-3 pt-4 md:pt-0 md:pl-5 shrink-0 border-t md:border-t-0 md:border-l border-border">
        <div className="text-left md:text-right space-y-0.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            Offered By
          </div>
          <div className="text-xs font-medium text-foreground leading-snug">
            {lab.institute || "V.S.B. Engineering College"}
          </div>
        </div>

        <Button
          asChild
          size="sm"
          className="md:w-full h-8 px-4 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md font-medium text-xs gap-1.5 transition-colors"
        >
          <Link href={`/labs/${lab.id}`}>
            <span>Open Lab</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>
    </article>
  );
}
