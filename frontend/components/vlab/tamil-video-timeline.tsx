"use client";

import React, { useState, useMemo } from "react";
import { LabTamilVideo, LabEnglishVideo, VideoTimestamp } from "@/data/labs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  PlayCircle,
  Clock,
  Search,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Layers,
} from "lucide-react";

export interface VideoTimelineProps {
  video?: LabTamilVideo | LabEnglishVideo;
  tamilVideo?: LabTamilVideo;
  activeTimestampIdx: number | null;
  onSelectTimestamp: (seconds: number, idx: number, item?: VideoTimestamp) => void;
  currentVideoTime: number;
  compact?: boolean;
  accentColor?: "amber" | "blue" | "emerald" | "violet";
}

export function VideoTimeline({
  video,
  tamilVideo,
  activeTimestampIdx,
  onSelectTimestamp,
  currentVideoTime,
  compact = false,
  accentColor: _accentColor = "emerald",
}: VideoTimelineProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const sourceVideo = video || tamilVideo;
  const timestamps = sourceVideo?.timestamps || [];
  void _accentColor;

  const categories = useMemo(() => {
    const cats = new Set<string>();
    timestamps.forEach((t) => {
      if (t.category) cats.add(t.category);
    });
    return ["ALL", ...Array.from(cats)];
  }, [timestamps]);

  const filteredTimestamps = useMemo(() => {
    return timestamps.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.time.includes(searchQuery) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCat =
        selectedCategory === "ALL" || item.category === selectedCategory;

      return matchesSearch && matchesCat;
    });
  }, [timestamps, searchQuery, selectedCategory]);

  const activeTimestamp = activeTimestampIdx !== null ? timestamps[activeTimestampIdx] : null;

  const handlePrev = () => {
    if (activeTimestampIdx !== null && activeTimestampIdx > 0) {
      const prevIdx = activeTimestampIdx - 1;
      onSelectTimestamp(timestamps[prevIdx].seconds, prevIdx, timestamps[prevIdx]);
    }
  };

  const handleNext = () => {
    if (activeTimestampIdx !== null && activeTimestampIdx < timestamps.length - 1) {
      const nextIdx = activeTimestampIdx + 1;
      onSelectTimestamp(timestamps[nextIdx].seconds, nextIdx, timestamps[nextIdx]);
    } else if (activeTimestampIdx === null && timestamps.length > 0) {
      onSelectTimestamp(timestamps[0].seconds, 0, timestamps[0]);
    }
  };

  if (!timestamps || timestamps.length === 0) {
    return null;
  }

  const buttonNavStyles =
    "border-border/80 hover:border-primary/40 hover:bg-accent hover:text-accent-foreground rounded-full cursor-pointer";

  const categoryPillSelected =
    "bg-primary text-primary-foreground border-primary font-semibold shadow-2xs";

  const categoryPillUnselected =
    "bg-card hover:bg-accent hover:text-accent-foreground text-muted-foreground border-border/80 hover:border-primary/30";

  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card surface-elevated p-4 sm:p-5">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3.5 border-b border-border/60">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl border bg-accent border-primary/20 text-accent-foreground flex items-center justify-center shrink-0">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-foreground flex items-center gap-2 font-heading">
              <span>Interactive Course Chapters &amp; Timestamps</span>
              <Badge
                variant="outline"
                className="text-[10px] font-mono font-bold rounded-full px-2.5 bg-accent text-accent-foreground border-primary/20"
              >
                {timestamps.length} Chapters
              </Badge>
            </h4>
            <p className="text-[11px] text-muted-foreground">
              Click any chapter below to jump directly to that video module
            </p>
          </div>
        </div>

        {/* Quick Prev / Next Navigation Controls */}
        <div className="flex items-center gap-1.5 self-start sm:self-center">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePrev}
            disabled={activeTimestampIdx === null || activeTimestampIdx === 0}
            className={`h-8 text-xs px-3 gap-1 ${buttonNavStyles}`}
            title="Previous Chapter"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Prev
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleNext}
            disabled={activeTimestampIdx !== null && activeTimestampIdx >= timestamps.length - 1}
            className={`h-8 text-xs px-3 gap-1 ${buttonNavStyles}`}
            title="Next Chapter"
          >
            Next <ChevronRight className="h-3.5 w-3.5" />
          </Button>
          {currentVideoTime > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onSelectTimestamp(0, 0, timestamps[0])}
              className="h-8 text-xs px-3 gap-1 text-muted-foreground hover:text-accent-foreground hover:bg-accent rounded-full cursor-pointer"
              title="Reset to 00:00"
            >
              <RotateCcw className="h-3 w-3" /> Start
            </Button>
          )}
        </div>
      </div>

      {/* Active Chapter Highlight Banner */}
      {activeTimestamp && (
        <div className="p-3 sm:px-4 rounded-xl border bg-accent text-accent-foreground border-primary/25 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex h-2 w-2 rounded-full bg-primary shrink-0" />
            <span className="font-bold shrink-0 font-mono">
              Playing #{String((activeTimestampIdx ?? 0) + 1).padStart(2, "0")}:
            </span>
            <span className="font-semibold text-foreground truncate">
              {activeTimestamp.title}
            </span>
            {activeTimestamp.category && (
              <Badge
                variant="outline"
                className="hidden sm:inline-flex text-[9px] font-mono px-2 py-0 rounded-full bg-background/80 text-accent-foreground border-primary/20"
              >
                {activeTimestamp.category}
              </Badge>
            )}
            <Badge
              variant="outline"
              className="font-mono text-[10px] shrink-0 bg-background/90 border-primary/25 rounded-full px-2"
            >
              {activeTimestamp.time}
            </Badge>
          </div>

          <a
            href={activeTimestamp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-[11px] font-semibold hover:underline flex items-center gap-1"
          >
            <span>YouTube</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      )}

      {/* Search & Category Filter Bar */}
      <div className="space-y-2.5">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topic or algorithm..."
              className="w-full pl-9 pr-3.5 py-2 text-xs rounded-full bg-muted/40 border border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors text-foreground placeholder:text-muted-foreground/70"
            />
          </div>

          {searchQuery && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setSearchQuery("")}
              className="h-8 text-xs text-muted-foreground self-start rounded-full px-3 cursor-pointer"
            >
              Clear Search
            </Button>
          )}
        </div>

        {/* Category Pills */}
        {!compact && categories.length > 2 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-thin">
            <span className="text-[11px] font-mono font-bold text-muted-foreground shrink-0 flex items-center gap-1.5 pr-1">
              <Layers className="h-3.5 w-3.5 text-primary" /> Track:
            </span>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1 rounded-full border text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected ? categoryPillSelected : categoryPillUnselected
                  }`}
                >
                  {cat === "ALL" ? `All (${timestamps.length})` : cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Chapters Grid / List */}
      <div
        className={`grid gap-3 ${
          compact
            ? "grid-cols-1 max-h-72 overflow-y-auto pr-1"
            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-h-[480px] overflow-y-auto pr-1"
        }`}
      >
        {filteredTimestamps.map((item) => {
          const originalIdx = timestamps.findIndex((t) => t.title === item.title && t.time === item.time);
          const isSelected = activeTimestampIdx === originalIdx;

          return (
            <div
              key={`${item.time}-${item.title}`}
              onClick={() => onSelectTimestamp(item.seconds, originalIdx, item)}
              className={`group p-3.5 rounded-xl border text-left cursor-pointer transition-colors flex flex-col justify-between relative ${
                isSelected
                  ? "bg-accent border-primary/40 text-accent-foreground shadow-2xs"
                  : "bg-muted/20 hover:bg-accent/40 hover:border-primary/35 border-border/80"
              }`}
            >
              {/* Card Top Row */}
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground/80 group-hover:bg-accent group-hover:text-accent-foreground"
                    }`}
                  >
                    #{String(originalIdx + 1).padStart(2, "0")}
                  </span>
                  {item.category && (
                    <span className="text-[11px] font-medium text-muted-foreground truncate">
                      {item.category}
                    </span>
                  )}
                </div>

                <Badge
                  variant="outline"
                  className={`text-[10px] font-mono shrink-0 px-2 py-0.5 rounded-full ${
                    isSelected
                      ? "bg-background/90 text-accent-foreground border-primary/30 font-bold"
                      : "bg-card text-muted-foreground border-border/80 group-hover:border-primary/30"
                  }`}
                >
                  <Clock className="h-2.5 w-2.5 mr-1 inline text-primary" />
                  {item.time}
                </Badge>
              </div>

              {/* Card Middle Row */}
              <div className="space-y-1 mb-2.5">
                <h5
                  className={`text-xs font-bold leading-snug line-clamp-2 ${
                    isSelected ? "text-accent-foreground" : "text-foreground group-hover:text-primary transition-colors"
                  }`}
                >
                  {item.title}
                </h5>
                {item.description && (
                  <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>

              {/* Card Bottom Row */}
              <div className="pt-2 border-t border-border/50 flex items-center justify-between">
                <span
                  className={`text-[10px] font-semibold flex items-center gap-1 ${
                    isSelected ? "text-primary font-bold" : "text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  <PlayCircle
                    className={`h-3.5 w-3.5 ${
                      isSelected ? "text-primary fill-primary/15" : "group-hover:text-primary"
                    }`}
                  />
                  <span>{isSelected ? "Now Playing" : "Play Tutorial"}</span>
                </span>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-[10px] text-muted-foreground hover:text-primary flex items-center gap-1 px-2 py-0.5 rounded-full hover:bg-card transition-colors"
                  title="Open tutorial on YouTube"
                >
                  <span>YouTube</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          );
        })}

        {filteredTimestamps.length === 0 && (
          <div className="col-span-full py-8 text-center text-muted-foreground space-y-2">
            <p className="text-xs font-medium">No chapters match &quot;{searchQuery}&quot;</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("ALL");
              }}
              className="text-xs h-8 px-4 mt-1 rounded-full border-border/80 hover:border-primary/40 hover:bg-accent cursor-pointer"
            >
              Reset Search &amp; Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export const TamilVideoTimeline = VideoTimeline;
