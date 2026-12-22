"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LogIn,
  Search,
  X,
  ArrowRight,
  Menu
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { ModeToggle } from "@/components/global/mode-toggle";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

const NAV_ITEMS = [
  { name: "Labs", href: "/labs" },
  { name: "DSA Visualizer", href: "/dsa-visualization" },
  { name: "Curriculum", href: "/courses" },
  { name: "ML Track", href: "/labs/ai-machine-learning" },
  { name: "Resources", href: "/resources" },
];

const SEARCH_ITEMS = [
  { title: "Bubble Sort Algorithm", category: "Data Structures", url: "/visualizer/bubble-sort", desc: "Adjacent comparisons and bubbling passes in Java" },
  { title: "Selection Sort Algorithm", category: "Data Structures", url: "/visualizer/selection-sort", desc: "Minimum index scanning and in-place swapping" },
  { title: "Insertion Sort Algorithm", category: "Data Structures", url: "/visualizer/insertion-sort", desc: "Key extraction and adaptive backward shifting" },
  { title: "Stack Operations & LIFO", category: "Data Structures", url: "/visualizer/stack", desc: "Push, pop, peek, overflow & underflow in Java" },
  { title: "Queue & Circular Queue", category: "Data Structures", url: "/visualizer/queue", desc: "FIFO operations, modulo wrap & buffer management" },
  { title: "Singly Linked List", category: "Data Structures", url: "/experiments/dsa-exp-1-singly-linked-list-implementation-and-operations", desc: "Dynamic node allocations, head/tail insert & reversal" },
  { title: "Linear Regression & Gradient Descent", category: "Machine Learning", url: "/labs/ai-machine-learning", desc: "Vectorized MSE loss minimization with NumPy" },
  { title: "K-Nearest Neighbors (KNN)", category: "Machine Learning", url: "/labs/data-science-analytics", desc: "Euclidean distance classification & decision boundary" },
  { title: "C Programming Lab", category: "Virtual Labs", url: "/labs/c-programming", desc: "Formatted I/O, Pointers, Memory Allocation & Structures" },
  { title: "Python Programming Lab", category: "Virtual Labs", url: "/labs/python-programming", desc: "Dynamic typing, Loops, List Comprehensions, OOP & Exceptions" },
  { title: "Operating Systems Lab", category: "Virtual Labs", url: "/labs/operating-systems", desc: "CPU Scheduling (FCFS/SJF), Semaphores & Banker's Algorithm" },
  { title: "Artificial Intelligence Lab", category: "Virtual Labs", url: "/labs/artificial-intelligence", desc: "A* Search, Minimax Alpha-Beta Pruning & N-Queens" },
  { title: "Big Data Analytics Lab", category: "Virtual Labs", url: "/labs/big-data-analytics", desc: "Hadoop HDFS cluster, Distributed MapReduce & PySpark" },
  { title: "Cloud Service Management Lab", category: "Virtual Labs", url: "/labs/cloud-service-management", desc: "AWS EC2/S3, Docker Compose & Kubernetes" },
  { title: "DSA Visualization Studio", category: "Simulators", url: "/visualizer", desc: "Interactive sandbox for 11+ algorithms and trees" },
  { title: "Student Progress & Certificate", category: "Dashboard", url: "/dashboard", desc: "Track completed labs and view achievements" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, studentProfile } = useAuth() || {};

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeStudentName, setActiveStudentName] = useState<string | null>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const isScrolledRef = useRef(false);

  useEffect(() => {
    setMounted(true);

    const syncStudent = () => {
      if (studentProfile?.name) {
        setActiveStudentName(studentProfile.name);
      } else if (user?.displayName) {
        setActiveStudentName(user.displayName);
      } else if (typeof window !== "undefined") {
        const active = localStorage.getItem("vlab_active_student") || localStorage.getItem("vsb_student_profile_data");
        if (active) {
          try {
            const act = JSON.parse(active);
            if (act.name) setActiveStudentName(act.name);
          } catch {}
        }
      }
    };
    syncStudent();

    window.addEventListener("storage", syncStudent);

    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        const scrolled = window.scrollY > 20;
        if (scrolled !== isScrolledRef.current) {
          isScrolledRef.current = scrolled;
          setIsScrolled(scrolled);
        }
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("storage", syncStudent);
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [studentProfile, user]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isItemActive = (href: string) => {
    if (href === "/labs") {
      return pathname === "/labs" || (pathname.startsWith("/labs") && !pathname.startsWith("/labs/ai-machine-learning")) || pathname.startsWith("/experiments");
    }
    return pathname === href || pathname.startsWith(href);
  };

  const filteredSearch = SEARCH_ITEMS.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Institutional Header: Warm Stone / Card Masthead + V.S.B. Deep Crimson Navigation Strip */}
      <header
        className={`fixed top-0 inset-x-0 z-50 w-full transition-shadow duration-200 ${
          isScrolled ? "shadow-sm" : ""
        }`}
      >
        {/* Top Institutional Bar */}
        <div className="w-full bg-card border-b border-border">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
            {/* Left: Official V.S.B. Engineering College Circular Seal & Department */}
            <Link href="/" className="flex items-center gap-3 group select-none py-1 min-w-0">
              <img
                src="/vsb-seal.png"
                alt="V.S.B. Engineering College Seal"
                className="w-10 h-10 rounded-full object-contain border border-border/60 bg-white p-0.5 shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <span className="font-heading font-bold text-sm sm:text-base md:text-[17px] text-foreground tracking-tight leading-snug truncate">
                  V.S.B. Engineering College
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-primary tracking-tight leading-tight truncate">
                  Department of Artificial Intelligence &amp; Data Science
                </span>
              </div>
            </Link>

            {/* Right: Search Trigger & Theme Toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-secondary/70 border border-border text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors cursor-pointer rounded-md"
              >
                <Search className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs font-sans">Search labs, topics...</span>
                <kbd className="text-[10px] font-mono px-1.5 py-0.5 bg-card border border-border rounded text-muted-foreground ml-2">
                  Ctrl+K
                </kbd>
              </button>

              <ModeToggle />
            </div>
          </div>
        </div>

        {/* Navigation Strip: Deep V.S.B. Crimson (Light) / Warm Charcoal (Dark) */}
        <div className="w-full bg-[#7F1D1D] text-white dark:bg-[#1C1917] dark:border-b dark:border-border">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Primary Navigation"
              onMouseLeave={() => setHoveredHref(null)}
              className="hidden md:flex items-center justify-between h-11 sm:h-12 select-none text-sm"
            >
              {/* Left Side: Home Link */}
              <div className="flex items-center gap-1">
                <Link
                  href="/"
                  className={`px-3.5 py-1.5 rounded-md transition-colors tracking-wide text-xs sm:text-[13px] ${
                    pathname === "/"
                      ? "bg-white/15 text-white font-semibold"
                      : "text-white/80 hover:text-white hover:bg-white/10 font-medium"
                  }`}
                >
                  Home
                </Link>
              </div>

              {/* Right Side: Virtual Lab Navigation & Student Account */}
              <div className="flex items-center gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = isItemActive(item.href);
                  const isHovered = hoveredHref === item.href;
                  const isHighlighted = hoveredHref ? isHovered : active;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onMouseEnter={() => setHoveredHref(item.href)}
                      className={`px-3.5 py-1.5 rounded-md transition-colors tracking-wide select-none text-xs sm:text-[13px] ${
                        isHighlighted
                          ? "bg-white/15 text-white font-semibold"
                          : "text-white/80 hover:text-white hover:bg-white/10 font-medium"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}

                {/* Student Profile Badge or Sign In */}
                {mounted && activeStudentName ? (
                  <div className="flex items-center gap-1.5 pl-2.5 ml-1 border-l border-white/15">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-xs text-white whitespace-nowrap">
                      <div className="w-4 h-4 rounded-full bg-white/20 text-white flex items-center justify-center text-[10px] font-semibold">
                        {activeStudentName[0]?.toUpperCase() || "S"}
                      </div>
                      <span className="font-medium max-w-[96px] truncate text-xs">
                        {activeStudentName}
                      </span>
                    </div>

                    <Link
                      href="/dashboard"
                      className="hidden xl:flex items-center gap-1 px-3 py-1 rounded-md text-xs font-semibold bg-white text-[#7F1D1D] hover:bg-white/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90 transition-colors whitespace-nowrap"
                    >
                      <span>Dashboard</span>
                    </Link>
                  </div>
                ) : (
                  <div className="pl-2.5 ml-1 border-l border-white/15">
                    <Link
                      href="/auth/login"
                      className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold bg-white text-[#7F1D1D] hover:bg-white/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90 transition-colors whitespace-nowrap"
                    >
                      <LogIn className="h-3.5 w-3.5" />
                      <span>Sign In</span>
                    </Link>
                  </div>
                )}
              </div>
            </nav>

            {/* Mobile Bar */}
            <div className="md:hidden w-full h-10 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wide text-white/90">
                Department Virtual Labs
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Search labs and topics"
                  onClick={() => setSearchOpen(true)}
                  className="p-1.5 rounded-md text-white/85 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Search className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-1.5 rounded-md text-white/85 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 z-50 p-4 border-b border-border bg-card shadow-lg space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-xs font-semibold transition-colors ${
                pathname === "/"
                  ? "bg-accent text-accent-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              Home
            </Link>
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-xs font-semibold transition-colors ${
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="pt-1.5 mt-1.5 border-t border-border">
              {mounted && activeStudentName ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-xs font-semibold text-primary hover:bg-accent"
                >
                  Student Dashboard ({activeStudentName})
                </Link>
              ) : (
                <Link
                  href="/auth/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-xs font-semibold text-primary hover:bg-accent"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Global Search Dialog Modal */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-w-xl p-0 overflow-hidden bg-background border border-border shadow-2xl rounded-lg">
          <DialogHeader className="p-4 pb-0">
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-md bg-muted/50 border border-border/60">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type an algorithm, data structure, or lab keyword (e.g. Bubble, Stack, NumPy, SQL, CPU)..."
                className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none font-sans"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </DialogHeader>

          <div className="max-h-80 overflow-y-auto p-4 space-y-1.5 divide-y divide-border/30">
            {filteredSearch.map((item, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setSearchOpen(false);
                  router.push(item.url);
                }}
                className="p-2.5 rounded-md hover:bg-muted/60 transition-colors cursor-pointer flex items-start justify-between gap-3 group"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </span>
                    <Badge variant="outline" className="text-[10px] font-sans font-medium">
                      {item.category}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-1">
                    {item.desc}
                  </p>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors mt-1 shrink-0" />
              </div>
            ))}

            {filteredSearch.length === 0 && (
              <div className="p-6 text-center text-xs text-muted-foreground">
                No matching experiments or modules found for &ldquo;{searchQuery}&rdquo;.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}