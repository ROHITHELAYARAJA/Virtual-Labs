"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  Activity,
  ArrowDownUp,
  ArrowRightLeft,
  BarChart3,
  Binary,
  Boxes,
  BrainCircuit,
  ChevronDown,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Crown,
  Database,
  Equal,
  FileText,
  Flag,
  GitBranch,
  GitMerge,
  HardDrive,
  Hash,
  Home,
  Layers,
  List,
  MessageSquare,
  Network,
  Repeat,
  Search,
  Server,
  Share2,
  Sliders,
  SquareChevronLeft,
  SquareStack,
  Table,
  Terminal,
  TreePine,
  TrendingUp,
  Vote,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

type AccentTone = "indigo" | "emerald" | "amber" | "slate";

interface PrimaryNavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  badge?: string;
  tone: AccentTone;
}

interface SidebarTopicItem {
  name: string;
  url: string;
  icon: LucideIcon;
  description?: string;
}

interface SidebarCategory {
  title: string;
  tone: Exclude<AccentTone, "slate">;
  items: SidebarTopicItem[];
}

const TONE_STYLES: Record<
  AccentTone,
  {
    activeRow: string;
    activeIcon: string;
    hoverRow: string;
    hoverIcon: string;
    badge: string;
    dot: string;
    activeHeader: string;
    activeCount: string;
    activeRail: string;
  }
> = {
  indigo: {
    activeRow:
      "bg-indigo-50 text-[#4F46E5] border-indigo-200/90 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/30 font-semibold",
    activeIcon: "text-[#4F46E5] dark:text-indigo-300",
    hoverRow:
      "hover:bg-slate-200/55 hover:text-[#0F172A] dark:hover:bg-slate-800/70 dark:hover:text-[#F8FAFC]",
    hoverIcon: "group-hover:text-[#4F46E5] dark:group-hover:text-indigo-300",
    badge:
      "bg-indigo-50 text-[#4F46E5] border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/30",
    dot: "bg-[#4F46E5] dark:bg-indigo-400",
    activeHeader:
      "bg-indigo-50/80 text-[#0F172A] dark:bg-indigo-500/10 dark:text-[#F8FAFC] font-semibold",
    activeCount:
      "bg-indigo-100/80 text-[#4F46E5] border-indigo-200/90 dark:bg-indigo-500/20 dark:text-indigo-300 dark:border-indigo-400/30",
    activeRail: "border-indigo-200 dark:border-indigo-500/30",
  },
  emerald: {
    activeRow:
      "bg-emerald-50 text-[#047857] border-emerald-200/90 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30 font-semibold",
    activeIcon: "text-[#059669] dark:text-emerald-300",
    hoverRow:
      "hover:bg-slate-200/55 hover:text-[#0F172A] dark:hover:bg-slate-800/70 dark:hover:text-[#F8FAFC]",
    hoverIcon: "group-hover:text-[#059669] dark:group-hover:text-emerald-300",
    badge:
      "bg-emerald-50 text-[#047857] border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30",
    dot: "bg-[#059669] dark:bg-emerald-400",
    activeHeader:
      "bg-emerald-50/80 text-[#0F172A] dark:bg-emerald-500/10 dark:text-[#F8FAFC] font-semibold",
    activeCount:
      "bg-emerald-100/80 text-[#047857] border-emerald-200/90 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/30",
    activeRail: "border-emerald-200 dark:border-emerald-500/30",
  },
  amber: {
    activeRow:
      "bg-amber-50 text-[#B45309] border-amber-200/90 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30 font-semibold",
    activeIcon: "text-[#D97706] dark:text-amber-300",
    hoverRow:
      "hover:bg-slate-200/55 hover:text-[#0F172A] dark:hover:bg-slate-800/70 dark:hover:text-[#F8FAFC]",
    hoverIcon: "group-hover:text-[#D97706] dark:group-hover:text-amber-300",
    badge:
      "bg-amber-50 text-[#B45309] border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30",
    dot: "bg-[#D97706] dark:bg-amber-400",
    activeHeader:
      "bg-amber-50/80 text-[#0F172A] dark:bg-amber-500/10 dark:text-[#F8FAFC] font-semibold",
    activeCount:
      "bg-amber-100/80 text-[#B45309] border-amber-200/90 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-400/30",
    activeRail: "border-amber-200 dark:border-amber-500/30",
  },
  slate: {
    activeRow:
      "bg-slate-200/80 text-[#0F172A] border-slate-300 dark:bg-slate-800 dark:text-[#F8FAFC] dark:border-slate-700 font-semibold",
    activeIcon: "text-[#0F172A] dark:text-[#F8FAFC]",
    hoverRow:
      "hover:bg-slate-200/55 hover:text-[#0F172A] dark:hover:bg-slate-800/70 dark:hover:text-[#F8FAFC]",
    hoverIcon: "group-hover:text-[#0F172A] dark:group-hover:text-[#F8FAFC]",
    badge:
      "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    dot: "bg-[#0F172A] dark:bg-slate-200",
    activeHeader:
      "bg-slate-200/60 text-[#0F172A] dark:bg-slate-800/60 dark:text-[#F8FAFC] font-semibold",
    activeCount:
      "bg-slate-200 text-[#0F172A] border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700",
    activeRail: "border-slate-300 dark:border-slate-700",
  },
};

const navItems: PrimaryNavItem[] = [
  {
    title: "Virtual Lab",
    url: "/",
    icon: Home,
    tone: "slate",
  },
  {
    title: "DSA Visualization",
    url: "/dsa-visualization",
    icon: BrainCircuit,
    badge: "Core",
    tone: "indigo",
  },
  {
    title: "DSA Practice Sheets",
    url: "/dsa-visualization?tab=sheets",
    icon: FileText,
    tone: "amber",
  },
  {
    title: "Complexity Matrix",
    url: "/visualizer/complexity-matrix",
    icon: BarChart3,
    tone: "emerald",
  },
  {
    title: "Online Compiler",
    url: "/compiler",
    icon: Terminal,
    tone: "slate",
  },
];

const complexityAnalysis: SidebarTopicItem[] = [
  { name: "Complexity & DS Matrix", url: "/visualizer/complexity-matrix", icon: BarChart3, description: "Big-O, Omega, Theta matrix" },
  { name: "Amortized Analysis", url: "/visualizer/amortized-analysis", icon: TrendingUp, description: "Dynamic array capacity doubling" },
  { name: "Space Complexity Analyzer", url: "/visualizer/space-complexity", icon: Layers, description: "Auxiliary vs total call stack RAM" },
];

const dataStructures: SidebarTopicItem[] = [
  { name: "Arrays & Strings", url: "/visualizer/arrays-strings", icon: Table, description: "1D/2D matrix & String Buffer" },
  { name: "Linked List", url: "/visualizer/linked-list", icon: List, description: "Singly, doubly, circular & skip lists" },
  { name: "Stack", url: "/visualizer/stack", icon: SquareStack, description: "LIFO stack & monotonic stacks" },
  { name: "Queue", url: "/visualizer/queue", icon: SquareChevronLeft, description: "FIFO, circular & monotonic queues" },
  { name: "Binary Search Tree", url: "/visualizer/binary-tree", icon: Binary, description: "BST properties & traversals" },
  { name: "AVL & Red-Black Tree", url: "/visualizer/avl-tree", icon: TreePine, description: "Self-balancing rotation passes" },
  { name: "Heap / Priority Queue", url: "/visualizer/heap", icon: Database, description: "Min/Max binary heap & K-way merge" },
  { name: "Hash Table & Collisions", url: "/visualizer/hashing", icon: Hash, description: "Chaining & open addressing" },
  { name: "Trie (Prefix Tree)", url: "/visualizer/trie", icon: Code2, description: "Prefix dictionary autocomplete" },
  { name: "Disjoint Set (Union-Find)", url: "/visualizer/union-find", icon: Share2, description: "Path compression & union by rank" },
  { name: "Segment & Fenwick Tree", url: "/visualizer/segment-tree", icon: Workflow, description: "Range queries & point updates" },
];

const sortingAlgorithms: SidebarTopicItem[] = [
  { name: "Bubble Sort", url: "/visualizer/bubble-sort", icon: ArrowDownUp, description: "Adjacent comparisons & swaps" },
  { name: "Selection Sort", url: "/visualizer/selection-sort", icon: ArrowDownUp, description: "Minimum element selection" },
  { name: "Insertion Sort", url: "/visualizer/insertion-sort", icon: ArrowDownUp, description: "Adaptive backward shifting" },
  { name: "Merge Sort", url: "/visualizer/merge-sort", icon: ArrowDownUp, description: "Divide-and-conquer O(n log n)" },
  { name: "Quick Sort", url: "/visualizer/quick-sort", icon: ArrowDownUp, description: "Pivot partitioning" },
  { name: "Heap Sort", url: "/visualizer/heap-sort", icon: ArrowDownUp, description: "In-place heap sorting" },
  { name: "Counting Sort", url: "/visualizer/counting-sort", icon: ArrowDownUp, description: "Non-comparison linear sorting" },
  { name: "Radix & Bucket Sort", url: "/visualizer/radix-bucket-sort", icon: Boxes, description: "Base-digit extraction & buckets" },
  { name: "Cyclic Sort", url: "/visualizer/cyclic-sort", icon: Repeat, description: "1 to N in-place placement" },
];

const algorithmicPatterns: SidebarTopicItem[] = [
  { name: "Binary Search", url: "/visualizer/binary-search", icon: Search, description: "Logarithmic O(log n) search" },
  { name: "Linear Search", url: "/visualizer/linear-search", icon: Search, description: "Sequential scan" },
  { name: "Two Pointers", url: "/visualizer/two-pointers", icon: ArrowRightLeft, description: "Two Sum II & Most Water" },
  { name: "Fast & Slow Pointers", url: "/visualizer/fast-slow-pointers", icon: Activity, description: "Floyd's cycle detection" },
  { name: "Sliding Window", url: "/visualizer/sliding-window", icon: ArrowRightLeft, description: "Running subarray metrics" },
  { name: "Kadane's Algorithm", url: "/visualizer/kadanes-algorithm", icon: TrendingUp, description: "Max contiguous subarray sum" },
  { name: "Prefix Sum", url: "/visualizer/prefix-sum", icon: Layers, description: "O(1) Range sum queries" },
  { name: "Difference Array", url: "/visualizer/difference-array", icon: Layers, description: "O(1) Interval range updates" },
  { name: "Dutch National Flag", url: "/visualizer/dutch-national-flag", icon: Flag, description: "3-Way sort colors partitioning" },
  { name: "Boyer-Moore", url: "/visualizer/boyer-moore", icon: Vote, description: "Majority element voting" },
  { name: "Bit Manipulation Studio", url: "/visualizer/bit-manipulation", icon: Sliders, description: "Bitwise tricks, masks & subsets" },
];

const recursionAndBacktracking: SidebarTopicItem[] = [
  { name: "Custom Recursion Studio", url: "/visualizer/custom-recursion", icon: BrainCircuit, description: "SVG tree, call stack & runner" },
  { name: "Subsets & Permutations", url: "/visualizer/subsets-permutations", icon: GitMerge, description: "Include/exclude decision tree" },
  { name: "N-Queens Backtracking", url: "/visualizer/n-queens", icon: Crown, description: "Chessboard constraint tree" },
  { name: "Grid & Matrix Backtrack", url: "/visualizer/grid-backtracking", icon: Compass, description: "Rat in Maze & Sudoku solver" },
];

const graphAlgorithms: SidebarTopicItem[] = [
  { name: "Graph Traversals (BFS/DFS)", url: "/visualizer/graph-traversal", icon: GitBranch, description: "BFS & DFS graph search" },
  { name: "Dijkstra's Algorithm", url: "/visualizer/dijkstra", icon: ArrowRightLeft, description: "Shortest path relaxation" },
  { name: "Bellman-Ford & Floyd", url: "/visualizer/bellman-floyd", icon: Network, description: "Negative edges & all-pairs" },
  { name: "Topological Sorting", url: "/visualizer/topological-sort", icon: Workflow, description: "Kahn's algorithm & DAG order" },
  { name: "Minimum Spanning Tree", url: "/visualizer/mst", icon: Share2, description: "Prim's & Kruskal's algorithms" },
  { name: "Strongly Connected (SCC)", url: "/visualizer/scc", icon: GitMerge, description: "Tarjan's & Kosaraju's algorithms" },
  { name: "Advanced Graph Concepts", url: "/visualizer/advanced-graphs", icon: Network, description: "Bipartite coloring & max flow" },
];

const dynamicProgrammingGreedy: SidebarTopicItem[] = [
  { name: "0/1 & Unbounded Knapsack", url: "/visualizer/knapsack", icon: Cpu, description: "2D DP capacity matrix" },
  { name: "String DP (LCS & Edit)", url: "/visualizer/string-dp", icon: Code2, description: "LCS & Levenshtein distance" },
  { name: "Advanced DP Patterns", url: "/visualizer/advanced-dp", icon: Layers, description: "Tree DP & bitmask TSP" },
  { name: "Activity Selection (Greedy)", url: "/visualizer/greedy-activity", icon: Zap, description: "Greedy interval scheduling" },
  { name: "Advanced Greedy Patterns", url: "/visualizer/advanced-greedy", icon: TrendingUp, description: "Merge intervals & jump game" },
];

const appliedSystemsAndLld: SidebarTopicItem[] = [
  { name: "Infix to Postfix", url: "/visualizer/stack-applications", icon: Equal, description: "Shunting-yard operator parser" },
  { name: "Message Queue", url: "/visualizer/queue-applications", icon: MessageSquare, description: "Producer-consumer simulation" },
  { name: "Polynomial Multiplication", url: "/visualizer/polynomial", icon: X, description: "Linked list polynomial math" },
  { name: "Huffman Coding", url: "/visualizer/huffman", icon: Hash, description: "Prefix tree compression" },
  { name: "Low-Level Design (LLD)", url: "/visualizer/lld-design", icon: Server, description: "SOLID & Design Patterns" },
  { name: "Concurrency Studio", url: "/visualizer/concurrency-studio", icon: Activity, description: "Mutex, semaphores & deadlocks" },
  { name: "DBMS & SQL Visualizer", url: "/visualizer/dbms-sql", icon: HardDrive, description: "B-Tree index & ACID engine" },
];

const sidebarCategories: SidebarCategory[] = [
  { title: "Complexity & Analysis", tone: "emerald", items: complexityAnalysis },
  { title: "Data Structures", tone: "indigo", items: dataStructures },
  { title: "Sorting Simulators", tone: "amber", items: sortingAlgorithms },
  { title: "Searching & Patterns", tone: "indigo", items: algorithmicPatterns },
  { title: "Recursion Studio", tone: "amber", items: recursionAndBacktracking },
  { title: "Graph Algorithms", tone: "emerald", items: graphAlgorithms },
  { title: "DP & Greedy", tone: "indigo", items: dynamicProgrammingGreedy },
  { title: "Applied Systems & LLD", tone: "amber", items: appliedSystemsAndLld },
];

function PrimaryNavSection({ tabParam }: { tabParam: string | null }) {
  const pathname = usePathname();

  const isNavItemActive = (url: string) => {
    if (url === "/dsa-visualization?tab=sheets") {
      return pathname === "/dsa-visualization" && tabParam === "sheets";
    }
    if (url === "/dsa-visualization") {
      return pathname === "/dsa-visualization" && tabParam !== "sheets";
    }
    return pathname === url;
  };

  return (
    <div className="space-y-1.5 px-2.5 py-3 border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="px-2 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        Navigation
      </div>
      <nav aria-label="Primary navigation" className="space-y-0.5">
        {navItems.map((item) => {
          const isActive = isNavItemActive(item.url);
          const Icon = item.icon;
          const style = TONE_STYLES[item.tone];

          return (
            <Link
              key={item.url}
              href={item.url}
              prefetch={true}
              className={`group flex items-center justify-between gap-2 rounded-md px-2.5 py-2 text-[13px] font-medium border transition-colors ${
                isActive
                  ? style.activeRow
                  : `border-transparent text-[#0F172A]/80 dark:text-slate-200/85 ${style.hoverRow}`
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isActive
                      ? style.activeIcon
                      : `text-slate-500 dark:text-slate-400 ${style.hoverIcon}`
                  }`}
                />
                <span className="truncate font-heading">{item.title}</span>
              </div>

              {item.badge ? (
                <span
                  className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold border shrink-0 ${style.badge}`}
                >
                  {item.badge}
                </span>
              ) : isActive ? (
                <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${style.dot}`} />
              ) : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function PrimaryNavWithParams() {
  const searchParams = useSearchParams();
  return <PrimaryNavSection tabParam={searchParams.get("tab")} />;
}

function SidebarCategorySection({ category }: { category: SidebarCategory }) {
  const pathname = usePathname();
  const hasActiveItem = category.items.some((item) => pathname === item.url);
  const [isOpen, setIsOpen] = useState(hasActiveItem);
  const style = TONE_STYLES[category.tone];

  useEffect(() => {
    if (hasActiveItem) {
      setIsOpen(true);
    }
  }, [hasActiveItem]);

  return (
    <div className="px-2.5 py-0.5">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={`group flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
          hasActiveItem
            ? style.activeHeader
            : "text-[#0F172A]/80 dark:text-slate-200/85 hover:bg-slate-200/55 hover:text-[#0F172A] dark:hover:bg-slate-800/70 dark:hover:text-[#F8FAFC]"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`h-1.5 w-1.5 rounded-full shrink-0 transition-opacity ${style.dot} ${
              hasActiveItem ? "opacity-100" : "opacity-65 group-hover:opacity-100"
            }`}
          />
          <span className="truncate font-heading">{category.title}</span>
          <span
            className={`inline-flex items-center justify-center rounded px-1.5 py-0.5 text-[10px] font-mono tabular-nums border shrink-0 ${
              hasActiveItem
                ? style.activeCount
                : "bg-slate-100 text-slate-600 border-slate-200/80 dark:bg-slate-800/70 dark:text-slate-400 dark:border-slate-700/80"
            }`}
          >
            {category.items.length}
          </span>
        </div>
        <span className="text-slate-400 group-hover:text-[#0F172A] dark:group-hover:text-slate-200 transition-colors shrink-0">
          {isOpen ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </span>
      </button>

      {isOpen && (
        <div
          className={`mt-1 space-y-0.5 pl-2.5 ml-3 border-l ${
            hasActiveItem ? style.activeRail : "border-slate-200/90 dark:border-slate-800"
          }`}
        >
          {category.items.map((item) => {
            const isActive = pathname === item.url;
            const Icon = item.icon;

            return (
              <Link
                key={item.url}
                href={item.url}
                prefetch={true}
                title={item.description || item.name}
                className={`group flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-[13px] border transition-colors ${
                  isActive
                    ? style.activeRow
                    : `border-transparent text-slate-700 dark:text-slate-300 ${style.hoverRow}`
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                      isActive
                        ? style.activeIcon
                        : `text-slate-500 dark:text-slate-400 ${style.hoverIcon}`
                    }`}
                  />
                  <span className="truncate">{item.name}</span>
                </div>

                {isActive && (
                  <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${style.dot}`} />
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function AppSidebar() {
  return (
    <Sidebar className="border-r border-slate-200/90 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0F172A] [&_[data-sidebar=sidebar]]:bg-[#F8FAFC] dark:[&_[data-sidebar=sidebar]]:bg-[#0F172A]">
      <SidebarHeader className="p-0 bg-[#F8FAFC] dark:bg-[#0F172A]">
        <Link
          href="/dsa-visualization"
          className="relative flex items-center gap-2.5 px-4 py-3.5 border-b border-slate-200/80 dark:border-slate-800 hover:bg-slate-200/45 dark:hover:bg-slate-800/60 transition-colors"
        >
          <div className="w-9 h-9 rounded-lg border border-slate-200/90 dark:border-slate-700/80 bg-white p-0.5 shrink-0 flex items-center justify-center shadow-2xs overflow-hidden">
            <img
              src="/dsa-studio-logo.png"
              alt="DSA Studio Logo"
              className="w-full h-full object-contain rounded-md"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] font-heading truncate">
              DSA Studio
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
              <span>Virtual Labs</span>
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
              </span>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] flex"
          >
            <span className="flex-1 bg-[#4F46E5]/70" />
            <span className="flex-1 bg-[#059669]/70" />
            <span className="flex-1 bg-[#D97706]/70" />
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="gap-0 pb-4 bg-[#F8FAFC] dark:bg-[#0F172A]">
        <Suspense fallback={<PrimaryNavSection tabParam={null} />}>
          <PrimaryNavWithParams />
        </Suspense>

        <div className="pt-3 space-y-0.5">
          <div className="px-4 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Visualizers
          </div>
          {sidebarCategories.map((category) => (
            <SidebarCategorySection key={category.title} category={category} />
          ))}
        </div>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
