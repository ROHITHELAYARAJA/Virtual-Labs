import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const LAB_FACILITIES = [
  {
    image: "/vsb-labs/lab-1.jpg",
    tag: "Computing Labs I – VI",
    title: "Department Workstations",
    description: "Practical bays for C, Python, Java & DBMS.",
    href: "/labs",
  },
  {
    image: "/vsb-labs/lab-4.jpg",
    tag: "Live Sandbox",
    title: "Online Code Compiler",
    description: "In-browser Java, Python, C++ & C execution.",
    href: "/compiler",
  },
  {
    image: "/vsb-labs/lab-2.jpg",
    tag: "AI & DS Curriculum",
    title: "Semester Coursework",
    description: "Structured lab syllabus & course alignment.",
    href: "/courses",
  },
];

export function VsbLabGallery() {
  return (
    <section
      aria-labelledby="vsb-facilities-heading"
      className="py-6 sm:py-7 bg-background border-b border-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 pb-4">
          <h2
            id="vsb-facilities-heading"
            className="text-sm sm:text-base font-semibold tracking-tight text-foreground"
          >
            V.S.B. Engineering College Facilities
          </h2>
          <Link
            href="/labs"
            className="text-xs sm:text-sm font-medium text-primary hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>All Labs</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LAB_FACILITIES.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-lg border border-border bg-card p-2.5 flex items-center gap-3.5 hover:border-primary/40 transition-colors"
            >
              <div className="w-24 sm:w-28 aspect-[4/3] rounded-md overflow-hidden bg-muted border border-border shrink-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <span className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-primary truncate">
                  {item.tag}
                </span>
                <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-snug">
                  {item.description}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mr-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
