import React from "react";
import Link from "next/link";

export function HeroObjectives() {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-10 border-b border-border">
      <p className="text-sm text-muted-foreground">
        V.S.B. Engineering College · Department of Artificial Intelligence &amp;
        Data Science
      </p>

      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mt-2">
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
          className="rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Browse Laboratories
        </Link>

        <Link
          href="/dsa-visualization"
          className="rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          DSA Visualizer
        </Link>

        <Link
          href="/courses"
          className="px-1 py-2 text-sm font-medium text-foreground underline underline-offset-4 hover:opacity-75 transition-opacity"
        >
          View Syllabus
        </Link>
      </div>
    </section>
  );
}
