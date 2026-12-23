import React from "react";
import Link from "next/link";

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
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 border-t border-border">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Department Notices
      </h2>

      <div className="divide-y divide-border">
        {DEPARTMENT_NOTICES.map((notice) => (
          <Link
            key={notice.id}
            href={notice.link}
            className="group py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-muted/40 -mx-3 px-3 rounded-md transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
              <time className="font-mono text-xs text-muted-foreground w-28 shrink-0 tabular-nums">
                {notice.date}
              </time>
              <span className="text-sm font-medium text-foreground group-hover:underline underline-offset-4">
                {notice.title}
              </span>
            </div>

            <span className="text-sm font-medium text-foreground whitespace-nowrap shrink-0">
              {notice.linkLabel} →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
