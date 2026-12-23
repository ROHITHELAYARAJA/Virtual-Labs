"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  LogOut,
  Search,
  X,
  ArrowRight,
  Menu,
  ChevronDown,
  LayoutDashboard,
  User as UserIcon,
  Sun,
  Moon,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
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
  { name: "Compiler", href: "/compiler" },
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
  { title: "Online Compiler Workspace", category: "Simulators", url: "/compiler", desc: "Multi-language code execution sandbox for C, Python, Java & SQL" },
  { title: "DSA Visualization Studio", category: "Simulators", url: "/visualizer", desc: "Interactive sandbox for 11+ algorithms and trees" },
  { title: "Student Progress & Certificate", category: "Dashboard", url: "/dashboard", desc: "Track completed labs and view achievements" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { user, studentProfile, logout } = useAuth() || {};

  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeStudentName, setActiveStudentName] = useState<string | null>(null);
  const [activeRegNo, setActiveRegNo] = useState<string | null>(null);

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

    return () => {
      window.removeEventListener("storage", syncStudent);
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
      <header className="fixed top-0 inset-x-0 z-50">
        {/* Top Institutional Bar */}
        <div className="h-16 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
            {/* Left: Circular VSB Seal + Institutional Lockup */}
            <Link
              href="/"
              className="flex items-center gap-3 select-none min-w-0 group"
            >
              <img
                src="/vsb-seal.png"
                alt="V.S.B. Engineering College Seal"
                className="w-10 h-10 rounded-full object-contain border border-border bg-white p-0.5 shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <span className="font-heading font-bold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors leading-tight truncate">
                  V.S.B. Engineering College
                </span>
                <span className="text-[11px] sm:text-xs text-muted-foreground leading-tight truncate">
                  Department of Artificial Intelligence &amp; Data Science
                </span>
              </div>
            </Link>

            {/* Right: Search (Ctrl+K), ModeToggle, Sign In / User Menu */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search labs and experiments"
                className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-md border border-border bg-background text-xs text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors cursor-pointer"
              >
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span>Search</span>
                <kbd className="inline-flex font-mono text-[10px] px-1.5 py-0.5 rounded border border-border bg-muted text-muted-foreground leading-none">
                  Ctrl+K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                aria-label="Toggle color theme"
                className="relative h-9 w-9 inline-flex items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:text-primary hover:bg-accent transition-colors cursor-pointer"
              >
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </button>

              {mounted && activeStudentName ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="hidden md:inline-flex items-center gap-2 h-9 px-2.5 rounded-md border border-border bg-background hover:border-primary/40 hover:bg-accent/50 transition-colors cursor-pointer"
                    >
                      <span className="w-5 h-5 rounded bg-accent text-accent-foreground flex items-center justify-center text-[11px] font-semibold shrink-0">
                        {activeStudentName[0]?.toUpperCase() || "S"}
                      </span>
                      <span className="text-xs font-medium text-foreground max-w-[110px] truncate">
                        {activeStudentName}
                      </span>
                      <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-56 rounded-md border border-border bg-popover p-1 shadow-none"
                  >
                    <DropdownMenuLabel className="px-2 py-1.5">
                      <div className="flex flex-col space-y-0.5">
                        <span className="text-xs font-medium text-foreground truncate">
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
                      className="rounded-sm cursor-pointer text-xs"
                    >
                      <LayoutDashboard className="h-3.5 w-3.5" />
                      <span>Student Dashboard</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setAuthOpen(true)}
                      className="rounded-sm cursor-pointer text-xs"
                    >
                      <UserIcon className="h-3.5 w-3.5" />
                      <span>Account &amp; Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleSignOut}
                      className="rounded-sm cursor-pointer text-xs text-muted-foreground focus:text-foreground"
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
                  className="hidden md:inline-flex items-center justify-center h-9 px-3.5 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  Sign In
                </button>
              )}

              {/* Mobile Controls */}
              <div className="flex md:hidden items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Search labs and topics"
                  onClick={() => setSearchOpen(true)}
                  className="sm:hidden h-9 w-9 inline-flex items-center justify-center rounded-md border border-border text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
                >
                  <Search className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                  aria-expanded={mobileMenuOpen}
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-border text-foreground hover:text-primary hover:bg-accent transition-colors"
                >
                  {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation Strip */}
        <div className="hidden md:block h-11 bg-[#00446D] text-white dark:bg-[#0B1622] dark:border-b dark:border-border">
          <nav
            aria-label="Primary Navigation"
            className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-stretch gap-1 select-none"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center px-3.5 text-[13px] transition-colors whitespace-nowrap ${
                    active
                      ? "bg-white/15 text-white font-semibold border-b-2 border-[#FF8A00]"
                      : "text-white/90 hover:text-white hover:bg-white/10 border-b-2 border-transparent font-medium"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full inset-x-0 z-50 bg-card border-b border-border shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isItemActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`min-h-[40px] w-full flex items-center px-3 rounded-md text-sm transition-colors ${
                      active
                        ? "border-l-2 border-primary bg-accent text-primary font-semibold"
                        : "text-muted-foreground hover:text-primary hover:bg-accent/60"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}

              <div className="pt-2 mt-2 border-t border-border space-y-1">
                {mounted && activeStudentName ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[40px] w-full flex items-center gap-2.5 px-3 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-accent/60 transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
                      <span className="truncate">Dashboard ({activeStudentName})</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setAuthOpen(true);
                      }}
                      className="min-h-[40px] w-full flex items-center gap-2.5 px-3 rounded-md text-sm text-muted-foreground hover:text-primary hover:bg-accent/60 transition-colors cursor-pointer"
                    >
                      <UserIcon className="h-4 w-4" />
                      <span>Account &amp; Profile</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="min-h-[40px] w-full flex items-center gap-2.5 px-3 rounded-md text-sm text-muted-foreground hover:text-primary hover:bg-accent/60 transition-colors cursor-pointer"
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
                    className="min-h-[40px] w-full flex items-center justify-center px-4 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Dialog Modal (Ctrl+K / ⌘K) */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-w-xl p-0 overflow-hidden bg-card border border-border shadow-none rounded-md">
          <DialogHeader className="p-3 pb-0">
            <DialogTitle className="sr-only">Search Virtual Labs and Experiments</DialogTitle>
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-md bg-background border border-border">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search algorithms, data structures, or labs..."
                className="w-full bg-transparent text-xs sm:text-sm text-foreground placeholder:text-muted-foreground outline-none font-sans"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </DialogHeader>

          <div className="max-h-80 overflow-y-auto p-2 space-y-0.5 border-t border-border mt-2">
            {filteredSearch.map((item, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setSearchOpen(false);
                  router.push(item.url);
                }}
                className="p-2.5 rounded-md hover:bg-accent/60 transition-colors cursor-pointer flex items-start justify-between gap-3 group"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </span>
                    <Badge variant="outline" className="text-[10px] font-sans font-normal text-muted-foreground">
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
