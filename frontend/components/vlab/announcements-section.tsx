"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ACADEMIC_NOTICES = [
  {
    id: "notice-1",
    date: "Aug 24, 2026",
    title: "Virtual Labs Nodal Center — Semester Registration Open",
    summary: "Department student enrollment open for algorithmic problem solving and simulation tracks.",
    link: "/labs",
    isNew: true,
  },
  {
    id: "notice-2",
    date: "Aug 18, 2026",
    title: "Updated Data Structures Interactive Lab Modules",
    summary: "New simulators available for Circular Queues, AVL tree rotations, and Dijkstra shortest paths.",
    link: "/labs/data-structures",
    isNew: true,
  },
  {
    id: "notice-3",
    date: "Aug 10, 2026",
    title: "Regulation 2021/2026 Practical Syllabus Alignment",
    summary: "Updated lab manuals, evaluation rubrics, and semester course mappings are now published.",
    link: "/courses",
    isNew: false,
  },
];

export function AnnouncementsSection() {
  return (
    <section className="py-14 sm:py-16 px-4 sm:px-6 bg-background">
      <div className="container max-w-6xl mx-auto space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-primary font-semibold">
              Department Circulars
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-heading">
              Academic Notices
            </h2>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg divide-y divide-border">
          {ACADEMIC_NOTICES.map((notice) => (
            <Link
              key={notice.id}
              href={notice.link}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-accent/40 transition-colors"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-muted-foreground">
                    {notice.date}
                  </span>
                  {notice.isNew && (
                    <span className="px-1.5 py-0.5 rounded bg-accent text-accent-foreground border border-primary/20 font-mono text-[10px] font-semibold uppercase tracking-wider">
                      New
                    </span>
                  )}
                </div>
                <h3 className="font-heading text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  {notice.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-1">
                  {notice.summary}
                </p>
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary shrink-0">
                <span>View</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
