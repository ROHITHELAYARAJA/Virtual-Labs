"use client";

import React, { useState, useEffect } from "react";
import { DSATopic, CodeSnippet } from "@/data/dsa-topic-data";
import { ResourceItem } from "@/data/resources";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Terminal,
  Copy,
  Check,
  Code2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MultiLangCodeViewer } from "@/components/visualizer/code/multi-lang-code-viewer";
import { SqlCompiler } from "@/components/vlab/sql-compiler";
import { MaterialReaderDialog } from "@/components/resources/material-reader-dialog";

function resolveProviderFromUrl(url?: string, fallback = "GeeksforGeeks"): string {
  if (!url) return fallback;
  const lower = url.toLowerCase();
  if (lower.includes("w3schools")) return "W3Schools";
  if (lower.includes("geeksforgeeks")) return "GeeksforGeeks";
  if (lower.includes("leetcode")) return "LeetCode";
  return fallback;
}

export function TopicDiagramBox({
  title,
  diagram,
}: {
  title?: string;
  diagram: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(diagram);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-foreground font-heading">
          {title || "Architecture & Protocol Diagram"}
        </h3>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          aria-label="Copy architecture diagram"
          className="h-7 px-3 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-full gap-1.5 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </Button>
      </div>
      <pre className="bg-[#0F1115] text-zinc-100 p-4 sm:p-5 rounded-xl text-[13px] leading-relaxed font-mono overflow-x-auto border border-zinc-800 whitespace-pre">
        <code>{diagram}</code>
      </pre>
    </div>
  );
}

export function TopicReferenceCodeBox({
  snippets,
  title = "Reference Implementation",
}: {
  snippets: CodeSnippet[];
  title?: string;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedIdx(0);
  }, [snippets]);

  if (!snippets || snippets.length === 0) return null;
  const activeSnippet = snippets[selectedIdx] || snippets[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-[#0F1115] text-zinc-100 overflow-hidden shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#161920] border-b border-zinc-800">
        <div className="flex items-center gap-2 flex-wrap">
          <Code2 className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-xs font-semibold text-zinc-200">{title}</span>
          {snippets.length > 1 ? (
            <div className="flex items-center gap-1 ml-1">
              {snippets.map((snip, idx) => (
                <button
                  key={`${snip.language}-${idx}`}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "px-2.5 py-0.5 text-[11px] font-mono font-semibold rounded-full transition-colors cursor-pointer",
                    idx === selectedIdx
                      ? "bg-primary text-primary-foreground"
                      : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
                  )}
                >
                  {snip.label || snip.language.toUpperCase()}
                </button>
              ))}
            </div>
          ) : (
            <Badge
              variant="outline"
              className="text-[10px] font-mono border-zinc-700 text-zinc-300 rounded-full px-2 py-0"
            >
              {activeSnippet.label || activeSnippet.language.toUpperCase()}
            </Badge>
          )}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          aria-label="Copy source code"
          className="h-7 px-3 text-xs font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-full gap-1.5 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Code</span>
            </>
          )}
        </Button>
      </div>

      <pre className="p-4 sm:p-5 text-[13px] leading-6 font-mono overflow-x-auto max-h-[420px]">
        <code>{activeSnippet.code}</code>
      </pre>
    </div>
  );
}

export function TopicConceptWorkbench({ topic }: { topic: DSATopic }) {
  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 surface-elevated space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-border/60">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="h-7 w-7 rounded-xl bg-accent text-accent-foreground flex items-center justify-center shrink-0 border border-primary/15">
              <Terminal className="h-3.5 w-3.5" />
            </span>
            <h3 className="font-bold text-base text-foreground font-heading">
              {topic.title} — Architecture &amp; Execution Specification
            </h3>
          </div>
          <p className="text-xs text-muted-foreground">
            Theoretical model, system architecture flow, and verification benchmarks.
          </p>
        </div>
        <Badge
          variant="outline"
          className="font-mono text-xs rounded-full px-3 py-0.5 bg-accent text-accent-foreground border-primary/20"
        >
          Concept Workbench
        </Badge>
      </div>

      {topic.diagram && (
        <TopicDiagramBox
          title={topic.diagramTitle || "System Architecture & Protocol Flow"}
          diagram={topic.diagram}
        />
      )}

      {topic.codeSnippets && topic.codeSnippets.length > 0 && (
        <TopicReferenceCodeBox
          snippets={topic.codeSnippets}
          title={`${topic.title} — Reference Script`}
        />
      )}

      {topic.keyPoints && topic.keyPoints.length > 0 && (
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-muted-foreground">
            Key Engineering Concepts
          </h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs text-foreground/90">
            {topic.keyPoints.map((kp, kIdx) => (
              <li
                key={kIdx}
                className="p-3.5 rounded-xl bg-muted/30 border border-border/70 flex items-start gap-2.5 leading-relaxed"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                <span>{kp}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export interface DSATopicOverviewProps {
  topic: DSATopic;
  isCompleted: boolean;
  onToggleCompleted: (topicId: string) => void;
  className?: string;
}

export function DSATopicOverview({
  topic,
  isCompleted,
  onToggleCompleted,
  className,
}: DSATopicOverviewProps) {
  const [isReaderOpen, setIsReaderOpen] = useState(false);

  const hasTools = Boolean(topic.tools && topic.tools.length > 0);
  const hasComplexities = Boolean(topic.complexities && topic.complexities.length > 0);
  const provider = resolveProviderFromUrl(topic.gfgUrl, "GeeksforGeeks");

  const handbookResource: ResourceItem = {
    id: `${topic.id}-handbook`,
    subject: topic.categoryName,
    title: topic.title,
    unit: "All",
    type: "Lab Material",
    provider,
    format: "Web Guide",
    fileUrl: topic.gfgUrl || "",
    description: topic.quickSummary || topic.summary || `Study guide for ${topic.title}.`,
    tags: [topic.categoryName, topic.difficulty],
    difficulty: topic.difficulty,
  };

  return (
    <div
      className={cn(
        "rounded-2xl bg-card border border-border/80 surface-elevated p-5 sm:p-6 space-y-5 font-sans",
        className
      )}
    >
      {/* 1. Header with Breadcrumb and Actions */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground min-w-0">
            <span className="text-primary font-semibold truncate">{topic.categoryName}</span>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />
            <span className="text-foreground font-medium truncate max-w-xs">{topic.title}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {topic.gfgUrl && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsReaderOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-accent text-accent-foreground hover:bg-accent/80 px-3.5 h-8 rounded-full border border-primary/20 cursor-pointer transition-colors"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>In-App Handbook</span>
              </Button>
            )}

            <Button
              type="button"
              variant={isCompleted ? "default" : "outline"}
              size="sm"
              aria-pressed={isCompleted}
              onClick={() => onToggleCompleted(topic.id)}
              className={
                isCompleted
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white text-xs gap-1.5 font-semibold h-8 px-3.5 cursor-pointer rounded-full transition-colors"
                  : "text-xs gap-1.5 h-8 px-3.5 cursor-pointer text-foreground/80 hover:text-accent-foreground hover:bg-accent hover:border-primary/30 rounded-full border-border/80 transition-colors"
              }
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{isCompleted ? "Completed" : "Mark Done"}</span>
            </Button>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground font-heading tracking-tight">
            {topic.title}
          </h2>
        </div>
      </div>

      {/* 2. Learning Objective / Overview Section */}
      <div className="space-y-2 pt-3 border-t border-border/60">
        <h3 className="text-sm sm:text-base font-bold text-foreground underline decoration-primary/35 underline-offset-4 font-heading">
          Learning Objective &amp; Overview
        </h3>
        <p className="text-sm text-foreground/90 font-sans leading-relaxed max-w-prose">
          {topic.quickSummary || topic.summary}
        </p>
      </div>

      {/* 3. Key Concepts & Principles Section */}
      {topic.keyPoints && topic.keyPoints.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm sm:text-base font-bold text-foreground underline decoration-primary/35 underline-offset-4 font-heading">
            Key Concepts &amp; Principles
          </h3>
          <ol className="list-decimal list-outside pl-5 space-y-1.5 text-sm text-foreground/90 font-sans leading-relaxed max-w-prose">
            {topic.keyPoints.map((pt, idx) => {
              const colonIdx = pt.indexOf(":");
              if (colonIdx > 0 && colonIdx < 40) {
                const title = pt.slice(0, colonIdx);
                const desc = pt.slice(colonIdx + 1);
                return (
                  <li key={idx}>
                    <strong className="text-foreground">{title}:</strong>
                    {desc}
                  </li>
                );
              }
              return <li key={idx}>{pt}</li>;
            })}
          </ol>
        </div>
      )}

      {/* 4. Subject-Relevant Table: Tools, Protocols & Environment OR Time & Space Complexity Summary (never forced!) */}
      {hasTools ? (
        <div className="space-y-2.5">
          <h3 className="text-sm sm:text-base font-bold text-foreground underline decoration-primary/35 underline-offset-4 font-heading">
            Tools, Protocols &amp; Environment
          </h3>
          <div className="overflow-x-auto rounded-xl border border-border/80">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-muted/50 border-b border-border/80 text-muted-foreground uppercase text-[11px] font-semibold">
                  <th className="p-3">Tool / Protocol</th>
                  <th className="p-3">Purpose</th>
                  <th className="p-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-foreground font-sans">
                {topic.tools!.map((item, tIdx) => (
                  <tr key={tIdx} className="hover:bg-muted/30 transition-colors">
                    <td className="p-3 font-semibold text-primary font-mono">{item.tool}</td>
                    <td className="p-3 text-foreground">{item.purpose}</td>
                    <td className="p-3 text-muted-foreground">{item.notes || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : hasComplexities ? (
        <div className="space-y-2.5">
          <h3 className="text-sm sm:text-base font-bold text-foreground underline decoration-primary/35 underline-offset-4 font-heading">
            Time &amp; Space Complexity Summary
          </h3>
          <div className="overflow-x-auto rounded-xl border border-border/80">
            <table className="w-full text-left text-xs border-collapse tabular-nums">
              <thead>
                <tr className="bg-muted/50 border-b border-border/80 text-muted-foreground uppercase text-[11px] font-semibold">
                  <th className="p-3">Scope / Operation</th>
                  <th className="p-3">Best Time</th>
                  <th className="p-3">Average Time</th>
                  <th className="p-3">Worst Time</th>
                  <th className="p-3">Space</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-foreground font-sans">
                {topic.complexities.map((comp, cIdx) => {
                  const extra = comp as unknown as Record<string, string | undefined>;
                  return (
                    <tr key={cIdx} className="hover:bg-muted/30 transition-colors">
                      <td className="p-3 font-semibold text-foreground">
                        {comp.operation || "Core Operation"}
                      </td>
                      <td className="p-3 font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                        {comp.best || extra.bestTime || "—"}
                      </td>
                      <td className="p-3 font-mono text-primary font-semibold">
                        {comp.avg || "—"}
                      </td>
                      <td className="p-3 font-mono text-amber-600 dark:text-amber-400 font-semibold">
                        {comp.worst || extra.worstTime || "—"}
                      </td>
                      <td className="p-3 font-mono text-foreground font-semibold">
                        {comp.space || "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* 5. Architecture Diagram (if present) */}
      {topic.diagram && (
        <TopicDiagramBox
          title={topic.diagramTitle || "Architecture Diagram"}
          diagram={topic.diagram}
        />
      )}

      {/* In-App Reader Dialog */}
      <MaterialReaderDialog
        isOpen={isReaderOpen}
        onClose={() => setIsReaderOpen(false)}
        resource={handbookResource}
      />
    </div>
  );
}

export interface DSATopicResourcesProps {
  topic: DSATopic;
}

export function DSATopicResources({ topic }: DSATopicResourcesProps) {
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);

  const handbookProvider = resolveProviderFromUrl(topic.gfgUrl, "GeeksforGeeks");

  const handleOpenHandbook = () => {
    setSelectedResource({
      id: `${topic.id}-handbook`,
      subject: topic.categoryName,
      title: topic.title,
      unit: "All",
      type: "Lab Material",
      provider: handbookProvider,
      format: "Web Guide",
      fileUrl: topic.gfgUrl || "",
      description: topic.quickSummary || topic.summary || `In-app tutorial guide for ${topic.title}.`,
      tags: [topic.categoryName, topic.difficulty],
      difficulty: topic.difficulty,
    });
  };

  const handleOpenPractice = (
    prob: DSATopic["practiceProblems"][number],
    idx: number
  ) => {
    const probProvider = resolveProviderFromUrl(
      prob.url,
      prob.platform || "GeeksforGeeks"
    );
    setSelectedResource({
      id: `${topic.id}-practice-${idx}`,
      subject: `${topic.categoryName} • ${topic.title}`,
      title: prob.title,
      unit: "All",
      type: "Lab Material",
      provider: probProvider,
      format: "Interactive Tutorial",
      fileUrl: prob.url || topic.gfgUrl || "",
      description: `${prob.difficulty} practice problem and in-app conceptual study guide for ${topic.title} (${topic.categoryName}).`,
      tags: [topic.categoryName, prob.topicTag || topic.title, prob.difficulty],
      difficulty: prob.difficulty,
    });
  };

  if (!topic.gfgUrl && (!topic.practiceProblems || topic.practiceProblems.length === 0)) {
    return null;
  }

  return (
    <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-5 sm:p-6 space-y-4 font-sans">
      <div className="space-y-1">
        <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/35 underline-offset-4 font-heading">
          References &amp; In-App Practice Guides
        </h3>
        <p className="text-xs text-muted-foreground">
          Open structured tutorials, reference handbooks, and benchmark problem guides for {topic.title} directly inside Virtual Labs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
        {topic.gfgUrl && (
          <button
            type="button"
            onClick={handleOpenHandbook}
            className="flex items-center justify-between p-3.5 rounded-xl border border-border/80 bg-muted/20 hover:bg-accent/60 hover:border-primary/35 transition-colors text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="space-y-1 min-w-0 pr-2">
              <span className="font-semibold text-xs sm:text-sm text-foreground group-hover:text-accent-foreground transition-colors truncate block">
                {topic.title} Handbook
              </span>
              <span className="text-[11px] text-primary font-medium block">
                {handbookProvider} In-App Guide
              </span>
            </div>
            <BookOpen className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
          </button>
        )}

        {topic.practiceProblems.map((prob, idx) => {
          const probProvider = resolveProviderFromUrl(
            prob.url,
            prob.platform || "GeeksforGeeks"
          );
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleOpenPractice(prob, idx)}
              className="flex items-center justify-between p-3.5 rounded-xl border border-border/80 bg-muted/20 hover:bg-accent/60 hover:border-primary/35 transition-colors group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="space-y-1 min-w-0 pr-2">
                <span className="font-semibold text-xs sm:text-sm text-foreground group-hover:text-accent-foreground transition-colors truncate block">
                  {prob.title}
                </span>
                <span className="text-[11px] text-muted-foreground group-hover:text-primary/90 transition-colors block">
                  {probProvider} • Open In-App Reader
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[10px] text-muted-foreground font-medium px-2.5 py-0.5 rounded-full bg-muted border border-border/80">
                  {prob.difficulty}
                </span>
                <BookOpen className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </button>
          );
        })}
      </div>

      <MaterialReaderDialog
        isOpen={Boolean(selectedResource)}
        onClose={() => setSelectedResource(null)}
        resource={selectedResource}
      />
    </div>
  );
}

export interface DSATopicNavigationProps {
  prevTopic?: DSATopic | null;
  nextTopic?: DSATopic | null;
  onSelectTopic: (topic: DSATopic) => void;
}

export function DSATopicNavigation({
  prevTopic,
  nextTopic,
  onSelectTopic,
}: DSATopicNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-card border border-border/80 surface-elevated text-sm">
      {prevTopic ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onSelectTopic(prevTopic)}
          className="gap-1.5 text-xs sm:text-sm h-9 px-4 cursor-pointer text-foreground hover:text-accent-foreground hover:bg-accent hover:border-primary/35 rounded-full border-border/80 transition-colors"
        >
          <ChevronLeft className="h-4 w-4 shrink-0" />
          <span className="truncate max-w-[160px] sm:max-w-none">
            Prev: {prevTopic.title}
          </span>
        </Button>
      ) : (
        <div />
      )}

      {nextTopic ? (
        <Button
          type="button"
          size="sm"
          onClick={() => onSelectTopic(nextTopic)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm gap-1.5 font-semibold h-9 px-4.5 cursor-pointer rounded-full transition-colors"
        >
          <span className="truncate max-w-[160px] sm:max-w-none">
            Next: {nextTopic.title}
          </span>
          <ChevronRight className="h-4 w-4 shrink-0" />
        </Button>
      ) : (
        <div />
      )}
    </div>
  );
}

export interface DSATopicArticleProps {
  topic: DSATopic;
  prevTopic?: DSATopic | null;
  nextTopic?: DSATopic | null;
  onSelectTopic: (topic: DSATopic) => void;
  isCompleted: boolean;
  onToggleCompleted: (topicId: string) => void;
}

export function DSATopicArticle({
  topic,
  prevTopic,
  nextTopic,
  onSelectTopic,
  isCompleted,
  onToggleCompleted,
}: DSATopicArticleProps) {
  return (
    <div className="space-y-6 flex-1 min-w-0">
      <DSATopicOverview
        topic={topic}
        isCompleted={isCompleted}
        onToggleCompleted={onToggleCompleted}
      />

      {/* Compiler / Live Visualizer or Architecture Specification */}
      {(() => {
        const hasCodeEditor = !(
          topic.categoryId?.startsWith("cn-") ||
          topic.id?.startsWith("cn-") ||
          topic.categoryId?.startsWith("os-") ||
          topic.id?.startsWith("os-") ||
          topic.categoryId?.startsWith("ml-") ||
          topic.id?.startsWith("ml-") ||
          topic.categoryId?.startsWith("dl-") ||
          topic.id?.startsWith("dl-") ||
          topic.categoryId?.startsWith("ds-") ||
          topic.id?.startsWith("ds-") ||
          topic.categoryId?.startsWith("ba-") ||
          topic.id?.startsWith("ba-") ||
          topic.categoryId?.startsWith("bd-") ||
          topic.id?.startsWith("bd-") ||
          topic.categoryId?.startsWith("bigdata-") ||
          topic.id?.startsWith("bigdata-") ||
          topic.categoryId?.startsWith("cloud-") ||
          topic.id?.startsWith("cloud-") ||
          topic.categoryId?.startsWith("ai-") ||
          topic.id?.startsWith("ai-")
        );

        if (hasCodeEditor) {
          return topic.categoryId?.startsWith("dbms-") ||
            topic.id?.startsWith("dbms-") ||
            topic.codeSnippets?.some((s) => s.language?.toLowerCase() === "sql") ? (
            <SqlCompiler
              title={`${topic.title}`}
              subtitle="Interactive Relational SQL Studio & Live Query Execution Sandbox"
              initialSql={
                topic.codeSnippets?.find((s) => s.language?.toLowerCase() === "sql")?.code ||
                topic.codeSnippets?.[0]?.code ||
                ""
              }
              currentExperimentId={topic.id}
            />
          ) : (
            <MultiLangCodeViewer
              title={`${topic.title} - Implementation`}
              subtitle="Interactive Multi-Language Source Code & Live Compiler Runner"
              defaultLanguage={
                topic.categoryId?.startsWith("c-") || topic.id?.startsWith("c-")
                  ? "cpp"
                  : topic.categoryId?.startsWith("py-") || topic.id?.startsWith("py-")
                  ? "python"
                  : "java"
              }
              snippets={topic.codeSnippets || []}
            />
          );
        }

        return <TopicConceptWorkbench topic={topic} />;
      })()}

      <DSATopicResources topic={topic} />

      <DSATopicNavigation
        prevTopic={prevTopic}
        nextTopic={nextTopic}
        onSelectTopic={onSelectTopic}
      />
    </div>
  );
}

export function PersistentVLabToolbar() {
  return null;
}
