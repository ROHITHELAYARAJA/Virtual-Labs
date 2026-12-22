"use client";

import React from "react";
import Link from "next/link";
import { LABS_DATA } from "@/data/labs";
import { Button } from "@/components/ui/button";
import { ArrowRight, Layers } from "lucide-react";

const SUMMARY_ITEMS = [
  { value: `${LABS_DATA.length}`, label: "Laboratories" },
  { value: "120+", label: "Experiments" },
  { value: "Self-Paced", label: "Quizzes" },
];

export function HeroObjectives() {
  return (
    <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 bg-background border-b border-border">
      <div className="container max-w-6xl mx-auto">
        <div className="max-w-3xl space-y-6">
          {/* Subtle Crimson Accent Rule & Institutional Kicker */}
          <div className="flex items-center gap-3">
            <span className="block w-10 h-0.5 bg-primary shrink-0" aria-hidden="true" />
            <span className="text-xs font-mono uppercase tracking-[0.14em] text-primary font-semibold">
              V.S.B. Engineering College · Autonomous
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-[1.08] font-heading">
            Virtual Laboratories
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Interactive laboratory platform for the Department of Artificial Intelligence &amp; Data
            Science, V.S.B. Engineering College.
          </p>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-6 h-11 font-semibold text-sm gap-2 transition-colors"
            >
              <Link href="/labs">
                <span>Browse Laboratories</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-lg px-6 h-11 text-sm font-semibold bg-card border-border text-foreground hover:border-primary hover:text-primary hover:bg-accent/50 transition-colors gap-2"
            >
              <Link href="/dsa-visualization">
                <Layers className="h-4 w-4" />
                <span>DSA Visualizer</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Compact Single-Row 3-Item Academic Summary */}
        <div className="mt-12 pt-8 border-t border-border grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl">
          {SUMMARY_ITEMS.map((item) => (
            <div key={item.label} className="space-y-0.5">
              <div className="text-xl sm:text-2xl font-bold text-foreground font-heading tracking-tight">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
