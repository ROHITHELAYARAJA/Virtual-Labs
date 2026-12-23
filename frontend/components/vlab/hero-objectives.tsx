import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Layers } from "lucide-react";

export function HeroObjectives() {
  return (
    <section className="bg-card border-b border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-12">
        <p className="text-primary font-medium text-sm">
          V.S.B. Engineering College · Department of Artificial Intelligence &amp;
          Data Science
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mt-2">
          Department Virtual Laboratories
        </h1>

        <p className="text-base text-muted-foreground mt-3 max-w-2xl leading-relaxed">
          Laboratory manuals, guided experiments, bilingual lecture videos, and
          algorithm visualizers for the B.Tech Artificial Intelligence &amp; Data
          Science curriculum.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/labs"
            className="inline-flex items-center gap-2 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 text-sm font-medium transition-colors"
          >
            <span>Browse Laboratories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/dsa-visualization"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-background hover:border-primary/40 hover:text-primary hover:bg-accent/40 px-4 py-2 text-sm font-medium text-foreground transition-colors"
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>DSA Visualizer</span>
          </Link>

          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 rounded-md border border-transparent px-3.5 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-accent/50 transition-colors"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>View Syllabus</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
