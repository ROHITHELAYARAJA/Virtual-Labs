"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  ArrowRightLeft,
  Layers,
  Play,
  Plus,
  RefreshCw,
  Search,
  Shuffle,
  SlidersHorizontal,
  Trash2,
} from "lucide-react"

interface LinkedListControlsProps {
  onInsertFront: (value: number) => void
  onInsertBack: (value: number) => void
  onDeleteFront: () => void
  onDeleteBack: () => void
  onReverse: () => void
  onSearch: (value: number) => void
  onClear: () => void
  onSample: () => void
  isAnimating: boolean
  isEmpty: boolean
}

export function LinkedListControls({
  onInsertFront,
  onInsertBack,
  onDeleteFront,
  onDeleteBack,
  onReverse,
  onSearch,
  onClear,
  onSample,
  isAnimating,
  isEmpty,
}: LinkedListControlsProps) {
  const [value, setValue] = useState("")
  const [searchValue, setSearchValue] = useState("")
  const [insertAtFront, setInsertAtFront] = useState(false)
  const [isPlayingDemo, setIsPlayingDemo] = useState(false)

  const handlePlayDemo = () => {
    if (isAnimating || isPlayingDemo) return
    setIsPlayingDemo(true)
    onClear()

    const sequence = [
      () => onInsertBack(10),
      () => onInsertBack(25),
      () => onInsertFront(5),
      () => onInsertBack(40),
      () => onSearch(25),
      () => onReverse(),
    ]

    sequence.forEach((action, idx) => {
      setTimeout(() => {
        action()
        if (idx === sequence.length - 1) {
          setIsPlayingDemo(false)
        }
      }, (idx + 1) * 800)
    })
  }

  const handleInsert = () => {
    const num = Number(value)
    if (!isNaN(num) && value.trim() !== "") {
      if (insertAtFront) {
        onInsertFront(num)
      } else {
        onInsertBack(num)
      }
      setValue("")
    }
  }

  const handleSearch = () => {
    const num = Number(searchValue)
    if (!isNaN(num) && searchValue.trim() !== "") {
      onSearch(num)
      setSearchValue("")
    }
  }

  const handleRandomInsert = () => {
    const rand = Math.floor(Math.random() * 90) + 10
    if (insertAtFront) {
      onInsertFront(rand)
    } else {
      onInsertBack(rand)
    }
  }

  return (
    <Card className="bg-white dark:bg-slate-900/90 border-slate-200/90 dark:border-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] overflow-hidden">
      <CardHeader className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-[#F8FAFC]/80 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-sm font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] flex items-center gap-2 font-heading">
            <SlidersHorizontal className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
            <span>Controls</span>
          </CardTitle>
          <Button
            size="sm"
            onClick={handlePlayDemo}
            disabled={isAnimating || isPlayingDemo}
            className="h-7 px-2.5 text-[11px] font-semibold gap-1.5 rounded-md bg-[#0F172A] hover:bg-slate-800 text-[#F8FAFC] dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-[#0F172A] shadow-xs"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>{isPlayingDemo ? "Playing..." : "Demo"}</span>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-4 space-y-4">
        {/* Insert Section */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <Label
              htmlFor="insert-position"
              className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Insert Node
            </Label>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 border border-slate-200/80 dark:border-slate-700">
              <span
                className={`text-[10px] font-mono font-bold transition-colors ${
                  !insertAtFront
                    ? "text-[#059669] dark:text-emerald-400"
                    : "text-slate-400 dark:text-slate-500"
                }`}
              >
                TAIL
              </span>
              <Switch
                id="insert-position"
                checked={insertAtFront}
                onCheckedChange={setInsertAtFront}
                disabled={isAnimating}
                className="scale-75 data-[state=checked]:bg-[#4F46E5] data-[state=unchecked]:bg-[#059669]"
              />
              <span
                className={`text-[10px] font-mono font-bold transition-colors ${
                  insertAtFront
                    ? "text-[#4F46E5] dark:text-indigo-400"
                    : "text-slate-400 dark:text-slate-500"
                }`}
              >
                HEAD
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <Input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Value (e.g. 50)"
              onKeyDown={(e) => e.key === "Enter" && handleInsert()}
              disabled={isAnimating}
              className="flex-1 h-9 font-mono text-sm bg-[#F8FAFC] dark:bg-slate-950/60 border-slate-200 dark:border-slate-700 focus-visible:border-[#4F46E5] focus-visible:ring-[#4F46E5]/25"
            />
            <Button
              onClick={handleInsert}
              disabled={isAnimating || !value.trim()}
              className="h-9 px-3.5 text-xs font-semibold gap-1.5 bg-[#4F46E5] hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white shadow-xs shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span>{insertAtFront ? "Head" : "Tail"}</span>
            </Button>
          </div>
        </div>

        {/* Search Section */}
        <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Label
            htmlFor="search-node-input"
            className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
          >
            Linear Search
          </Label>
          <div className="flex gap-2">
            <Input
              id="search-node-input"
              type="number"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Target value..."
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              disabled={isAnimating || isEmpty}
              className="flex-1 h-9 font-mono text-sm bg-[#F8FAFC] dark:bg-slate-950/60 border-slate-200 dark:border-slate-700 focus-visible:border-[#D97706] focus-visible:ring-[#D97706]/25"
            />
            <Button
              onClick={handleSearch}
              disabled={isAnimating || !searchValue.trim() || isEmpty}
              variant="outline"
              className="h-9 px-3.5 text-xs font-semibold gap-1.5 border-amber-200/90 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 text-[#B45309] dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-500/20 shrink-0"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Find</span>
            </Button>
          </div>
        </div>

        {/* Delete Section */}
        <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <span className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Delete
          </span>
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={onDeleteFront}
              disabled={isAnimating || isEmpty}
              variant="outline"
              size="sm"
              className="h-8 text-xs font-medium border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5 mr-1.5 text-rose-500" />
              Delete Head
            </Button>
            <Button
              onClick={onDeleteBack}
              disabled={isAnimating || isEmpty}
              variant="outline"
              size="sm"
              className="h-8 text-xs font-medium border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5 mr-1.5 text-rose-500" />
              Delete Tail
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
          <span className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Quick Actions
          </span>
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={handleRandomInsert}
              disabled={isAnimating}
              variant="outline"
              size="sm"
              className="h-8 text-xs font-medium border-emerald-200/90 dark:border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-500/10 text-[#047857] dark:text-emerald-300 hover:bg-emerald-100/80 dark:hover:bg-emerald-500/20"
            >
              <Shuffle className="h-3.5 w-3.5 mr-1.5" />
              Random
            </Button>
            <Button
              onClick={onReverse}
              disabled={isAnimating || isEmpty}
              variant="outline"
              size="sm"
              className="h-8 text-xs font-medium border-amber-200/90 dark:border-amber-500/30 bg-amber-50/60 dark:bg-amber-500/10 text-[#B45309] dark:text-amber-300 hover:bg-amber-100/80 dark:hover:bg-amber-500/20"
            >
              <ArrowRightLeft className="h-3.5 w-3.5 mr-1.5" />
              Reverse
            </Button>
            <Button
              onClick={onSample}
              disabled={isAnimating}
              variant="outline"
              size="sm"
              className="h-8 text-xs font-medium border-indigo-200/90 dark:border-indigo-500/30 bg-indigo-50/60 dark:bg-indigo-500/10 text-[#4F46E5] dark:text-indigo-300 hover:bg-indigo-100/80 dark:hover:bg-indigo-500/20"
            >
              <Layers className="h-3.5 w-3.5 mr-1.5" />
              Sample [10..40]
            </Button>
            <Button
              onClick={onClear}
              disabled={isAnimating || isEmpty}
              variant="outline"
              size="sm"
              className="h-8 text-xs font-medium border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-rose-700 hover:border-rose-300 hover:bg-rose-50 dark:hover:text-rose-300 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/10"
            >
              <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
              Clear All
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
