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
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC] font-heading">
                  List is Empty
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                  Add a node from Controls or load a sample chain to inspect pointers.
                </p>
              </div>
              {onSample && (
                <Button
                  onClick={onSample}
                  size="sm"
                  className="h-8 px-3.5 text-xs font-semibold gap-1.5 bg-[#4F46E5] hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white shadow-xs"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Load Sample [10 → 20 → 30 → 40]</span>
                </Button>
              )}
            </div>
          ) : (
            <div className="my-auto py-14 px-6 sm:px-8 flex flex-col items-start justify-center min-w-max">
              <div className="flex items-center">
                {/* External HEAD Entry Reference */}
                <div className="flex flex-col items-center mr-1 shrink-0 self-center pt-5">
                  <div className="flex items-center gap-0">
                    <span className="px-2.5 py-1 rounded-md bg-[#4F46E5] text-white font-mono text-[10px] font-extrabold tracking-wider uppercase shadow-sm">
                      HEAD
                    </span>
                    <div className="h-[2px] w-5 bg-[#4F46E5] dark:bg-indigo-400" />
                    <ArrowRight className="h-4 w-4 -ml-1.5 text-[#4F46E5] dark:text-indigo-400" />
                  </div>
                </div>

                {/* Node Chain */}
                <div className="flex items-center">
                  <AnimatePresence mode="popLayout">
                    {nodeChain.map((nodeId, index) => {
                      const node = list.nodes.get(nodeId)!
                      const isHighlighted = highlightedNodes.includes(nodeId)
                      const isHead = index === 0
                      const isTail = index === nodeChain.length - 1
                      const addr = getNodeAddress(nodeId)
                      const nextNodeExists = Boolean(
                        node.next && list.nodes.has(node.next)
                      )
                      const nextLabel = nextNodeExists
                        ? isCircular && isTail
                          ? `↺ ${getNodeAddress(node.next!)}`
                          : getNodeAddress(node.next!)
                        : "NULL"
                      const prevNodeExists = Boolean(
                        node.prev && list.nodes.has(node.prev)
                      )
                      const prevLabel = prevNodeExists
                        ? isCircular && isHead
                          ? `↺ ${getNodeAddress(node.prev!)}`
                          : getNodeAddress(node.prev!)
                        : "NULL"

                      const nextId = nodeChain[index + 1]
                      const linkHighlighted =
                        isHighlighted &&
                        nextId !== undefined &&
                        highlightedNodes.includes(nextId)

                      return (
                        <div key={nodeId} className="flex items-center">
                          {/* Pointer Cursor Stack + Compartmentalized Node Card */}
                          <div className="relative flex flex-col items-center">
                            {/* Top Pointer Cursors (HEAD / TAIL / ACTIVE) */}
                            <div className="h-8 mb-1.5 flex items-end justify-center gap-1">
                              {isHighlighted && (
                                <motion.div
                                  initial={{ opacity: 0, y: -6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -4 }}
                                  transition={{ duration: 0.2 }}
                                  className="flex flex-col items-center leading-none"
                                >
                                  <span className="px-1.5 py-0.5 rounded bg-[#D97706] text-white font-mono text-[9px] font-bold tracking-wider uppercase shadow-xs">
                                    curr
                                  </span>
                                  <ArrowDown className="h-3 w-3 text-[#D97706] dark:text-amber-400" />
                                </motion.div>
                              )}
                              {!isHighlighted && isHead && isTail && (
                                <div className="flex flex-col items-center leading-none">
                                  <span className="px-1.5 py-0.5 rounded bg-[#0F172A] dark:bg-slate-200 text-white dark:text-[#0F172A] font-mono text-[9px] font-bold tracking-wider uppercase shadow-xs">
                                    head · tail
                                  </span>
                                  <ArrowDown className="h-3 w-3 text-[#0F172A] dark:text-slate-300" />
                                </div>
                              )}
                              {!isHighlighted && isHead && !isTail && (
                                <div className="flex flex-col items-center leading-none">
                                  <span className="px-1.5 py-0.5 rounded bg-indigo-50 text-[#4F46E5] border border-indigo-200/90 dark:bg-indigo-500/20 dark:text-indigo-300 dark:border-indigo-400/30 font-mono text-[9px] font-bold tracking-wider uppercase">
                                    head
                                  </span>
                                  <ArrowDown className="h-3 w-3 text-[#4F46E5] dark:text-indigo-400" />
                                </div>
                              )}
                              {!isHighlighted && isTail && !isHead && (
                                <div className="flex flex-col items-center leading-none">
                                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-[#047857] border border-emerald-200/90 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-400/30 font-mono text-[9px] font-bold tracking-wider uppercase">
                                    tail
                                  </span>
                                  <ArrowDown className="h-3 w-3 text-[#059669] dark:text-emerald-400" />
                                </div>
                              )}
                            </div>

                            {/* Node Card with Distinct Compartments */}
                            <motion.div
                              layout
                              initial={{ opacity: 0, scale: 0.85, y: 14 }}
                              animate={{
                                opacity: 1,
                                scale: isHighlighted ? 1.04 : 1,
                                y: isHighlighted ? -3 : 0,
                              }}
                              exit={{ opacity: 0, scale: 0.8, y: -14 }}
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 28,
                              }}
                              className={`relative rounded-xl border-2 bg-white dark:bg-slate-900 overflow-hidden select-none transition-shadow ${
                                isHighlighted
                                  ? "border-[#D97706] shadow-[0_0_0_4px_rgba(217,119,6,0.18),0_12px_24px_-8px_rgba(15,23,42,0.18)]"
                                  : isHead
                                  ? "border-[#4F46E5]/55 dark:border-indigo-400/60 shadow-[0_4px_14px_-4px_rgba(79,70,229,0.18)]"
                                  : isTail
                                  ? "border-[#059669]/55 dark:border-emerald-400/60 shadow-[0_4px_14px_-4px_rgba(5,150,105,0.18)]"
                                  : "border-slate-300/90 dark:border-slate-700 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.08)]"
                              }`}
                            >
                              {/* Node Address Header Strip */}
                              <div
                                className={`px-2.5 py-1 border-b flex items-center justify-between gap-4 text-[10px] font-mono ${
                                  isHighlighted
                                    ? "bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30 text-[#B45309] dark:text-amber-300"
                                    : "bg-slate-100/90 dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700/80 text-slate-500 dark:text-slate-400"
                                }`}
                              >
                                <span className="font-bold text-[#0F172A] dark:text-slate-200">
                                  idx {index}
                                </span>
                                <span className="tabular-nums">{addr}</span>
                              </div>

                              {/* Compartments: [PREV |] DATA | NEXT */}
                              <div className="flex items-stretch divide-x divide-slate-200 dark:divide-slate-700/80">
                                {isDoubly && (
                                  <div className="px-2.5 py-2 min-w-[58px] flex flex-col items-center justify-center bg-emerald-50/40 dark:bg-emerald-500/5">
                                    <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-[#059669] dark:text-emerald-400">
                                      PREV
                                    </span>
                                    <span
                                      className={`mt-1 text-[10px] font-mono tabular-nums font-semibold ${
                                        prevNodeExists
                                          ? "text-emerald-700 dark:text-emerald-300"
                                          : "text-slate-400 dark:text-slate-500"
                                      }`}
                                    >
                                      {prevLabel}
                                    </span>
                                  </div>
                                )}

                                <div
                                  className={`px-4 py-2 min-w-[68px] flex flex-col items-center justify-center transition-colors ${
                                    isHighlighted
                                      ? "bg-[#D97706]/10 dark:bg-amber-500/15"
                                      : "bg-white dark:bg-slate-900"
                                  }`}
                                >
                                  <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                    DATA
                                  </span>
                                  <div
                                    className={`mt-0.5 font-mono text-lg font-extrabold tabular-nums tracking-tight ${
                                      isHighlighted
                                        ? "text-[#B45309] dark:text-amber-300"
                                        : "text-[#0F172A] dark:text-[#F8FAFC]"
                                    }`}
                                  >
                                    {format ? format(node.value) : node.value}
                                  </div>
                                </div>

                                <div className="px-2.5 py-2 min-w-[60px] flex flex-col items-center justify-center bg-indigo-50/45 dark:bg-indigo-500/5">
                                  <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-[#4F46E5] dark:text-indigo-400">
                                    NEXT
                                  </span>
                                  <span
                                    className={`mt-1 flex items-center gap-1 text-[10px] font-mono tabular-nums font-semibold ${
                                      nextNodeExists
                                        ? "text-[#4F46E5] dark:text-indigo-300"
                                        : "text-slate-400 dark:text-slate-500"
                                    }`}
                                  >
                                    <span>{nextLabel}</span>
                                    {nextNodeExists && (
                                      <span className="h-1.5 w-1.5 rounded-full bg-[#4F46E5] dark:bg-indigo-400 shrink-0" />
                                    )}
                                  </span>
                                </div>
                              </div>
                            </motion.div>

                            {/* Subtle bottom anchor spacing for balanced pointer alignment */}
                            <div className="h-4 mt-1 flex items-center justify-center">
                              {isCircular && (isHead || isTail) && (
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    isHead
                                      ? "bg-[#4F46E5] dark:bg-indigo-400"
                                      : "bg-[#059669] dark:bg-emerald-400"
                                  }`}
                                />
                              )}
                            </div>
                          </div>

                          {/* Inter-Node Pointer Connector(s) */}
                          {index < nodeChain.length - 1 && (
                            <div className="px-1.5 pt-4 flex flex-col items-center justify-center gap-1.5 shrink-0">
                              {/* Forward NEXT Arrow (Indigo) */}
                              <div className="flex items-center">
                                <div
                                  className={`h-[2px] w-7 transition-colors ${
                                    linkHighlighted
                                      ? "bg-[#D97706]"
                                      : "bg-[#4F46E5]/75 dark:bg-indigo-400/80"
                                  }`}
                                />
                                <ArrowRight
                                  className={`h-4 w-4 -ml-1.5 transition-colors ${
                                    linkHighlighted
                                      ? "text-[#D97706]"
                                      : "text-[#4F46E5] dark:text-indigo-400"
                                  }`}
                                />
                              </div>

                              {/* Backward PREV Arrow (Emerald) for DLL / CDLL */}
                              {isDoubly && (
                                <div className="flex items-center">
                                  <ArrowLeft className="h-4 w-4 -mr-1.5 text-[#059669] dark:text-emerald-400" />
                                  <div className="h-[2px] w-7 bg-[#059669]/75 dark:bg-emerald-400/80" />
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </AnimatePresence>

                  {/* End-of-List Terminator */}
                  {!isCircular ? (
                    <div className="flex items-center pl-1.5 pt-4 shrink-0">
                      <div className="h-[2px] w-6 bg-slate-400 dark:bg-slate-600" />
                      <ArrowRight className="h-4 w-4 -ml-1.5 text-slate-400 dark:text-slate-500" />
                      <div className="ml-1 px-2.5 py-1.5 rounded-lg border border-dashed border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400 shadow-2xs">
                        ∅ NULL
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center pl-1.5 pt-4 shrink-0">
                      <div className="h-[2px] w-5 bg-[#4F46E5]/70 dark:bg-indigo-400/70" />
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/90 dark:border-indigo-400/30 text-[#4F46E5] dark:text-indigo-300 font-mono text-[10px] font-bold">
                        <CornerDownLeft className="h-3 w-3" />
                        <span>HEAD</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Circular Return Bus Wire aligned under the node chain */}
              {isCircular && nodeChain.length > 0 && (
                <div className="w-full pl-20 pr-16 -mt-1">
                  <div className="relative h-5 border-l-2 border-r-2 border-b-2 border-dashed border-[#4F46E5]/55 dark:border-indigo-400/55 rounded-b-lg flex items-center justify-center">
                    <span className="translate-y-2.5 px-2 py-0.5 rounded bg-[#F8FAFC] dark:bg-[#0B1220] text-[10px] font-mono font-semibold text-[#4F46E5] dark:text-indigo-300">
                      {isDoubly
                        ? `TAIL.next → HEAD (${getNodeAddress(nodeChain[0])})  ·  HEAD.prev → TAIL (${getNodeAddress(nodeChain[nodeChain.length - 1])})`
                        : `TAIL.next loops to HEAD (${getNodeAddress(nodeChain[0])})`}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Compact Legend & Complexity Strip */}
      <div className="px-4 py-3 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#4F46E5]" />
            HEAD / next
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#059669]" />
            {isDoubly ? "TAIL / prev" : "TAIL"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#D97706]" />
            Active Cursor
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="px-2 py-0.5 rounded bg-emerald-50 text-[#047857] border border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25 font-semibold">
            Insert Front O(1)
          </span>
          <span className="px-2 py-0.5 rounded bg-indigo-50 text-[#4F46E5] border border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25 font-semibold">
            Insert Back O(1)
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-50 text-[#B45309] border border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25 font-semibold">
            Search O(N)
          </span>
        </div>
      </div>
    </div>
  )
}
