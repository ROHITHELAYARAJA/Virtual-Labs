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

const PLATFORM_LINKS = [
  { name: "Virtual Labs Directory", href: "/labs" },
  { name: "Online Compiler", href: "/compiler" },
  { name: "DSA Visualizer", href: "/dsa-visualization" },
  { name: "Curriculum & Syllabus", href: "/courses" },
  { name: "Resource Vault", href: "/resources" },
];

const INSTITUTION_LINKS = [
  { name: "Portal Home", href: "/" },
  { name: "Student Dashboard", href: "/dashboard" },
  { name: "Student Sign In", href: "/auth/login" },
  { name: "Admin Portal", href: "/admin" },
];

export function Footer() {
  return (
    <footer className="bg-[#003A68] text-white dark:bg-[#081018] border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Row: Circular VSB Seal + Institution Name & Address */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src="/vsb-seal.png"
              alt="V.S.B. Engineering College Seal"
              className="w-10 h-10 rounded-full object-contain bg-white p-0.5 border border-white/20 shrink-0 select-none"
            />
            <div className="min-w-0">
              <p className="font-heading text-sm sm:text-base font-bold text-white tracking-tight">
                V.S.B. Engineering College
              </p>
              <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed">
                NH-67, Covai Road, Karudayampalayam Post, Karur &ndash; 639 111, Tamil Nadu &middot;{" "}
                <a
                  href="mailto:aids@vsb.ac.in"
                  className="text-white hover:text-[#FF8A00] underline-offset-4 hover:underline transition-colors"
                >
                  aids@vsb.ac.in
                </a>
              </p>
            </div>
          </div>
          <span className="inline-flex items-center self-start sm:self-center px-3 py-1 rounded bg-white/10 border border-white/15 text-xs font-medium text-white/90 whitespace-nowrap">
            Department of AI &amp; DS
          </span>
        </div>

        {/* 3 Clean Link Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white/90">
              Laboratories
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              {LABORATORY_LINKS.map((lab) => (
                <li key={lab.href}>
                  <Link
                    href={lab.href}
                    className="text-white/75 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {lab.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white/90">
              Platform
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 col-span-2 sm:col-span-1">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-white/90">
              Institution
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              {INSTITUTION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Understated Single-Line Copyright */}
        <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/75">
          <p>
            &copy; {new Date().getFullYear()} V.S.B. Engineering College &middot; Department of Artificial Intelligence &amp; Data Science Virtual Laboratories.
          </p>
          <p className="font-medium text-white/90">Rohith E &amp; Nishanth A</p>
        </div>
      </div>
    </footer>
  );
}
