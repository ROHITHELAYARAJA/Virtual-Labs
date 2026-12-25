"use client"

import { Card } from "@/components/ui/card"
import { LinkedList, ListType } from "./types"
import { motion, AnimatePresence } from "framer-motion"
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CornerDownLeft,
  Layers,
  Repeat,
  Search,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface LinkedListDisplayProps {
  list: LinkedList
  highlightedNodes: string[]
  message: string
  onSample?: () => void
  format?: (value: string) => React.ReactNode
}

function getNodeAddress(id: string): string {
  const num = parseInt(id.replace(/\D/g, "") || "1", 10)
  const hex = (0x1000 + num * 0x18).toString(16).toUpperCase()
  return `0x${hex}`
}

const MODE_META: Record<
  ListType,
  { title: string; badgeClass: string; caption: string }
> = {
  SLL: {
    title: "Singly Linked",
    badgeClass:
      "bg-indigo-50 text-[#4F46E5] border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25",
    caption: "One-way next pointers",
  },
  DLL: {
    title: "Doubly Linked",
    badgeClass:
      "bg-emerald-50 text-[#047857] border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25",
    caption: "Bidirectional prev & next pointers",
  },
  CSLL: {
    title: "Circular Singly",
    badgeClass:
      "bg-amber-50 text-[#B45309] border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25",
    caption: "Tail.next loops back to Head",
  },
  CDLL: {
    title: "Circular Doubly",
    badgeClass:
      "bg-indigo-50 text-[#4F46E5] border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25",
    caption: "Ring with prev & next pointers",
  },
}

type StatusTone = "ready" | "active" | "success" | "amber" | "danger"

function getStatusMeta(message: string, hasHighlights: boolean): {
  tone: StatusTone
  label: string
  pillClass: string
  dotClass: string
  icon: typeof Activity
} {
  const lower = message.toLowerCase()

  if (lower.includes("removing") || lower.includes("delet") || lower.includes("not found")) {
    return {
      tone: "danger",
      label: lower.includes("not found") ? "Not Found" : "Deleting",
      pillClass:
        "bg-rose-50 text-rose-700 border-rose-200/90 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/30",
      dotClass: "bg-rose-500",
      icon: Trash2,
    }
  }
  if (lower.includes("revers")) {
    return {
      tone: "amber",
      label: lower.includes("complete") ? "Reversed" : "Reversing",
      pillClass:
        "bg-amber-50 text-[#B45309] border-amber-200/90 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30",
      dotClass: "bg-[#D97706]",
      icon: Repeat,
    }
  }
  if (lower.includes("checking") || lower.includes("step ")) {
    return {
      tone: "amber",
      label: "Scanning",
      pillClass:
        "bg-amber-50 text-[#B45309] border-amber-200/90 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30",
      dotClass: "bg-[#D97706]",
      icon: Search,
    }
  }
  if (
    lower.includes("found") ||
    lower.includes("inserted") ||
    lower.includes("appended") ||
    lower.includes("created") ||
    lower.includes("complete")
  ) {
    return {
      tone: "success",
      label: lower.includes("found") ? "Found" : "Updated",
      pillClass:
        "bg-emerald-50 text-[#047857] border-emerald-200/90 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30",
      dotClass: "bg-[#059669]",
      icon: CheckCircle2,
    }
  }
  if (hasHighlights) {
    return {
      tone: "active",
      label: "Active",
      pillClass:
        "bg-indigo-50 text-[#4F46E5] border-indigo-200/90 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/30",
      dotClass: "bg-[#4F46E5]",
      icon: Activity,
    }
  }
  return {
    tone: "ready",
    label: "Ready",
    pillClass:
      "bg-slate-100 text-slate-700 border-slate-200/90 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    dotClass: "bg-[#059669]",
    icon: CheckCircle2,
  }
}

export function LinkedListDisplay({
  list,
  highlightedNodes,
  message,
  onSample,
  format,
}: LinkedListDisplayProps) {
  const getNodeChain = () => {
    const chain: string[] = []
    let current = list.head
    const visited = new Set<string>()

    while (current) {
      const node = list.nodes.get(current)
      if (!node) break

      chain.push(current)
      visited.add(current)

      if (node.next && visited.has(node.next)) {
        break
      }

      current = node.next
    }

    return chain
  }

  const nodeChain = getNodeChain()
  const isCircular = list.type === "CSLL" || list.type === "CDLL"
  const isDoubly = list.type === "DLL" || list.type === "CDLL"

  const headNode = list.head ? list.nodes.get(list.head) : null
  const tailNode = list.tail ? list.nodes.get(list.tail) : null
  const modeMeta = MODE_META[list.type]
  const statusText = message || "Ready for linked list operations."
  const statusMeta = getStatusMeta(statusText, highlightedNodes.length > 0)
  const StatusIcon = statusMeta.icon

  return (
    <div className="space-y-4">
      {/* Compact Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-stretch gap-2.5">
          <div className="px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <span className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Size
            </span>
            <span className="text-sm sm:text-base font-bold font-mono tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
              {nodeChain.length}{" "}
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {nodeChain.length === 1 ? "node" : "nodes"}
              </span>
            </span>
          </div>

          <div className="px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900/90 border border-indigo-200/80 dark:border-indigo-500/30 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <span className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-400">
              HEAD
            </span>
            <span className="text-sm sm:text-base font-bold font-mono tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
              {headNode ? (
                <>
                  {headNode.value}{" "}
                  <span className="text-[11px] font-medium text-slate-400">
                    {getNodeAddress(headNode.id)}
                  </span>
                </>
              ) : (
                <span className="text-slate-400">NULL</span>
              )}
            </span>
          </div>

          <div className="px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900/90 border border-emerald-200/80 dark:border-emerald-500/30 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <span className="block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#059669] dark:text-emerald-400">
              TAIL
            </span>
            <span className="text-sm sm:text-base font-bold font-mono tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
              {tailNode ? (
                <>
                  {tailNode.value}{" "}
                  <span className="text-[11px] font-medium text-slate-400">
                    {getNodeAddress(tailNode.id)}
                  </span>
                </>
              ) : (
                <span className="text-slate-400">NULL</span>
              )}
            </span>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-mono font-semibold ${modeMeta.badgeClass}`}
        >
          <span>{list.type}</span>
          <span className="opacity-50">·</span>
          <span>{modeMeta.title}</span>
        </span>
      </div>

      {/* Main Drafting-Board Visualizer Canvas */}
      <Card className="relative bg-[#F8FAFC] dark:bg-[#0B1220] border border-slate-200/90 dark:border-slate-800 shadow-[0_1px_3px_rgba(15,23,42,0.05)] overflow-hidden">
        {/* Top Operation Status Pill Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white/90 dark:bg-slate-900/90 border-b border-slate-200/80 dark:border-slate-800 backdrop-blur-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-semibold shrink-0 transition-colors ${statusMeta.pillClass}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass} ${
                  highlightedNodes.length > 0 ? "animate-pulse" : ""
                }`}
              />
              <StatusIcon className="h-3 w-3" />
              <span>{statusMeta.label}</span>
            </span>
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">
              {statusText}
            </span>
          </div>

          <span className="hidden sm:inline text-[11px] font-mono text-slate-400 dark:text-slate-500 shrink-0">
            {modeMeta.caption}
          </span>
        </div>

        {/* Dotted Canvas Area */}
        <div
          className="relative min-h-[340px] flex flex-col justify-between overflow-x-auto"
          style={{
            backgroundImage:
              "radial-gradient(rgba(100, 116, 139, 0.22) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          {nodeChain.length === 0 ? (
            <div className="my-auto flex flex-col items-center justify-center text-center px-6 py-12 space-y-4">
              <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 shadow-xs">
                <span className="px-2 py-0.5 rounded-md bg-[#4F46E5] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                  HEAD
                </span>
                <div className="flex items-center text-slate-400">
                  <div className="h-[2px] w-6 bg-slate-300 dark:bg-slate-600" />
                  <ArrowRight className="h-4 w-4 -ml-1" />
                </div>
                <div className="px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                  ∅ NULL
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">Linked List is Currently Empty</h3>
              <p className="text-xs text-muted-foreground max-w-sm mt-1">
                Insert a node using the left control panel, or load sample nodes to explore memory pointers.
              </p>
            </div>
            {onSample && (
              <Button onClick={onSample} size="sm" className="gap-2 bg-[#1e88e5] hover:bg-[#1976d2] text-white">
                <Layers className="h-3.5 w-3.5" />
                Load Sample List [10 → 20 → 30 → 40]
              </Button>
            )}
          </div>
        ) : (
          <div className="my-auto py-12 px-4 flex items-center justify-start min-w-max z-10">
            {/* HEAD Pointer Tag */}
            <div className="flex flex-col items-center mr-3 self-center">
              <span className="px-2 py-0.5 rounded-full bg-[#1e88e5] text-white font-mono text-[10px] font-extrabold tracking-wider uppercase shadow-xs">
                HEAD
              </span>
              <div className="h-4 w-[2px] bg-[#1e88e5] my-0.5" />
              <ArrowRight className="h-4 w-4 text-[#1e88e5] rotate-90" />
            </div>

            {/* List Nodes Chain */}
            <div className="flex items-center gap-0">
              <AnimatePresence mode="popLayout">
                {nodeChain.map((nodeId, index) => {
                  const node = list.nodes.get(nodeId)!
                  const isHighlighted = highlightedNodes.includes(nodeId)
                  const isHead = index === 0
                  const isTail = index === nodeChain.length - 1
                  const addr = getNodeAddress(nodeId)

                  return (
                    <div key={nodeId} className="flex items-center">
                      {/* Single Node Card */}
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.8, y: 15 }}
                        animate={{ 
                          opacity: 1, 
                          scale: 1, 
                          y: 0,
                          borderColor: isHighlighted ? '#1e88e5' : 'hsl(var(--border))',
                          boxShadow: isHighlighted 
                            ? '0 0 0 3px rgba(30, 136, 229, 0.25), 0 8px 16px -4px rgba(0, 0, 0, 0.1)' 
                            : '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
                        }}
                        exit={{ opacity: 0, scale: 0.8, y: -15 }}
                        transition={{ duration: 0.3 }}
                        className={`relative rounded-xl border bg-card flex flex-col items-stretch overflow-hidden select-none transition-colors ${
                          isHighlighted ? 'bg-[#1e88e5]/5 border-[#1e88e5]' : 'border-border/90'
                        }`}
                      >
                        {/* Node Top Header: Index + Address */}
                        <div className="px-3 py-1 bg-muted/50 border-b border-border/70 flex items-center justify-between text-[10px] font-mono text-muted-foreground gap-3">
                          <span className="font-semibold text-foreground/80">[{index}]</span>
                          <span>{addr}</span>
                        </div>

                        {/* Node Body: Prev Pointer (DLL) + Data Value + Next Pointer */}
                        <div className="flex items-center p-2.5 gap-2">
                          {isDoubly && (
                            <div className="px-1.5 py-1 rounded bg-muted/60 text-[9px] font-mono text-muted-foreground border border-border/50">
                              prev: {node.prev ? `[•]` : `null`}
                            </div>
                          )}

                          <div className={`px-4 py-2 min-w-[56px] text-center rounded-lg font-mono text-lg font-black tracking-tight ${
                            isHighlighted 
                              ? 'bg-[#1e88e5] text-white shadow-xs' 
                              : 'bg-muted/80 text-foreground'
                          }`}>
                            {format ? format(node.value) : node.value}
                          </div>

                          <div className="px-1.5 py-1 rounded bg-muted/60 text-[9px] font-mono text-muted-foreground border border-border/50">
                            next: [•]
                          </div>
                        </div>

                        {/* Floating Pointer Badges */}
                        {isTail && !isHead && (
                          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
                            <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white font-mono text-[9px] font-extrabold uppercase shadow-xs">
                              TAIL
                            </span>
                          </div>
                        )}
                        {isHead && isTail && (
                          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
                            <span className="px-2 py-0.5 rounded-full bg-indigo-600 text-white font-mono text-[9px] font-extrabold uppercase shadow-xs">
                              HEAD & TAIL
                            </span>
                          </div>
                        )}
                      </motion.div>

                      {/* Connectors Between Nodes */}
                      {index < nodeChain.length - 1 && (
                        <div className="px-2 flex flex-col items-center justify-center">
                          {/* Forward Arrow */}
                          <div className="flex items-center">
                            <div className={`h-[2px] w-6 transition-colors ${
                              isHighlighted && highlightedNodes.includes(nodeChain[index + 1])
                                ? 'bg-[#1e88e5]'
                                : 'bg-muted-foreground/60'
                            }`} />
                            <ArrowRight className={`h-4 w-4 -ml-1 transition-colors ${
                              isHighlighted && highlightedNodes.includes(nodeChain[index + 1])
                                ? 'text-[#1e88e5]'
                                : 'text-muted-foreground/60'
                            }`} />
                          </div>

                          {/* Backward Arrow for DLL */}
                          {isDoubly && (
                            <div className="flex items-center -mt-0.5">
                              <ArrowLeft className="h-4 w-4 -mr-1 text-muted-foreground/60" />
                              <div className="h-[2px] w-6 bg-muted-foreground/60" />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </AnimatePresence>

              {/* End of List Terminator */}
              {!isCircular ? (
                <div className="flex items-center ml-2">
                  <div className="h-[2px] w-5 bg-muted-foreground/60" />
                  <ArrowRight className="h-4 w-4 -ml-1 text-muted-foreground/60" />
                  <div className="ml-1.5 px-3 py-1.5 rounded-lg border border-dashed border-border bg-muted/40 font-mono text-xs font-bold text-muted-foreground">
                    NULL (∅)
                  </div>
                </div>
              ) : (
                <div className="flex items-center ml-2">
                  <div className="h-[2px] w-4 bg-[#1e88e5]/60" />
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1e88e5]/10 border border-[#1e88e5]/30 text-[#1e88e5] font-mono text-[10px] font-bold">
                    <CornerDownLeft className="h-3 w-3" />
                    loops to HEAD
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Circular Return Wire Guide at bottom */}
        {isCircular && nodeChain.length > 1 && (
          <div className="mt-4 pt-3 border-t border-dashed border-[#1e88e5]/30 flex items-center justify-between text-xs font-mono text-[#1e88e5]">
            <div className="flex items-center gap-2">
              <CornerDownLeft className="h-4 w-4" />
              <span>Circular Loop: Tail Node ([{nodeChain.length - 1}]) ──next──&gt; Head Node ([0])</span>
            </div>
            <span className="text-[11px] text-muted-foreground">O(1) Head Access from Tail</span>
          </div>
        )}
      </Card>

      {/* Bottom Status & Complexity Banner matching image.png */}
      <div className="p-4 rounded-xl bg-card border border-border/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-[#1e88e5]/10 flex items-center justify-center text-[#1e88e5]">
            {highlightedNodes.length > 0 ? (
              <Activity className="h-5 w-5" />
            ) : (
              <CheckCircle2 className="h-5 w-5" />
            )}
          </div>
          <div>
            <span className="text-xs font-bold text-foreground block">
              {message || "Status: Ready for list operations"}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {isDoubly 
                ? "Doubly Linked List allows bidirectional traversal in O(1) step per link."
                : "Singly Linked List allows unidirectional forward traversal."}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground">Insert Front:</span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">
              O(1)
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground">Insert Back:</span>
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-[#1e88e5] font-bold">
              O(1)
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground">Search:</span>
            <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold">
              O(N)
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}