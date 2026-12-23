import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const DEPARTMENT_NOTICES = [
  {
    id: "notice-1",
    date: "Aug 24, 2026",
    title: "Virtual Labs Nodal Center — Semester Registration Open",
    link: "/labs",
    linkLabel: "Browse Labs",
  },
  {
    id: "notice-2",
    date: "Aug 18, 2026",
    title: "Updated Data Structures Interactive Lab Modules",
    link: "/labs/data-structures",
    linkLabel: "Open DSA Lab",
  },
  {
    id: "notice-3",
    date: "Aug 10, 2026",
    title: "Regulation 2021/2026 Practical Syllabus Alignment",
    link: "/courses",
    linkLabel: "View Curriculum",
  },
];

export function AnnouncementsSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border">
      <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-tight text-foreground mb-5">
        Department Notices
      </h2>

      <div className="rounded-lg border border-border bg-card divide-y divide-border overflow-hidden">
        {DEPARTMENT_NOTICES.map((notice) => (
          <Link
            key={notice.id}
            href={notice.link}
            className="group px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-accent/50 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 min-w-0">
              <time className="font-mono text-sm text-muted-foreground w-32 shrink-0 tabular-nums">
                {notice.date}
              </time>
              <span className="text-[14px] sm:text-[15px] font-medium text-foreground group-hover:text-primary transition-colors">
                {notice.title}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 text-[14px] sm:text-[15px] font-medium text-primary whitespace-nowrap shrink-0">
              <span>{notice.linkLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
