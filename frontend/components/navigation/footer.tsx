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

const PLATFORM_LINKS = [
  { name: "Virtual Labs", href: "/labs" },
  { name: "DSA Visualizer", href: "/dsa-visualization" },
  { name: "Curriculum & Syllabus", href: "/courses" },
  { name: "Resource Vault", href: "/resources" },
  { name: "Student Dashboard", href: "/dashboard" },
];

const INSTITUTION_LINKS = [
  { name: "Home Overview", href: "/" },
  { name: "Student Sign In", href: "/auth/login" },
  { name: "Admin Portal", href: "/admin" },
];

export function Footer() {
  return (
    <footer className="bg-white dark:bg-[#0A0A0B] text-foreground border-t border-border/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Institutional Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/vsb-seal.png"
                alt="V.S.B. Engineering College Seal"
                className="w-10 h-10 rounded-full object-contain bg-white p-0.5 border border-border/80 shrink-0 select-none"
              />
              <div className="flex flex-col min-w-0">
                <span className="font-heading font-bold text-base text-foreground tracking-tight leading-snug">
                  V.S.B. Engineering College
                </span>
                <span className="text-xs font-medium text-primary tracking-tight leading-tight">
                  Department of Artificial Intelligence &amp; Data Science
                </span>
              </div>
            </div>

            <p className="text-muted-foreground text-xs sm:text-sm max-w-sm leading-relaxed">
              Departmental virtual laboratory studio supporting experiential computing through interactive simulations, execution traces, and structured assessments.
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

          {/* Clean 3-Column Link Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h3 className="font-sans text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                Laboratories
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13px]">
                {CORE_LABS.map((lab) => (
                  <li key={lab.href}>
                    <Link
                      href={lab.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {lab.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-sans text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                Platform
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13px]">
                {PLATFORM_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h3 className="font-sans text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                Institution
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-[13px]">
                {INSTITUTION_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Ultra-Clean Bottom Copyright Bar */}
        <div className="pt-6 mt-12 border-t border-border/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} V.S.B. Engineering College &middot; Department of AI &amp; DS Virtual Laboratories.
          </p>
          <p>Designed &amp; Developed by Rohith E &amp; Nishanth A</p>
        </div>
      </div>
    </footer>
  );
}
