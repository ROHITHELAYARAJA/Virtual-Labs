"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { DSACategory, DSATopic } from "@/data/dsa-topic-data";
import {
  CheckCircle2,
  BookOpen,
  BrainCircuit,
  Code2,
  Layers,
  Network,
  Search,
  Cloud,
} from "lucide-react";
import { Input } from "@/components/ui/input";

interface DSACategorySidebarProps {
  categories: DSACategory[];
  activeTopicId: string;
  onSelectTopic: (topic: DSATopic) => void;
  completedTopicIds: string[];
  roadmapTitle?: string;
  className?: string;
}

export function DSACategorySidebar({
  categories,
  activeTopicId,
  onSelectTopic,
  completedTopicIds,
  roadmapTitle,
  className,
}: DSACategorySidebarProps) {
  const [searchQuery, setSearchQuery] = React.useState("");

  const firstCatId = categories[0]?.id || "";
  const headerTitle =
    roadmapTitle ||
    (firstCatId.startsWith("dbms-")
      ? "DBMS Curriculum Roadmap"
      : firstCatId.startsWith("c-prog-")
      ? "C Programming Roadmap"
      : firstCatId.startsWith("ml-")
      ? "ML Curriculum Roadmap"
      : firstCatId.startsWith("cloud-")
      ? "Cloud Service Management Roadmap"
      : "DSA Curriculum Roadmap");

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "BrainCircuit":
        return BrainCircuit;
      case "Code2":
        return Code2;
      case "Layers":
        return Layers;
      case "Network":
        return Network;
      case "Cloud":
        return Cloud;
      default:
        return BookOpen;
    }
  };

  const filteredCategories = categories
    .map((cat) => ({
      ...cat,
      topics: cat.topics.filter(
        (t) =>
          t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (t.quickSummary || "").toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((cat) => cat.topics.length > 0);

  return (
    <aside className={cn("w-full shrink-0", className)} aria-label={headerTitle}>
      <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-4 sm:p-5 space-y-4 sticky top-20">
        {/* Header & Search */}
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-2.5 border-b border-border/60">
            <h3 className="font-heading font-bold text-sm sm:text-base text-foreground flex items-center gap-2 min-w-0">
              <span className="h-7 w-7 rounded-xl bg-accent text-accent-foreground flex items-center justify-center shrink-0 border border-primary/15">
                <BookOpen className="h-3.5 w-3.5" />
              </span>
              <span className="truncate">{headerTitle}</span>
            </h3>
          </div>

          <div className="relative">
            <label htmlFor="roadmap-topic-search" className="sr-only">
              Search topics in {headerTitle}
            </label>
            <Search className="absolute left-3.5 top-2.5 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            <Input
              id="roadmap-topic-search"
              type="search"
              placeholder="Search topic or concept..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 text-xs h-9 bg-muted/40 border-border/80 rounded-full focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>

        {/* Category List */}
        <div className="space-y-4 max-h-[420px] xl:max-h-[480px] overflow-y-auto overscroll-contain pr-1">
          {filteredCategories.length === 0 ? (
            <p className="text-xs text-muted-foreground py-4 text-center">
              No matching topics found.
            </p>
          ) : (
            filteredCategories.map((category) => {
              const Icon = getIcon(category.iconName);
              const categoryCompletedCount = category.topics.filter((t) =>
                completedTopicIds.includes(t.id)
              ).length;

              return (
                <div key={category.id} className="space-y-1.5">
                  <div className="flex items-center justify-between px-1 py-1 text-xs font-semibold text-muted-foreground">
                    <div className="flex items-center gap-1.5 min-w-0 pr-2">
                      <Icon className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate font-sans text-foreground/90">
                        {category.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-semibold tabular-nums bg-muted px-2 py-0.5 rounded-full text-muted-foreground shrink-0">
                      {categoryCompletedCount}/{category.topics.length}
                    </span>
                  </div>

                  <div className="space-y-1 pl-2.5 border-l border-border/80 ml-1.5">
                    {category.topics.map((topic) => {
                      const isActive = topic.id === activeTopicId;
                      const isDone = completedTopicIds.includes(topic.id);

                      return (
                        <button
                          key={topic.id}
                          type="button"
                          aria-current={isActive ? "true" : undefined}
                          onClick={() => onSelectTopic(topic)}
                          className={cn(
                            "w-full flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isActive
                              ? "bg-accent text-accent-foreground font-semibold border border-primary/25 shadow-2xs"
                              : "text-foreground/80 hover:text-foreground hover:bg-muted/60 font-medium border border-transparent"
                          )}
                        >
                          <div className="flex items-center gap-2 min-w-0 pr-2">
                            {isDone ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <span
                                className={cn(
                                  "h-1.5 w-1.5 rounded-full shrink-0",
                                  isActive ? "bg-primary" : "bg-muted-foreground/40"
                                )}
                              />
                            )}
                            <span className="truncate">{topic.title}</span>
                          </div>

                          {topic.visualizerType && (
                            <span
                              className={cn(
                                "text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold shrink-0 border",
                                isActive
                                  ? "bg-primary text-primary-foreground border-primary"
                                  : "bg-accent/70 text-accent-foreground border-primary/20"
                              )}
                            >
                              Sim
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </aside>
  );
}
