"use client";

import React from "react";
import Link from "next/link";
import { LABS_DATA } from "@/data/labs";
import { ArrowRight } from "lucide-react";

export function BroadAreasGrid() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-background border-b border-border">
      <div className="container max-w-6xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-primary font-semibold">
              Curriculum Catalogue
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-heading">
              Department Laboratories
            </h2>
          </div>

          <Link
            href="/labs"
            className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1.5 shrink-0"
          >
            <span>View all {LABS_DATA.length} laboratories</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Scannable Lab Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LABS_DATA.map((lab) => (
            <Link
              key={lab.id}
              href={`/labs/${lab.id}`}
              prefetch={true}
              className="group bg-card border border-border hover:border-primary/40 rounded-lg p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-primary tracking-wide">
                    {lab.code}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground bg-muted px-2 py-0.5 rounded border border-border/60">
                    {lab.semester}
                  </span>
                </div>

                <h3 className="font-heading text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                  {lab.name}
                </h3>

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-1">
                  {lab.shortDesc}
                </p>
              </div>

              <div className="pt-3 border-t border-border/70 flex items-center justify-between text-xs">
                <span className="font-mono text-muted-foreground">
                  {lab.experimentsCount} Experiments
                </span>
                <span className="font-semibold text-primary inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Open Lab</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
