import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Layers } from "lucide-react";

export function HeroObjectives() {
  return (
    <section className="pt-32 sm:pt-36 pb-10 bg-[#F8F9FA] dark:bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-primary font-semibold text-sm tracking-wide">
          V.S.B. Engineering College · Department of Artificial Intelligence &amp;
          Data Science
        </p>

        <h1 className="text-[32px] sm:text-[36px] leading-[1.15] font-bold tracking-tight text-foreground mt-2">
          Department Virtual Laboratories
        </h1>

        <p className="text-[15px] sm:text-base text-muted-foreground mt-3 max-w-2xl leading-relaxed">
          Laboratory manuals, guided experiments, bilingual lecture videos, and
          algorithm visualizers for the B.Tech Artificial Intelligence &amp; Data
          Science curriculum.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/labs"
            className="inline-flex items-center gap-2 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 text-[15px] font-medium transition-colors"
          >
            <span>Browse Laboratories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/compiler"
            className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-background text-primary hover:bg-accent px-4 py-2.5 text-[15px] font-medium transition-colors"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
            <span>Online Compiler</span>
          </Link>

          <Link
            href="/dsa-visualization"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-background hover:border-primary/40 hover:text-primary hover:bg-accent px-4 py-2.5 text-[15px] font-medium text-foreground transition-colors"
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>DSA Visualizer</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
