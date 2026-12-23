"use client";

import React from "react";
import Link from "next/link";

const LABORATORY_LINKS = [
  { name: "Data Structures (Java)", href: "/visualizer/bubble-sort" },
  { name: "Machine Learning Lab", href: "/labs/ai-machine-learning" },
  { name: "Operating Systems Lab", href: "/labs/operating-systems" },
  { name: "C Programming Lab", href: "/labs/c-programming" },
  { name: "Artificial Intelligence", href: "/labs/artificial-intelligence" },
  { name: "Cloud Services (AWS)", href: "/labs/cloud-service-management" },
];

const RESOURCE_LINKS = [
  { name: "Virtual Labs", href: "/labs" },
  { name: "DSA Visualizer", href: "/dsa-visualization" },
  { name: "Curriculum & Syllabus", href: "/courses" },
  { name: "Resource Vault", href: "/resources" },
];

const PORTAL_LINKS = [
  { name: "Home", href: "/" },
  { name: "Student Dashboard", href: "/dashboard" },
  { name: "Student Sign In", href: "/auth/login" },
  { name: "Admin Portal", href: "/admin" },
];

export function Footer() {
  return (
    <footer className="bg-muted/50 text-foreground border-t border-border py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Row: Circular VSB Seal + Institution Name & Address */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-border">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/vsb-seal.png"
              alt="V.S.B. Engineering College Seal"
              className="w-8 h-8 rounded-full object-contain bg-white p-0.5 border border-border shrink-0 select-none"
            />
            <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed tracking-tight">
              <span className="font-semibold text-foreground">
                V.S.B. Engineering College
              </span>
              {", NH-67, Karur \u2013 639 111 \u00b7 "}
              <a
                href="mailto:aids@vsb.ac.in"
                className="hover:text-primary underline-offset-4 hover:underline transition-colors"
              >
                aids@vsb.ac.in
              </a>
            </p>
          </div>
          <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
            Dept. of AI &amp; DS
          </span>
        </div>

        {/* Compact Plain Link Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold tracking-tight text-foreground">
              Laboratories
            </h3>
            <ul className="space-y-2 text-xs">
              {LABORATORY_LINKS.map((lab) => (
                <li key={lab.href}>
                  <Link
                    href={lab.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {lab.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold tracking-tight text-foreground">
              Resources
            </h3>
            <ul className="space-y-2 text-xs">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 col-span-2 sm:col-span-1">
            <h3 className="text-xs font-semibold tracking-tight text-foreground">
              Portal
            </h3>
            <ul className="space-y-2 text-xs">
              {PORTAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Understated Single-Line Copyright */}
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} V.S.B. Engineering College &middot; Department of AI &amp; DS Virtual Laboratories.
          </p>
          <p className="font-medium text-foreground/80">Rohith E &amp; Nishanth A</p>
        </div>
      </div>
    </footer>
  );
}
