import React from "react";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";

const LAB_FACILITIES = [
  {
    image: "/vsb-labs/lab-1.jpg",
    tag: "Programming Labs I – VI",
    title: "High-Capacity Computing Bays",
    description:
      "Networked Dell 24-inch workstations running Windows 11, Ubuntu Linux, OpenJDK 21, Python 3.12, and GCC for 60+ students per batch.",
    href: "/labs",
    cta: "Explore All Labs",
  },
  {
    image: "/vsb-labs/lab-4.jpg",
    tag: "Live Execution Sandbox",
    title: "Coding & Algorithm Practice",
    description:
      "Write, compile, and test Java, Python, C++, and C solutions with custom input, instant error diagnostics, and complexity analysis.",
    href: "/compiler",
    cta: "Launch Compiler",
  },
  {
    image: "/vsb-labs/lab-2.jpg",
    tag: "Department of AI & DS",
    title: "Faculty-Guided Practicals",
    description:
      "Structured Anna University Regulation 2021 & 2026 experiments covering Data Structures, DBMS, Networks, Machine Learning, and Cloud.",
    href: "/curriculum",
    cta: "View Curriculum",
  },
];

export function VsbLabGallery() {
  return (
    <section
      aria-labelledby="vsb-facilities-heading"
      className="py-10 sm:py-12 bg-white dark:bg-background border-b border-border"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Campus &amp; Virtual Infrastructure</span>
            </div>
            <h2
              id="vsb-facilities-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-foreground"
            >
              V.S.B. Engineering College Laboratories
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Mirrored directly from our physical computing bays in Karur to
            enable anytime, anywhere laboratory practice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LAB_FACILITIES.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border bg-card overflow-hidden flex flex-col justify-between hover:border-primary/40 transition-colors shadow-2xs"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-muted border-b border-border">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 sm:p-5 space-y-2">
                  <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider text-primary bg-accent px-2.5 py-0.5 rounded">
                    {item.tag}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-border/60">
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
