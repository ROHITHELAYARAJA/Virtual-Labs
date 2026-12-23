import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const ACADEMIC_UPDATES = [
  {
    id: "notice-1",
    date: "Aug 24, 2026",
    tag: "Registration",
    title: "Virtual Labs Nodal Center — Semester Registration Open",
    summary:
      "Department student enrollment is open for algorithmic problem solving and simulation tracks.",
    link: "/labs",
    linkLabel: "Browse Labs",
  },
  {
    id: "notice-2",
    date: "Aug 18, 2026",
    tag: "Module Update",
    title: "Updated Data Structures Interactive Lab Modules",
    summary:
      "New simulators available for Circular Queues, AVL tree rotations, and Dijkstra shortest paths.",
    link: "/labs/data-structures",
    linkLabel: "Open DSA Lab",
  },
  {
    id: "notice-3",
    date: "Aug 10, 2026",
    tag: "Syllabus",
    title: "Regulation 2021/2026 Practical Syllabus Alignment",
    summary:
      "Updated lab manuals, evaluation rubrics, and semester course mappings are now published.",
    link: "/courses",
    linkLabel: "View Curriculum",
  },
];

export function AnnouncementsSection() {
  return (
    <section className="py-14 bg-muted/40 border-t border-border/60">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary font-semibold">
              Department Circulars
            </p>
            <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Academic Updates
            </h2>
          </div>

          <Link
            href="/courses"
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 self-start sm:self-auto"
          >
            <span>All curriculum notices</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3-Column Horizontal Bento Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ACADEMIC_UPDATES.map((update) => (
            <Link
              key={update.id}
              href={update.link}
              className="group rounded-2xl bg-card border border-border/80 p-5 surface-elevated hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                {/* Clean Emerald Tag + Date Pill Row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-accent text-accent-foreground border border-primary/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                    {update.tag}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {update.date}
                  </span>
                </div>

                <h3 className="font-heading text-sm sm:text-[0.95rem] font-bold tracking-tight text-foreground group-hover:text-primary transition-colors leading-snug">
                  {update.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed line-clamp-2">
                  {update.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
                <span>{update.linkLabel}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
