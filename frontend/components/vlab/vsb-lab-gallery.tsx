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
            V.S.B. Engineering College Laboratories
          </h2>
          <Link
            href="/labs"
            className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>All Labs</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LAB_FACILITIES.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between hover:border-primary/40 transition-colors"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-muted border-b border-border">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider text-primary">
                    {item.tag}
                  </span>
                  <h3 className="text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
