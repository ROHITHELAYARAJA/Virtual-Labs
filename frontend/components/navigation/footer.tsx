"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

const CORE_LABS = [
  { name: "Data Structures (Java)", href: "/visualizer/bubble-sort" },
  { name: "Machine Learning Lab", href: "/labs/ai-machine-learning" },
  { name: "Operating Systems Lab", href: "/labs/operating-systems" },
  { name: "C Programming Lab", href: "/labs/c-programming" },
  { name: "Artificial Intelligence", href: "/labs/artificial-intelligence" },
  { name: "Cloud Services (AWS)", href: "/labs/cloud-service-management" },
];

const QUICK_LINKS = [
  { name: "Virtual Labs", href: "/labs" },
  { name: "DSA Visualizer", href: "/dsa-visualization" },
  { name: "Curriculum & Syllabus", href: "/courses" },
  { name: "Resource Vault", href: "/resources" },
  { name: "Student Dashboard", href: "/dashboard" },
  { name: "Admin Portal", href: "/admin" },
];

export function Footer() {
  return (
    <footer className="bg-[#F3F1EC] dark:bg-[#181614] text-foreground border-t border-border">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Institution & Address */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/vsb-seal.png"
                alt="V.S.B. Engineering College Seal"
                className="w-12 h-12 rounded-full object-contain bg-white p-0.5 ring-1 ring-border shadow-xs shrink-0 select-none"
              />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-base sm:text-lg text-foreground tracking-tight leading-snug">
                  V.S.B. Engineering College
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-primary tracking-tight leading-tight">
                  Department of Artificial Intelligence &amp; Data Science
                </span>
              </div>
            </div>

            <p className="text-muted-foreground text-xs sm:text-sm max-w-md leading-relaxed">
              Official departmental virtual laboratory platform supporting experiential learning through interactive simulations, execution traces, and structured self-assessments.
            </p>

            <div className="pt-1 space-y-2 text-xs text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                <span>NH-67, Karur – 639 111, Tamil Nadu, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                <a
                  href="mailto:aids@vsb.ac.in"
                  className="hover:text-primary transition-colors"
                >
                  aids@vsb.ac.in
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Core Laboratories */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
              Core Laboratories
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              {CORE_LABS.map((lab) => (
                <li key={lab.href}>
                  <Link
                    href={lab.href}
                    className="text-foreground/80 hover:text-primary transition-colors"
                  >
                    {lab.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground/80 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Understated Single-Line Copyright */}
        <div className="pt-8 mt-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} V.S.B. Engineering College &middot; Department of AI &amp; DS Virtual Laboratories.
          </p>
          <p>Designed &amp; Developed by Rohith E &amp; Nishanth A</p>
        </div>
      </div>
    </footer>
  );
}
