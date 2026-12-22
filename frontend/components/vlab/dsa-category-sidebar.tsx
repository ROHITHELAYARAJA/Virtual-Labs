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
      <div className="bg-card border border-border rounded-lg p-4 shadow-xs space-y-3.5 sticky top-24">
        {/* Header & Search */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between pb-1.5 border-b border-border/60">
            <h3 className="font-heading font-bold text-sm sm:text-base text-primary flex items-center gap-2 min-w-0">
              <BookOpen className="h-4 w-4 text-primary shrink-0" />
              <span className="truncate">{headerTitle}</span>
            </h3>
          </div>

          <div className="relative">
            <label htmlFor="roadmap-topic-search" className="sr-only">
              Search topics in {headerTitle}
            </label>
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            <Input
              id="roadmap-topic-search"
              type="search"
              placeholder="Search topic or concept..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 text-xs h-9 bg-muted/30 border-border rounded-md focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>

        {/* Category List */}
        <div className="space-y-3.5 max-h-[420px] xl:max-h-[480px] overflow-y-auto overscroll-contain pr-1">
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
                    <span className="text-[10px] font-mono font-medium tabular-nums bg-muted px-1.5 py-0.5 rounded-md text-muted-foreground shrink-0">
                      {categoryCompletedCount}/{category.topics.length}
                    </span>
                  </div>

                  <div className="space-y-1 pl-2 border-l border-border ml-1.5">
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
                            "w-full flex items-center justify-between text-left px-2.5 py-2 rounded-md text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isActive
                              ? "text-primary font-semibold bg-primary/10 border border-primary/25"
                              : "text-foreground/80 hover:text-primary hover:bg-accent/50 font-medium border border-transparent"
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
                                "text-[10px] px-1.5 py-0.5 rounded-sm font-mono font-medium shrink-0 border",
                                isActive
                                  ? "bg-primary text-primary-foreground border-primary"
                                  : "bg-accent text-accent-foreground border-border"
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
