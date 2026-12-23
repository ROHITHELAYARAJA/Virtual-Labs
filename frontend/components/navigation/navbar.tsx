"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LogIn,
  LogOut,
  Search,
  X,
  ArrowRight,
  Menu,
  ChevronDown,
  LayoutDashboard,
  User as UserIcon,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { ModeToggle } from "@/components/global/mode-toggle";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { StudentAuthDialog } from "@/components/auth/student-auth-dialog";

const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "Labs", href: "/labs" },
  { name: "DSA Visualizer", href: "/dsa-visualization" },
  { name: "Curriculum", href: "/courses" },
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
  const { user, studentProfile, logout } = useAuth() || {};

  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeStudentName, setActiveStudentName] = useState<string | null>(null);
  const [activeRegNo, setActiveRegNo] = useState<string | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const isScrolledRef = useRef(false);

  useEffect(() => {
    setMounted(true);

    const syncStudent = () => {
      if (studentProfile?.name) {
        setActiveStudentName(studentProfile.name);
        setActiveRegNo(studentProfile.registerNumber || null);
      } else if (user?.displayName) {
        setActiveStudentName(user.displayName);
        setActiveRegNo(null);
      } else if (typeof window !== "undefined") {
        const active =
          localStorage.getItem("vlab_active_student") ||
          localStorage.getItem("vsb_student_profile_data");
        if (active) {
          try {
            const act = JSON.parse(active);
            setActiveStudentName(act.name || null);
            setActiveRegNo(act.regNo || act.registerNumber || null);
            return;
          } catch {}
        }
        setActiveStudentName(null);
        setActiveRegNo(null);
      }
    };

    syncStudent();
    window.addEventListener("storage", syncStudent);

    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        const scrolled = window.scrollY > 12;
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
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isItemActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/labs") {
      return pathname === "/labs" || pathname.startsWith("/labs/") || pathname.startsWith("/experiments");
    }
    if (href === "/dsa-visualization") {
      return pathname === "/dsa-visualization" || pathname.startsWith("/dsa-visualization/") || pathname.startsWith("/visualizer");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSignOut = async () => {
    setMobileMenuOpen(false);
    if (logout) {
      await logout();
    }
    setActiveStudentName(null);
    setActiveRegNo(null);
  };

  const filteredSearch = SEARCH_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Single-Row 64px Botanical Swiss Studio Frosted Header */}
      <header
        className={`fixed top-0 inset-x-0 z-50 h-16 bg-white/85 dark:bg-[#0A0A0B]/85 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.08] transition-shadow duration-200 ${
          isScrolled ? "shadow-[0_1px_12px_rgba(0,0,0,0.04)] dark:shadow-[0_1px_16px_rgba(0,0,0,0.35)]" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Left: VSB Circular Seal + Brand Lockup + AI & DS Pill */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group select-none min-w-0 shrink-0"
          >
            <img
              src="/vsb-seal.png"
              alt="V.S.B. Engineering College Seal"
              className="w-9 h-9 rounded-full object-contain border border-border/80 bg-white p-0.5 shrink-0"
            />
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-heading font-bold text-[15px] sm:text-base text-foreground tracking-tight whitespace-nowrap">
                VSB Virtual Labs
              </span>
              <span className="hidden sm:inline-flex items-center bg-accent text-accent-foreground text-[11px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap">
                AI &amp; DS
              </span>
            </div>
          </Link>

          {/* Center: Clean Inline Nav Pills */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 select-none"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 lg:px-3.5 py-1.5 text-[13px] rounded-full transition-colors whitespace-nowrap ${
                    active
                      ? "bg-zinc-100 dark:bg-zinc-800/80 text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-zinc-100/70 dark:hover:bg-zinc-800/50 font-medium"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search ⌘K, ModeToggle, Sign In / User Dropdown, Mobile Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search labs and experiments"
              className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-full bg-muted/70 border border-border/80 text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden lg:inline font-medium">Search</span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded-full bg-background/90 border border-border/80 text-muted-foreground leading-none">
                ⌘K
              </kbd>
            </button>

            <ModeToggle />

            {mounted && activeStudentName ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="hidden md:inline-flex items-center gap-2 h-9 pl-1.5 pr-2.5 rounded-full border border-border/80 bg-card hover:bg-muted/70 transition-colors cursor-pointer"
                  >
                    <span className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-semibold shrink-0">
                      {activeStudentName[0]?.toUpperCase() || "S"}
                    </span>
                    <span className="text-xs font-medium text-foreground max-w-[96px] truncate">
                      {activeStudentName}
                    </span>
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-xl p-1.5">
                  <DropdownMenuLabel className="px-2.5 py-2">
                    <div className="flex flex-col space-y-0.5">
                      <span className="text-xs font-semibold text-foreground truncate">
                        {activeStudentName}
                      </span>
                      {activeRegNo && (
                        <span className="text-[11px] font-mono font-normal text-muted-foreground">
                          {activeRegNo}
                        </span>
                      )}
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => router.push("/dashboard")}
                    className="rounded-lg cursor-pointer text-xs"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span>Student Dashboard</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setAuthOpen(true)}
                    className="rounded-lg cursor-pointer text-xs"
                  >
                    <UserIcon className="h-3.5 w-3.5" />
                    <span>Account &amp; Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleSignOut}
                    className="rounded-lg cursor-pointer text-xs text-destructive focus:text-destructive"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-1">
              <button
                type="button"
                aria-label="Search labs and topics"
                onClick={() => setSearchOpen(true)}
                className="sm:hidden h-9 w-9 inline-flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <Search className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="h-9 w-9 inline-flex items-center justify-center rounded-full text-foreground hover:bg-muted transition-colors"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 z-50 bg-white/95 dark:bg-[#0A0A0B]/95 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.08] shadow-xl">
            <div className="max-w-7xl mx-auto px-4 py-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[44px] w-full flex items-center justify-between px-3.5 rounded-xl text-sm transition-colors ${
                      active
                        ? "bg-zinc-100 dark:bg-zinc-800/80 text-foreground font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/70 font-medium"
                    }`}
                  >
                    <span>{item.name}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  </Link>
                );
              })}

              <div className="pt-2 mt-2 border-t border-border/80 space-y-1">
                {mounted && activeStudentName ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[44px] w-full flex items-center gap-2.5 px-3.5 rounded-xl text-sm font-semibold text-foreground hover:bg-muted/70 transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4 text-primary" />
                      <span className="truncate">Dashboard ({activeStudentName})</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setAuthOpen(true);
                      }}
                      className="min-h-[44px] w-full flex items-center gap-2.5 px-3.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors cursor-pointer"
                    >
                      <UserIcon className="h-4 w-4" />
                      <span>Account &amp; Profile</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="min-h-[44px] w-full flex items-center gap-2.5 px-3.5 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthOpen(true);
                    }}
                    className="min-h-[44px] w-full flex items-center justify-center gap-2 px-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>Sign In</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Dialog Modal (Ctrl+K / ⌘K) */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-w-xl p-0 overflow-hidden bg-background border border-border/80 shadow-2xl rounded-2xl">
          <DialogHeader className="p-4 pb-0">
            <DialogTitle className="sr-only">Search Virtual Labs and Experiments</DialogTitle>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-muted/60 border border-border/80">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type an algorithm, data structure, or lab keyword (e.g. Bubble, Stack, NumPy, SQL, CPU)..."
                className="w-full bg-transparent text-xs sm:text-sm text-foreground placeholder:text-muted-foreground outline-none font-sans"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </DialogHeader>

          <div className="max-h-80 overflow-y-auto p-3 space-y-1">
            {filteredSearch.map((item, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setSearchOpen(false);
                  router.push(item.url);
                }}
                className="p-2.5 rounded-xl hover:bg-muted/70 transition-colors cursor-pointer flex items-start justify-between gap-3 group"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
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

      {/* Student Auth & Profile Dialog */}
      <StudentAuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </>
  );
}
