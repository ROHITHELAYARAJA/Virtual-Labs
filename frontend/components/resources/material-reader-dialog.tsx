"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  MaterialContent,
  getMaterialForResource,
} from "@/data/material-contents";
import { DSA_CATEGORIES_DATA, DSATopic, DSATopicPractice } from "@/data/dsa-topic-data";
import { LAB_ROADMAPS_DATA } from "@/data/all-labs-roadmap-data";
import { ResourceItem } from "@/data/resources";
import {
  BookOpen,
  Code2,
  HelpCircle,
  FlaskConical,
  Edit3,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  ExternalLink,
  Clock,
  ChevronRight,
  Printer,
  Globe,
  Lightbulb,
  CheckCircle2,
  Play,
  Terminal,
} from "lucide-react";

interface MaterialReaderDialogProps {
  isOpen: boolean;
  onClose: () => void;
  resource: ResourceItem | null;
}

const NON_ALGORITHMIC_SUBJECT_PATTERNS = [
  "computer network",
  "operating system",
  "cloud",
  "big data",
  "database",
  "dbms",
  "business analytics",
];

function findMatchingTopicContext(resource: ResourceItem | null): {
  topic: DSATopic | null;
  practice: DSATopicPractice | null;
} {
  if (!resource) return { topic: null, practice: null };

  const allCategories = [
    ...DSA_CATEGORIES_DATA,
    ...Object.values(LAB_ROADMAPS_DATA).flatMap((r) => r.categories),
  ];
  const allTopics = allCategories.flatMap((c) => c.topics);

  const url = (resource.fileUrl || "").trim();
  const titleLower = (resource.title || "").trim().toLowerCase();
  const idLower = (resource.id || "").trim().toLowerCase();

  // 1. Direct practice problem match by URL or exact title + subject context
  for (const topic of allTopics) {
    for (const prob of topic.practiceProblems || []) {
      if (
        (url && prob.url && prob.url === url) ||
        (idLower && idLower.startsWith(`${topic.id.toLowerCase()}-practice-`) && prob.title.toLowerCase() === titleLower)
      ) {
        return { topic, practice: prob };
      }
    }
  }

  // 2. Direct topic match by handbook id, gfgUrl, or exact title
  for (const topic of allTopics) {
    if (
      (idLower && (idLower === topic.id.toLowerCase() || idLower === `${topic.id.toLowerCase()}-handbook`)) ||
      (url && topic.gfgUrl && topic.gfgUrl === url) ||
      topic.title.toLowerCase() === titleLower
    ) {
      return { topic, practice: null };
    }
  }

  // 3. Secondary practice problem title match
  for (const topic of allTopics) {
    const matchedProb = (topic.practiceProblems || []).find(
      (p) => p.title.toLowerCase() === titleLower
    );
    if (matchedProb) {
      return { topic, practice: matchedProb };
    }
  }

  return { topic: null, practice: null };
}

export function MaterialReaderDialog({
  isOpen,
  onClose,
  resource,
}: MaterialReaderDialogProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("guide");
  const [activeCodeLang, setActiveCodeLang] = useState<string>("java");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [studentNotes, setStudentNotes] = useState<string>("");
  const [savedNoteMsg, setSavedNoteMsg] = useState(false);
  const [expandedVivaIdx, setExpandedVivaIdx] = useState<number | null>(0);

  const material: MaterialContent = useMemo(
    () =>
      resource
        ? getMaterialForResource(resource)
        : getMaterialForResource({ title: "Data Structures" }),
    [resource]
  );

  const { topic: matchedTopic, practice: matchedPractice } = useMemo(
    () => findMatchingTopicContext(resource),
    [resource]
  );

  const mergedCodeSnippets = useMemo(() => {
    const map: Record<string, string> = {};
    if (matchedTopic?.codeSnippets && matchedTopic.codeSnippets.length > 0) {
      for (const snip of matchedTopic.codeSnippets) {
        const key = (snip.language || "code").toLowerCase();
        if (snip.code && !map[key]) {
          map[key] = snip.code;
        }
      }
    }
    for (const [lang, code] of Object.entries(material.codeSnippets || {})) {
      if (code && !map[lang.toLowerCase()]) {
        map[lang.toLowerCase()] = code;
      }
    }
    return map;
  }, [matchedTopic, material.codeSnippets]);

  const codeLanguages = Object.keys(mergedCodeSnippets);

  useEffect(() => {
    if (isOpen) {
      setActiveTab("guide");
    }
  }, [isOpen, resource?.id, resource?.title]);

  useEffect(() => {
    if (codeLanguages.length > 0 && !codeLanguages.includes(activeCodeLang)) {
      setActiveCodeLang(codeLanguages[0]);
    }
  }, [codeLanguages, activeCodeLang]);

  useEffect(() => {
    if (resource?.id || material.id) {
      const key = `vlab_study_note_${resource?.id || material.id}`;
      const saved = localStorage.getItem(key);
      setStudentNotes(saved || "");
    }
  }, [resource, material.id]);

  const handleSaveNotes = () => {
    const key = `vlab_study_note_${resource?.id || material.id}`;
    localStorage.setItem(key, studentNotes);
    setSavedNoteMsg(true);
    setTimeout(() => setSavedNoteMsg(false), 2000);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyCompleteGuide = () => {
    const overviewText =
      matchedTopic?.quickSummary || resource?.description || material.overview;
    const topicPoints = matchedTopic?.keyPoints?.length
      ? `\n\n## Core Principles (${matchedTopic.title})\n${matchedTopic.keyPoints
          .map((p) => `- ${p}`)
          .join("\n")}`
      : "";
    const text = `# ${resource?.title || material.title}\n\nSubject: ${
      resource?.subject || material.subject
    }\nProvider: ${resource?.provider || material.provider}\n\n## Overview\n${overviewText}${topicPoints}\n\n## Key Concepts\n${material.keyConcepts
      .map(
        (k) =>
          `### ${k.title}\n${k.description}\n${k.points?.join("\n") || ""}`
      )
      .join("\n\n")}`;
    navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!resource) return null;

  const currentLang = codeLanguages.includes(activeCodeLang)
    ? activeCodeLang
    : codeLanguages[0] || "java";

  const fontSizeClass =
    fontSize === "sm"
      ? "text-xs sm:text-sm"
      : fontSize === "lg"
      ? "text-base sm:text-lg"
      : "text-sm sm:text-base";

  const referenceUrl =
    resource.fileUrl || matchedTopic?.gfgUrl || "";
  const hasOriginalReference = Boolean(referenceUrl);

  const subjectCombined = `${resource.subject || ""} ${material.subject || ""}`.toLowerCase();
  const isNonAlgorithmicSubject = NON_ALGORITHMIC_SUBJECT_PATTERNS.some((pat) =>
    subjectCombined.includes(pat)
  );

  const showToolsTable = Boolean(matchedTopic?.tools && matchedTopic.tools.length > 0);
  const showTopicComplexities =
    !showToolsTable &&
    Boolean(matchedTopic?.complexities && matchedTopic.complexities.length > 0);
  const showMaterialComplexity =
    !matchedTopic &&
    !isNonAlgorithmicSubject &&
    Boolean(material.complexityAnalysis?.timeComplexity);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={`p-0 overflow-hidden flex flex-col bg-card border border-border/80 surface-elevated shadow-2xl rounded-2xl ${
          isFullscreen
            ? "!fixed !inset-2 !max-w-none !w-[calc(100vw-1rem)] !h-[calc(100vh-1rem)]"
            : "!max-w-5xl !w-[95vw] !h-[90vh]"
        }`}
      >
        {/* Top Editorial Header Bar */}
        <div className="p-4 sm:p-6 pb-4 border-b border-border/80 bg-card flex flex-col gap-3.5 shrink-0">
          <div className="flex flex-wrap items-start justify-between gap-3 pr-6">
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {resource.provider && (
                  <Badge
                    variant="outline"
                    className="text-[11px] font-mono font-semibold rounded-full px-2.5 bg-accent text-accent-foreground border-primary/25"
                  >
                    {resource.provider}
                  </Badge>
                )}
                {resource.subject && (
                  <Badge
                    variant="outline"
                    className="text-[11px] font-mono rounded-full px-2.5 bg-muted/60 text-foreground/85 border-border/80"
                  >
                    {resource.subject}
                  </Badge>
                )}
                {(resource.difficulty || matchedPractice?.difficulty || matchedTopic?.difficulty) && (
                  <Badge
                    variant="outline"
                    className="text-[11px] font-mono rounded-full px-2.5 border-border/80 text-muted-foreground"
                  >
                    {resource.difficulty || matchedPractice?.difficulty || matchedTopic?.difficulty}
                  </Badge>
                )}
              </div>

              <DialogTitle className="text-lg sm:text-2xl font-bold text-foreground font-heading tracking-tight">
                {resource.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground line-clamp-2">
                {resource.description || matchedTopic?.quickSummary || material.subtitle || material.overview}
              </DialogDescription>
            </div>

            {/* Header Actions: Open Original Reference + Font Sizer + Fullscreen */}
            <div className="flex items-center gap-2 shrink-0 pt-0.5">
              {hasOriginalReference && (
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 px-3.5 text-xs font-semibold rounded-full gap-1.5 border-border/80 text-foreground hover:text-accent-foreground hover:bg-accent hover:border-primary/35"
                  asChild
                >
                  <a href={referenceUrl} target="_blank" rel="noopener noreferrer">
                    <span>Open Original Reference</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              )}

              {/* Font Sizer */}
              <div
                role="group"
                aria-label="Reader text size"
                className="hidden md:flex items-center border border-border/80 rounded-full p-0.5 bg-muted/50"
              >
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label="Decrease font size"
                  aria-pressed={fontSize === "sm"}
                  onClick={() => setFontSize("sm")}
                  className={`h-6 px-2.5 text-xs font-bold rounded-full cursor-pointer ${
                    fontSize === "sm"
                      ? "bg-accent text-accent-foreground shadow-2xs"
                      : "text-muted-foreground"
                  }`}
                >
                  A-
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label="Default font size"
                  aria-pressed={fontSize === "base"}
                  onClick={() => setFontSize("base")}
                  className={`h-6 px-2.5 text-xs font-bold rounded-full cursor-pointer ${
                    fontSize === "base"
                      ? "bg-accent text-accent-foreground shadow-2xs"
                      : "text-muted-foreground"
                  }`}
                >
                  A
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label="Increase font size"
                  aria-pressed={fontSize === "lg"}
                  onClick={() => setFontSize("lg")}
                  className={`h-6 px-2.5 text-xs font-bold rounded-full cursor-pointer ${
                    fontSize === "lg"
                      ? "bg-accent text-accent-foreground shadow-2xs"
                      : "text-muted-foreground"
                  }`}
                >
                  A+
                </Button>
              </div>

              {/* Fullscreen Toggle */}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="h-8 w-8 p-0 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                aria-label={isFullscreen ? "Exit fullscreen reader" : "Enter fullscreen reader"}
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
              </Button>
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-5 w-full h-10 bg-muted/60 p-1 rounded-full border border-border/60">
              <TabsTrigger
                value="guide"
                className="text-xs font-semibold gap-1.5 rounded-full data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-2xs cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Study Guide</span>
                <span className="sm:hidden">Guide</span>
              </TabsTrigger>
              <TabsTrigger
                value="code"
                className="text-xs font-semibold gap-1.5 rounded-full data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-2xs cursor-pointer"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Code Lab</span>
                <span className="sm:hidden">Code</span>
              </TabsTrigger>
              <TabsTrigger
                value="viva"
                className="text-xs font-semibold gap-1.5 rounded-full data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-2xs cursor-pointer"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Viva Q&amp;A</span>
                <span className="sm:hidden">Viva</span>
              </TabsTrigger>
              <TabsTrigger
                value="notes"
                className="text-xs font-semibold gap-1.5 rounded-full data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-2xs cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">My Notes</span>
                <span className="sm:hidden">Notes</span>
              </TabsTrigger>
              <TabsTrigger
                value="web"
                className="text-xs font-semibold gap-1.5 rounded-full data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:shadow-2xs cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Source Info</span>
                <span className="sm:hidden">Source</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 space-y-6 bg-background/60">
          {/* TAB 1: STUDY GUIDE */}
          {activeTab === "guide" && (
            <div className={`space-y-6 ${fontSizeClass} max-w-4xl mx-auto leading-relaxed`}>
              {/* Practice Problem Context Banner (when opened from a specific practice problem link) */}
              {matchedPractice && matchedTopic && (
                <div className="p-4 sm:p-5 rounded-2xl bg-accent/60 border border-primary/20 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent-foreground">
                      In-App Practice Problem Brief • {matchedTopic.title}
                    </span>
                    <Badge variant="outline" className="text-xs font-mono rounded-full px-2.5 border-primary/25 bg-card">
                      {matchedPractice.difficulty} • {matchedPractice.platform}
                    </Badge>
                  </div>
                  <p className="text-sm text-foreground/90">
                    Review the core principles, reference implementation, and edge-case invariants for{" "}
                    <strong>{matchedPractice.title}</strong> ({matchedTopic.categoryName}) below before solving or testing in the lab compiler.
                  </p>
                </div>
              )}

              {/* Topic Overview Callout */}
              <div className="p-5 sm:p-6 rounded-2xl bg-accent/45 border border-primary/20 space-y-3">
                <div className="flex items-center gap-2 text-accent-foreground font-bold text-sm">
                  <BookOpen className="h-4 w-4 text-primary" />
                  <span>
                    {matchedTopic
                      ? `${matchedTopic.title} — Concept & Syllabus Overview`
                      : "Topic Overview & Syllabus Alignment"}
                  </span>
                </div>
                <p className="text-foreground/90">
                  {matchedTopic?.quickSummary || matchedTopic?.summary || material.overview}
                </p>
                {matchedTopic && material.overview && material.overview !== matchedTopic.quickSummary && (
                  <p className="text-muted-foreground text-xs sm:text-sm pt-1 border-t border-border/60">
                    {material.overview}
                  </p>
                )}

                {material.simulatorUrl && (
                  <div className="pt-2.5 flex items-center justify-between flex-wrap gap-2 border-t border-border/60">
                    <span className="text-xs text-muted-foreground font-mono">
                      Interactive Virtual Lab Workspace Available
                    </span>
                    <Button
                      size="sm"
                      className="h-8 px-4 text-xs font-semibold rounded-full bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
                      asChild
                    >
                      <Link href={material.simulatorUrl} onClick={onClose}>
                        <Play className="h-3 w-3" />
                        <span>Open {material.simulatorName || "Virtual Lab"}</span>
                      </Link>
                    </Button>
                  </div>
                )}
              </div>

              {/* Matched Topic Specific Key Points & Architecture Diagram */}
              {matchedTopic?.keyPoints && matchedTopic.keyPoints.length > 0 && (
                <Card className="border border-border/80 bg-card rounded-2xl surface-elevated">
                  <CardHeader className="pb-2.5">
                    <CardTitle className="text-sm font-bold flex items-center gap-2 text-foreground">
                      <Terminal className="h-4 w-4 text-primary" />
                      <span>Core Principles — {matchedTopic.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="list-decimal list-outside pl-5 space-y-1.5 text-xs sm:text-sm text-foreground/90">
                      {matchedTopic.keyPoints.map((pt, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {pt}
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              )}

              {matchedTopic?.diagram && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-foreground font-heading">
                    {matchedTopic.diagramTitle || "Architecture & Protocol Flow"}
                  </h3>
                  <pre className="bg-[#0F1115] text-zinc-100 p-4 sm:p-5 rounded-xl text-[13px] leading-relaxed font-mono overflow-x-auto border border-zinc-800 whitespace-pre">
                    <code>{matchedTopic.diagram}</code>
                  </pre>
                </div>
              )}

              {/* Learning Objectives */}
              <Card className="border border-border/80 bg-card rounded-2xl surface-elevated">
                <CardHeader className="pb-2.5">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Key Learning Outcomes</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-muted-foreground">
                    {material.learningObjectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <span className="text-foreground/90">{obj}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Detailed Key Concepts */}
              <div className="space-y-4">
                <h3 className="text-base sm:text-lg font-bold text-foreground font-heading tracking-tight">
                  Theoretical Foundations &amp; Architectural Mechanics
                </h3>
                {material.keyConcepts.map((concept, idx) => (
                  <Card key={idx} className="border border-border/80 bg-card rounded-2xl surface-elevated">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm sm:text-base font-bold text-foreground">
                        {concept.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-muted-foreground leading-relaxed">{concept.description}</p>
                      {concept.points && concept.points.length > 0 && (
                        <div className="bg-muted/35 rounded-xl p-4 border border-border/60 space-y-1.5">
                          {concept.points.map((pt, pIdx) => (
                            <div
                              key={pIdx}
                              className="flex items-start gap-2 text-xs sm:text-sm text-foreground/90"
                            >
                              <span className="text-primary font-bold font-mono shrink-0">•</span>
                              <span>{pt}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Algorithm Step-by-Step */}
              {material.algorithmSteps && material.algorithmSteps.length > 0 && (
                <div className="space-y-3.5">
                  <h3 className="text-base sm:text-lg font-bold text-foreground font-heading tracking-tight">
                    Step-by-Step Execution Procedure
                  </h3>
                  <div className="space-y-2.5">
                    {material.algorithmSteps.map((alg) => (
                      <div
                        key={alg.step}
                        className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border/80 surface-elevated"
                      >
                        <div className="h-7 w-7 rounded-full bg-accent text-accent-foreground font-bold font-mono text-xs flex items-center justify-center shrink-0 border border-primary/20">
                          {alg.step}
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-foreground">{alg.title}</h4>
                          <p className="text-xs sm:text-sm text-muted-foreground">
                            {alg.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Subject-Relevant Tools Table OR Complexity Analysis */}
              {showToolsTable && matchedTopic?.tools && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-bold text-foreground font-heading">
                    Tools, Protocols &amp; Environment
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-border/80">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-muted/50 border-b border-border/80 text-muted-foreground uppercase text-[11px] font-semibold">
                          <th className="p-3">Tool / Protocol</th>
                          <th className="p-3">Purpose</th>
                          <th className="p-3">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60 bg-card">
                        {matchedTopic.tools.map((item, idx) => (
                          <tr key={idx}>
                            <td className="p-3 font-mono font-semibold text-primary">
                              {item.tool}
                            </td>
                            <td className="p-3 text-foreground">{item.purpose}</td>
                            <td className="p-3 text-muted-foreground">{item.notes || "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {showTopicComplexities && matchedTopic?.complexities && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-bold text-foreground font-heading flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>Time &amp; Space Complexity Summary</span>
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-border/80">
                    <table className="w-full text-left text-xs border-collapse tabular-nums">
                      <thead>
                        <tr className="bg-muted/50 border-b border-border/80 text-muted-foreground uppercase text-[11px] font-semibold">
                          <th className="p-3">Operation</th>
                          <th className="p-3">Best</th>
                          <th className="p-3">Average</th>
                          <th className="p-3">Worst</th>
                          <th className="p-3">Space</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60 bg-card font-mono">
                        {matchedTopic.complexities.map((c, idx) => (
                          <tr key={idx}>
                            <td className="p-3 font-sans font-semibold text-foreground">
                              {c.operation}
                            </td>
                            <td className="p-3 text-emerald-600 dark:text-emerald-400 font-semibold">
                              {c.best}
                            </td>
                            <td className="p-3 text-primary font-semibold">{c.avg}</td>
                            <td className="p-3 text-amber-600 dark:text-amber-400 font-semibold">
                              {c.worst}
                            </td>
                            <td className="p-3 text-foreground font-semibold">{c.space}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {showMaterialComplexity && (
                <div className="p-5 rounded-2xl bg-card border border-border/80 surface-elevated space-y-3">
                  <h4 className="text-sm font-bold text-foreground font-mono flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>Asymptotic Complexity Profile</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-mono">
                    <div className="p-3.5 bg-muted/35 rounded-xl border border-border/70">
                      <span className="text-muted-foreground block text-[11px]">
                        Time Complexity:
                      </span>
                      <span className="font-bold text-primary">
                        {material.complexityAnalysis.timeComplexity}
                      </span>
                    </div>
                    <div className="p-3.5 bg-muted/35 rounded-xl border border-border/70">
                      <span className="text-muted-foreground block text-[11px]">
                        Space Complexity:
                      </span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {material.complexityAnalysis.spaceComplexity}
                      </span>
                    </div>
                  </div>
                  {material.complexityAnalysis.notes && (
                    <p className="text-xs text-muted-foreground italic">
                      {material.complexityAnalysis.notes}
                    </p>
                  )}
                </div>
              )}

              {/* Real World Applications */}
              {material.realWorldApplications && material.realWorldApplications.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <span>Real-World Engineering &amp; Industry Use Cases</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {material.realWorldApplications.map((app, aIdx) => (
                      <div
                        key={aIdx}
                        className="p-3.5 rounded-xl bg-card border border-border/80 text-xs sm:text-sm text-foreground/90 flex items-start gap-2.5"
                      >
                        <span className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />
                        <span>{app}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: CODE LAB */}
          {activeTab === "code" && (
            <div className="space-y-4 max-w-4xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-card border border-border/80 surface-elevated rounded-2xl">
                <div className="flex flex-wrap items-center gap-1.5">
                  {codeLanguages.map((lang) => (
                    <Button
                      key={lang}
                      type="button"
                      size="sm"
                      variant={currentLang === lang ? "default" : "outline"}
                      onClick={() => setActiveCodeLang(lang)}
                      className={`text-xs font-semibold font-mono rounded-full h-8 px-3.5 uppercase cursor-pointer ${
                        currentLang === lang
                          ? "bg-primary text-primary-foreground"
                          : "border-border/80 hover:bg-accent hover:text-accent-foreground"
                      }`}
                    >
                      {lang}
                    </Button>
                  ))}
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => handleCopyCode(mergedCodeSnippets[currentLang] || "")}
                  className="h-8 px-3.5 text-xs font-semibold gap-1.5 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </Button>
              </div>

              {/* Clean High-Contrast Obsidian Code Display */}
              <div className="rounded-xl overflow-hidden border border-zinc-800 bg-[#0F1115] text-zinc-100 font-mono shadow-sm">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#161920] border-b border-zinc-800 text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="font-semibold uppercase text-zinc-200">
                      {currentLang} Reference Implementation
                    </span>
                  </div>
                  <span>UTF-8</span>
                </div>

                <pre className="p-5 overflow-x-auto text-[13px] leading-6 max-h-[540px] font-mono">
                  <code>
                    {mergedCodeSnippets[currentLang] ||
                      "// Reference implementation not available for this language."}
                  </code>
                </pre>
              </div>
            </div>
          )}

          {/* TAB 3: VIVA VOCE & INTERVIEW Q&A */}
          {activeTab === "viva" && (
            <div className="space-y-4 max-w-4xl mx-auto">
              <div className="p-4 sm:p-5 rounded-2xl bg-accent/60 border border-primary/20 text-foreground text-xs sm:text-sm space-y-1">
                <h4 className="font-bold flex items-center gap-1.5 text-accent-foreground">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  <span>University Examination &amp; Technical Viva Bank</span>
                </h4>
                <p className="text-muted-foreground">
                  Curated questions frequently asked in laboratory viva-voce exams and technical interviews.
                </p>
              </div>

              <div className="space-y-2.5">
                {material.vivaQuestions.map((viva, qIdx) => {
                  const isExpanded = expandedVivaIdx === qIdx;
                  return (
                    <Card
                      key={qIdx}
                      className="border border-border/80 bg-card rounded-2xl overflow-hidden surface-elevated"
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedVivaIdx(isExpanded ? null : qIdx)}
                        className="w-full p-4 flex items-start justify-between gap-3 text-left cursor-pointer hover:bg-muted/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                      >
                        <div className="space-y-1 flex-1">
                          <span className="text-[11px] font-mono text-primary font-bold block">
                            Question {qIdx + 1}
                          </span>
                          <span className="text-sm font-bold text-foreground leading-snug block">
                            {viva.question}
                          </span>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 text-muted-foreground shrink-0 mt-1 transition-transform duration-150 ${
                            isExpanded ? "rotate-90 text-primary" : ""
                          }`}
                        />
                      </button>
                      {isExpanded && (
                        <CardContent className="p-4 pt-3 border-t border-border/60 bg-muted/20">
                          <div className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-sans">
                            <span className="font-bold text-emerald-600 dark:text-emerald-400 block mb-1">
                              Verified Academic Answer:
                            </span>
                            {viva.answer}
                          </div>
                        </CardContent>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: STUDENT SCRATCHPAD */}
          {activeTab === "notes" && (
            <div className="space-y-4 max-w-4xl mx-auto">
              <div className="p-4 sm:p-5 rounded-2xl bg-accent/50 border border-primary/20 space-y-1">
                <h4 className="font-bold text-sm text-accent-foreground flex items-center gap-1.5">
                  <Edit3 className="h-4 w-4 text-primary" />
                  <span>Personal Study Scratchpad</span>
                </h4>
                <p className="text-xs text-muted-foreground">
                  Your notes are saved locally in your browser so you can revise them whenever you return to this topic.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="material-reader-notes"
                  className="text-xs font-semibold text-foreground"
                >
                  Study Notes for {resource.title}
                </label>
                <Textarea
                  id="material-reader-notes"
                  rows={13}
                  value={studentNotes}
                  onChange={(e) => setStudentNotes(e.target.value)}
                  placeholder="Write your personal notes, observations, formulas, or key reminders for this topic..."
                  className="w-full text-sm font-sans p-4 rounded-xl bg-card border-border/80 leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-mono tabular-nums">
                  {studentNotes.length} characters
                </span>
                <div className="flex items-center gap-2">
                  <span
                    role="status"
                    aria-live="polite"
                    className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1"
                  >
                    {savedNoteMsg ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Saved
                      </>
                    ) : null}
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleSaveNotes}
                    className="h-8 px-4 text-xs font-semibold rounded-full bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer"
                  >
                    Save Notes
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: SOURCE & REFERENCE METADATA */}
          {activeTab === "web" && (
            <div className="space-y-4 max-w-4xl mx-auto py-4">
              <Card className="border border-border/80 bg-card rounded-2xl p-6 sm:p-8 space-y-6 surface-elevated">
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="h-11 w-11 rounded-xl bg-accent text-accent-foreground flex items-center justify-center shrink-0 border border-primary/20">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant="outline"
                        className="text-xs font-mono rounded-full px-3 border-primary/25 text-primary bg-accent/50"
                      >
                        In-App Academic Edition
                      </Badge>
                      {resource.provider && (
                        <Badge
                          variant="secondary"
                          className="text-xs font-mono rounded-full px-3 bg-accent text-accent-foreground"
                        >
                          {resource.provider}
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground font-heading">
                      {resource.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      Core theoretical explanations, structured implementations, and laboratory viva questions are integrated directly inside the{" "}
                      <strong>Study Guide</strong> and <strong>Code Lab</strong> tabs so you can study without leaving Virtual Labs.
                    </p>
                  </div>
                </div>

                {hasOriginalReference && (
                  <div className="p-4 rounded-xl bg-muted/35 border border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-0.5 text-xs min-w-0">
                      <span className="text-muted-foreground block font-mono">
                        Reference Path / URL:
                      </span>
                      <span className="text-foreground font-medium truncate block">
                        {referenceUrl}
                      </span>
                    </div>

                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9 px-4 text-xs font-semibold gap-1.5 rounded-full border-border/80 hover:border-primary/40 hover:bg-accent hover:text-accent-foreground shrink-0"
                      asChild
                    >
                      <a href={referenceUrl} target="_blank" rel="noopener noreferrer">
                        <span>Open Original Reference</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Button>
                  </div>
                )}
              </Card>
            </div>
          )}
        </div>

        {/* Bottom Footer Toolbar */}
        <div className="p-3.5 px-5 sm:px-6 border-t border-border/80 bg-card flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handleCopyCompleteGuide}
              className="h-8 px-3.5 text-xs font-semibold rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground gap-1.5 cursor-pointer"
            >
              {copiedAll ? (
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copiedAll ? "Guide Copied" : "Copy Full Notes"}</span>
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handlePrint}
              className="h-8 px-3.5 text-xs font-semibold rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground gap-1.5 hidden sm:inline-flex cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Guide</span>
            </Button>
          </div>

          <div className="flex items-center gap-2">
            {material.simulatorUrl && (
              <Button
                size="sm"
                className="h-8 px-4 text-xs font-semibold rounded-full bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
                asChild
              >
                <Link href={material.simulatorUrl} onClick={onClose}>
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Launch Simulator</span>
                </Link>
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={onClose}
              className="h-8 px-4 text-xs font-semibold rounded-full cursor-pointer"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
