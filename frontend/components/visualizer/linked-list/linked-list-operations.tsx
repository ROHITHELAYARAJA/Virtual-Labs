import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ListOperation } from "./types"
import {
  ArrowLeft,
  ArrowRight,
  Database,
  History,
  Repeat,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react"

interface LinkedListOperationsProps {
  operations: ListOperation[]
}

const OP_META: Record<
  ListOperation["type"],
  {
    icon: typeof ArrowRight
    iconClass: string
    pillClass: string
    tag: string
    label: (value?: number) => string
  }
> = {
  "insert-front": {
    icon: ArrowLeft,
    iconClass: "text-[#059669] dark:text-emerald-400",
    pillClass:
      "bg-emerald-50 text-[#047857] border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25",
    tag: "HEAD",
    label: (value) => `Inserted ${value} at front`,
  },
  "insert-back": {
    icon: ArrowRight,
    iconClass: "text-[#059669] dark:text-emerald-400",
    pillClass:
      "bg-emerald-50 text-[#047857] border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25",
    tag: "TAIL",
    label: (value) => `Appended ${value} at back`,
  },
  "delete-front": {
    icon: Trash2,
    iconClass: "text-rose-600 dark:text-rose-400",
    pillClass:
      "bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/25",
    tag: "DEL",
    label: () => "Deleted head node",
  },
  "delete-back": {
    icon: Trash2,
    iconClass: "text-rose-600 dark:text-rose-400",
    pillClass:
      "bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-400/25",
    tag: "DEL",
    label: () => "Deleted tail node",
  },
  reverse: {
    icon: Repeat,
    iconClass: "text-[#D97706] dark:text-amber-400",
    pillClass:
      "bg-amber-50 text-[#B45309] border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25",
    tag: "REV",
    label: () => "Reversed list pointers",
  },
  search: {
    icon: Search,
    iconClass: "text-[#4F46E5] dark:text-indigo-400",
    pillClass:
      "bg-indigo-50 text-[#4F46E5] border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25",
    tag: "FIND",
    label: (value) => `Searched for ${value}`,
  },
  clear: {
    icon: RotateCcw,
    iconClass: "text-slate-600 dark:text-slate-400",
    pillClass:
      "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    tag: "CLR",
    label: () => "Cleared all nodes",
  },
  sample: {
    icon: Database,
    iconClass: "text-[#4F46E5] dark:text-indigo-400",
    pillClass:
      "bg-indigo-50 text-[#4F46E5] border-indigo-200/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/25",
    tag: "SEED",
    label: () => "Loaded sample [10..40]",
  },
}

export function LinkedListOperations({ operations }: LinkedListOperationsProps) {
  if (operations.length === 0) return null

  const recentOps = operations
    .map((op, index) => ({ op, step: index + 1 }))
    .reverse()

  return (
    <Card className="bg-white dark:bg-slate-900/90 border-slate-200/90 dark:border-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden">
      <CardHeader className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-[#F8FAFC]/80 dark:bg-slate-900 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] flex items-center gap-2 font-heading">
          <History className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
          <span>History</span>
        </CardTitle>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono tabular-nums font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
          {operations.length} {operations.length === 1 ? "op" : "ops"}
        </span>
      </CardHeader>
      <CardContent className="p-3">
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          {recentOps.map(({ op, step }) => {
            const meta = OP_META[op.type]
            const Icon = meta.icon

            return (
              <div
                key={`${op.timestamp}-${step}`}
                className="flex items-center justify-between gap-2.5 rounded-md border border-slate-200/70 dark:border-slate-800 bg-[#F8FAFC]/70 dark:bg-slate-950/40 px-2.5 py-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[10px] font-mono tabular-nums text-slate-400 shrink-0">
                    #{step}
                  </span>
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${meta.iconClass}`} />
                  <span className="truncate font-medium text-[#0F172A] dark:text-slate-200">
                    {meta.label(op.value)}
                  </span>
                </div>
                <span
                  className={`px-1.5 py-0.5 rounded border text-[9px] font-mono font-bold tracking-wider shrink-0 ${meta.pillClass}`}
                >
                  {meta.tag}
                </span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
