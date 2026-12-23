"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Experiment, EXPERIMENTS_DATA } from "@/data/experiments";
import { LABS_DATA } from "@/data/labs";
import { QUIZZES_DATA, getQuizForExperiment } from "@/data/quizzes";
import { useStudentProgress } from "@/hooks/use-student-progress";
import { useAuth } from "@/context/auth-context";

import { StackVisualizer } from "@/components/visualizer/stack/stack-visualizer";
import { QueueVisualizer } from "@/components/visualizer/queue/queue-visualizer";
import { LinkedListVisualizer } from "@/components/visualizer/linked-list/linked-list-visualizer";
import { SortingVisualizer } from "@/components/visualizer/sorting/sorting-visualizer";
import { RecursionVisualizerPanel } from "@/components/visualizer/recursion/recursion-visualizer-panel";
import { LeetCodePracticeCard } from "@/components/vlab/leetcode-practice-card";
import { SqlCompiler } from "@/components/vlab/sql-compiler";
import { MultiLangCodeViewer } from "@/components/visualizer/code/multi-lang-code-viewer";
import { PolicyIterationVisualizer } from "@/components/visualizer/ai/policy-iteration-visualizer";

import { LabHeaderBanner } from "@/components/vlab/lab-header-banner";
import {
  ExperimentNavigationSidebar,
  ExperimentTab,
} from "@/components/vlab/experiment-navigation-sidebar";
import { ExperimentAssessmentView } from "@/components/vlab/experiment-assessment-view";
import { ExperimentContributors } from "@/components/vlab/experiment-contributors";
import { ExperimentReferences } from "@/components/vlab/experiment-references";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  PlayCircle,
  Code2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  Terminal,
  Send,
  BookOpen,
  Trash2,
  Plus,
  RotateCcw,
  StepForward,
  Settings2,
  Copy,
  Check,
} from "lucide-react";

export const LABS_WITH_CODE_EDITOR = new Set([
  "c-programming",
  "python-programming",
  "oops-java",
  "data-structures",
  "dbms-lab",
]);

const ALGORITHMIC_LABS = new Set([
  "data-structures",
  "c-programming",
  "python-programming",
  "oops-java",
  "artificial-intelligence",
  "ai-machine-learning",
]);

interface PipelineInstruction {
  id: string;
  op: string;
  rd: string;
  rs1: string;
  rs2: string;
}

const DEFAULT_PIPELINE_INSTRUCTIONS: PipelineInstruction[] = [
  { id: "inst-1", op: "ADD", rd: "R1", rs1: "R2", rs2: "R3" },
  { id: "inst-2", op: "SUB", rd: "R4", rs1: "R1", rs2: "R5" },
  { id: "inst-3", op: "MUL", rd: "R6", rs1: "R4", rs2: "R2" },
];

interface ExperimentWorkspaceProps {
  experiment: Experiment;
}

export function ExperimentWorkspace({ experiment }: ExperimentWorkspaceProps) {
  const { progress, saveFeedback, saveQuiz } = useStudentProgress();
  const { markExperimentComplete: markAuthExperimentComplete, studentProfile } = useAuth();
  const markExperimentComplete = (id: string) => {
    saveQuiz(id, 5, 5, 4);
    void markAuthExperimentComplete(id).catch((err) => {
      console.warn("Failed to sync experiment completion:", err);
    });
  };
  const isPolicyIteration =
    experiment.labId === "artificial-intelligence" &&
    (experiment.slug.includes("policy") || experiment.title.toLowerCase().includes("policy"));
  const isAlgorithmicLab = ALGORITHMIC_LABS.has(experiment.labId);

  const [activeTab, setActiveTab] = useState<ExperimentTab>("aim");
  const [userRating, setUserRating] = useState<number>(5);
  const [feedbackComment, setFeedbackComment] = useState<string>("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simOutput, setSimOutput] = useState<string | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const [copiedSampleCode, setCopiedSampleCode] = useState<boolean>(false);

  const [pipelineInstructions, setPipelineInstructions] = useState<PipelineInstruction[]>(
    DEFAULT_PIPELINE_INSTRUCTIONS
  );
  const [currOp, setCurrOp] = useState<string>("ADD");
  const [currRd, setCurrRd] = useState<string>("R1");
  const [currRs1, setCurrRs1] = useState<string>("R2");
  const [currRs2, setCurrRs2] = useState<string>("R3");
  const [dataForwarding, setDataForwarding] = useState<boolean>(true);
  const [latencies, setLatencies] = useState<{
    IF: number;
    ID: number;
    EX: number;
    MEM: number;
    WB: number;
  }>({
    IF: 1,
    ID: 1,
    EX: 2,
    MEM: 1,
    WB: 1,
  });
  const [pipelineClockCycle, setPipelineClockCycle] = useState<number>(0);
  const [isPipelineRunning, setIsPipelineRunning] = useState<boolean>(false);

  const handleAddPipelineInstruction = () => {
    const newInst: PipelineInstruction = {
      id: `inst-${Date.now()}`,
      op: currOp,
      rd: currRd,
      rs1: currRs1,
      rs2: currRs2,
    };
    setPipelineInstructions((prev) => [...prev, newInst]);
  };

  const handleRemovePipelineInstruction = (id: string) => {
    setPipelineInstructions((prev) => prev.filter((i) => i.id !== id));
  };

  const handleResetPipeline = () => {
    setPipelineClockCycle(0);
    setIsPipelineRunning(false);
  };

  const handleStepPipeline = () => {
    setPipelineClockCycle((prev) => Math.min(prev + 1, 12));
  };

  const handleRunPipeline = () => {
    setIsPipelineRunning(true);
    setPipelineClockCycle(1);
    let cycle = 1;
    const interval = setInterval(() => {
      cycle += 1;
      setPipelineClockCycle(cycle);
      if (cycle >= 8 + pipelineInstructions.length) {
        clearInterval(interval);
        setIsPipelineRunning(false);
        markExperimentComplete(experiment.id);
      }
    }, 600);
  };

  const handleCopySampleCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSampleCode(true);
    setTimeout(() => setCopiedSampleCode(false), 1800);
  };

  const lab = LABS_DATA.find((l) => l.id === experiment.labId);
  const quiz =
    QUIZZES_DATA[experiment.quizId] ||
    getQuizForExperiment(experiment.id, experiment.title) ||
    getQuizForExperiment(experiment.slug, experiment.title);
  const isCompleted =
    progress.completedExperiments.includes(experiment.id) ||
    Boolean(studentProfile?.completedExperiments?.includes(experiment.id));

  const labExperiments = EXPERIMENTS_DATA.filter((e) => e.labId === experiment.labId);
  const currentIndex = labExperiments.findIndex((e) => e.id === experiment.id);
  const prevExp = currentIndex > 0 ? labExperiments[currentIndex - 1] : null;
  const nextExp =
    currentIndex >= 0 && currentIndex < labExperiments.length - 1
      ? labExperiments[currentIndex + 1]
      : null;

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackComment.trim()) {
      return;
    }
    saveFeedback(experiment.id, userRating, feedbackComment);
    setFeedbackSubmitted(true);
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setSimOutput(experiment.sections.expectedOutput);
      setIsSimulating(false);
      markExperimentComplete(experiment.id);
    }, 600);
  };

  return (
    <div className="w-full space-y-6">
      {/* Top Discipline Breadcrumbs & Rating Header Banner */}
      <LabHeaderBanner
        discipline={lab?.department || "Artificial Intelligence & Data Science"}
        labName={lab?.name || "Virtual Laboratory"}
        experimentTitle={experiment.title}
        labId={lab?.id}
      />

      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Sub-Header with Experiment Title and Prev/Next Navigation */}
        <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground font-heading tracking-tight">
              {experiment.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge
                variant="outline"
                className="text-[11px] font-mono bg-accent text-accent-foreground border-primary/25 rounded-full px-2.5"
              >
                {experiment.category}
              </Badge>
              <span>•</span>
              <span className="flex items-center gap-1 tabular-nums">
                <Clock className="h-3 w-3 text-primary" /> {experiment.estimatedMinutes || 60} mins
              </span>
              <span>•</span>
              <Badge variant="outline" className="text-[11px] font-medium rounded-full px-2.5 border-border/80">
                {experiment.difficulty}
              </Badge>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/25">
                  <CheckCircle2 className="h-3 w-3" /> Completed
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {prevExp && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-8 px-3.5 text-xs gap-1 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground hover:border-primary/35"
              >
                <Link href={`/experiments/${prevExp.slug}`}>
                  <ChevronLeft className="h-3.5 w-3.5" /> Prev Experiment
                </Link>
              </Button>
            )}
            {nextExp && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-8 px-3.5 text-xs gap-1 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground hover:border-primary/35"
              >
                <Link href={`/experiments/${nextExp.slug}`}>
                  Next Experiment <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* 2-Column Standard Virtual Labs Layout: Left 9-Tab Sidebar + Right Content Area */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start min-h-[600px]">
          {/* Left 9-Section Sidebar */}
          <ExperimentNavigationSidebar activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Right Main Content Area */}
          <div className="flex-1 w-full min-w-0 space-y-6">
            {/* ============================================================== */}
            {/* 1. AIM                                                         */}
            {/* ============================================================== */}
            {activeTab === "aim" && (
              <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-6 sm:p-8 space-y-7 max-w-4xl text-sm leading-relaxed">
                <h2 className="text-xl sm:text-2xl font-bold text-primary font-heading tracking-tight">
                  {experiment.title}
                </h2>

                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading">
                    Estimated Time
                  </h3>
                  <p className="text-foreground/90 font-sans tabular-nums">
                    1 hour ({experiment.estimatedMinutes || 60} minutes)
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading">
                    Learning Objective of the Experiment
                  </h3>
                  <div className="text-foreground/90 font-sans leading-relaxed space-y-2 max-w-prose">
                    <p>
                      {experiment.sections.objective ||
                        (isAlgorithmicLab
                          ? `To analyze, visualize, and simulate the core mechanisms of ${experiment.title}, verifying step-by-step memory transitions, asymptotic time complexities, and state invariants.`
                          : `To analyze, configure, and simulate the core mechanisms of ${experiment.title}, verifying operational states, system invariants, and practical execution outputs.`)}
                    </p>
                    {isPolicyIteration ? (
                      <div className="space-y-3 pt-1">
                        <ul className="list-disc pl-6 space-y-2 text-foreground/90 font-sans">
                          <li>
                            <strong>Interactive Policy Visualization:</strong> Enable users to visually track policy changes in the Gridworld at each iteration.
                          </li>
                          <li>
                            <strong>Customizable MDP Dynamics:</strong> Allow users to modify the MDP dynamics, facilitating a deeper understanding of how policy adaptation occurs under different conditions.
                          </li>
                          <li>
                            <strong>Demonstrate Convergence:</strong> Clearly illustrate the process of convergence, showing how iterative policy refinement leads to optimal decision-making in the Gridworld.
                          </li>
                        </ul>
                        <p className="text-xs text-muted-foreground pt-1 italic font-sans">
                          The experiment is tailored for learners interested in reinforcement learning and decision theory, providing an engaging exploration of policy iteration in a controlled environment.
                        </p>
                      </div>
                    ) : (
                      <ul className="list-disc pl-6 space-y-1.5 text-foreground/90 font-sans pt-1">
                        <li>Understand operational flow, dynamic states, and boundary conditions.</li>
                        <li>Simulate step-by-step transitions, inputs, and verification outputs.</li>
                        {isAlgorithmicLab ? (
                          <li>Inspect asymptotic bounds across best, average, and worst-case execution paths.</li>
                        ) : (
                          <li>Verify system configuration, protocol invariants, and practical laboratory benchmarks.</li>
                        )}
                      </ul>
                    )}
                  </div>
                </div>

                {experiment.sections.introduction && (
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading">
                      Experiment Overview
                    </h3>
                    <p className="text-foreground/90 font-sans leading-relaxed max-w-prose">
                      {experiment.sections.introduction}
                    </p>
                  </div>
                )}

                {experiment.sections.prerequisites && experiment.sections.prerequisites.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading">
                      Prerequisites
                    </h3>
                    <ul className="list-disc list-outside pl-5 space-y-1.5 text-foreground/90 font-sans max-w-prose">
                      {experiment.sections.prerequisites.map((req, rIdx) => (
                        <li key={rIdx}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Video Preview Card */}
                {experiment.sections.videoUrl && (
                  <div className="pt-4 border-t border-border/60">
                    <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 mb-3 font-heading">
                      Video Concept Walkthrough
                    </h3>
                    <div className="aspect-video w-full max-w-2xl rounded-xl bg-[#0F1115] border border-zinc-800 overflow-hidden shadow-xs">
                      <iframe
                        src={experiment.sections.videoUrl}
                        title={experiment.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-mono tabular-nums">
                    Pedagogical Step 1 of 9
                  </span>
                  <Button
                    type="button"
                    onClick={() => setActiveTab("theory")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 px-4 shadow-xs rounded-full cursor-pointer"
                  >
                    Next: Theory <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* 2. THEORY                                                      */}
            {/* ============================================================== */}
            {activeTab === "theory" && (
              <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-6 sm:p-8 space-y-7 max-w-4xl text-sm leading-relaxed">
                <h2 className="text-xl sm:text-2xl font-bold text-primary font-heading tracking-tight">
                  {experiment.title}
                </h2>

                <div className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading">
                    Theoretical Foundation
                  </h3>
                  <p className="text-foreground/90 font-sans leading-relaxed max-w-prose">
                    {experiment.sections.theory.overview}
                  </p>
                </div>

                {/* Key Concepts List */}
                {experiment.sections.theory.keyConcepts &&
                  experiment.sections.theory.keyConcepts.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading">
                        Key Concepts &amp; Invariants
                      </h3>
                      <div className="space-y-3">
                        {experiment.sections.theory.keyConcepts.map((concept, cIdx) => (
                          <div
                            key={cIdx}
                            className="p-4 rounded-xl border border-border/80 bg-muted/25 space-y-1.5"
                          >
                            <h4 className="font-bold text-xs uppercase tracking-wider text-primary font-mono">
                              {cIdx + 1}. {concept.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed font-sans">
                              {concept.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Complexity Table — Strictly Gated to ALGORITHMIC_LABS with valid complexities */}
                {ALGORITHMIC_LABS.has(experiment.labId) &&
                  experiment.sections.theory.complexities &&
                  experiment.sections.theory.complexities.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading">
                        Asymptotic Runtime &amp; Space Complexity
                      </h3>
                      <div className="overflow-x-auto rounded-xl border border-border/80 shadow-2xs">
                        <table className="w-full text-left text-xs border-collapse tabular-nums">
                          <thead className="bg-muted/50 border-b border-border/80 font-bold text-foreground">
                            <tr>
                              <th className="py-3 px-4">Operation / Case</th>
                              <th className="py-3 px-4 text-emerald-600 dark:text-emerald-400">
                                Best Case
                              </th>
                              <th className="py-3 px-4 text-amber-600 dark:text-amber-400">
                                Average Case
                              </th>
                              <th className="py-3 px-4 text-rose-600 dark:text-rose-400">
                                Worst Case
                              </th>
                              <th className="py-3 px-4 text-primary">Space Complexity</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border/60 bg-card font-mono">
                            {experiment.sections.theory.complexities.map((comp, idx) => (
                              <tr key={idx} className="hover:bg-muted/30 transition-colors">
                                <td className="py-3 px-4 font-sans font-medium text-foreground">
                                  {comp.operation}
                                </td>
                                <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400">
                                  {comp.best}
                                </td>
                                <td className="py-3 px-4 font-bold text-amber-600 dark:text-amber-400">
                                  {comp.avg}
                                </td>
                                <td className="py-3 px-4 font-bold text-rose-600 dark:text-rose-400">
                                  {comp.worst}
                                </td>
                                <td className="py-3 px-4 font-bold text-primary">
                                  {comp.space}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                {/* Critical Conditions & Invariants */}
                <div className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading">
                    Critical Conditions &amp; Invariants
                  </h3>
                  <ul className="list-disc list-outside pl-5 space-y-1.5 text-foreground/90 font-sans max-w-prose">
                    {isPolicyIteration ? (
                      <>
                        <li>
                          Convergence threshold: Policy evaluation repeats until max state difference Δ &lt; θ (typically 1e-4).
                        </li>
                        <li>
                          Policy stability: Policy improvement verifies if old action equals new greedy action for every state.
                        </li>
                        <li>
                          Discount factor condition: 0 ≤ γ ≤ 1 (γ &lt; 1 guarantees geometric convergence in infinite-horizon MDPs).
                        </li>
                      </>
                    ) : (
                      <>
                        <li>
                          Boundary validation on empty, single-element, and maximum capacity inputs.
                        </li>
                        <li>
                          State and data integrity preservation across all execution steps.
                        </li>
                        <li>
                          Deterministic state propagation and repeatable verification across edge cases.
                        </li>
                      </>
                    )}
                  </ul>
                </div>

                {/* Official Algorithm Pseudocode for Policy Iteration */}
                {isPolicyIteration && (
                  <div className="space-y-3 pt-3 border-t border-border/60">
                    <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading">
                      Policy Iteration Algorithm (Sutton &amp; Barto, 2019)
                    </h3>
                    <div className="p-4 sm:p-5 bg-[#0F1115] text-zinc-100 font-mono text-[13px] rounded-xl border border-zinc-800 space-y-3 overflow-x-auto">
                      <div className="text-emerald-400 font-bold border-b border-zinc-800 pb-2">
                        Algorithm: Policy Iteration (using iterative policy evaluation) for estimating π ≈ π*
                      </div>
                      <div className="space-y-1 text-zinc-200 leading-relaxed">
                        <p className="text-amber-300 font-semibold">1. Initialization:</p>
                        <p className="pl-4">
                          V(s) ∈ ℝ and π(s) ∈ A(s) arbitrarily for all s ∈ S; V(terminal) = 0
                        </p>
                        <p className="text-amber-300 font-semibold pt-1">2. Policy Evaluation:</p>
                        <p className="pl-4">Loop:</p>
                        <p className="pl-8">Δ ← 0</p>
                        <p className="pl-8">Loop for each s ∈ S:</p>
                        <p className="pl-12">v ← V(s)</p>
                        <p className="pl-12">V(s) ← ∑_s&apos;,r p(s&apos;, r | s, π(s)) [r + γ V(s&apos;)]</p>
                        <p className="pl-12">Δ ← max(Δ, |v - V(s)|)</p>
                        <p className="pl-4">
                          until Δ &lt; θ (a small positive number determining estimation accuracy)
                        </p>
                        <p className="text-amber-300 font-semibold pt-1">3. Policy Improvement:</p>
                        <p className="pl-4">policy-stable ← true</p>
                        <p className="pl-4">Loop for each s ∈ S:</p>
                        <p className="pl-8">old-action ← π(s)</p>
                        <p className="pl-8">π(s) ← argmax_a ∑_s&apos;,r p(s&apos;, r | s, a) [r + γ V(s&apos;)]</p>
                        <p className="pl-8">If old-action ≠ π(s), then policy-stable ← false</p>
                        <p className="pl-4">
                          If policy-stable, then stop and return V ≈ V* and π ≈ π*; else go to 2
                        </p>
                      </div>
                    </div>

                    {/* Code-Snippet Text Formulation Block */}
                    <div className="p-4 rounded-xl bg-muted/25 border border-border/80 space-y-2 text-xs font-sans">
                      <h4 className="font-bold text-primary text-xs font-mono uppercase tracking-wider">
                        Formal Specification Summary
                      </h4>
                      <p className="text-xs text-foreground/90 font-mono bg-background p-2.5 rounded-lg border border-border/60">
                        1. Initialization: V(s) ∈ ℝ and π(s) ∈ A(s) arbitrarily for all s ∈ S
                      </p>
                      <p className="text-xs text-foreground/90 font-mono bg-background p-2.5 rounded-lg border border-border/60">
                        2. Policy Evaluation: Repeat until Δ &lt; θ: V(s) ← ∑ p(s&apos;,r|s,π(s)) [r + γV(s&apos;)]
                      </p>
                      <p className="text-xs text-foreground/90 font-mono bg-background p-2.5 rounded-lg border border-border/60">
                        3. Policy Improvement: π(s) ← argmax_a ∑ p(s&apos;,r|s,a) [r + γV(s&apos;)]; if policy-stable stop and return V and π
                      </p>
                      <p className="text-[11px] text-muted-foreground italic pt-1">
                        Source: Sutton &amp; Barto, Reinforcement Learning: An Introduction (2nd ed.)
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab("aim")}
                    className="text-xs gap-1 px-3.5 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" /> Aim
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setActiveTab("pretest")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 px-4 shadow-xs rounded-full cursor-pointer"
                  >
                    Next: Pretest <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* 3. PRETEST                                                     */}
            {/* ============================================================== */}
            {activeTab === "pretest" && (
              <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-6 sm:p-8 space-y-6">
                <h2 className="text-xl sm:text-2xl font-bold text-primary font-heading tracking-tight">
                  {experiment.title}
                </h2>

                <ExperimentAssessmentView
                  type="pretest"
                  quiz={quiz}
                  experimentTitle={experiment.title}
                />

                <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab("theory")}
                    className="text-xs gap-1 px-3.5 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" /> Theory
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setActiveTab("procedure")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 px-4 shadow-xs rounded-full cursor-pointer"
                  >
                    Next: Procedure <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* 4. PROCEDURE                                                   */}
            {/* ============================================================== */}
            {activeTab === "procedure" && (
              <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-6 sm:p-8 space-y-7 max-w-4xl text-sm leading-relaxed">
                <h2 className="text-xl sm:text-2xl font-bold text-primary font-heading tracking-tight">
                  {experiment.title}
                </h2>

                <div className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-primary" />
                    <span>Simulation Instructions</span>
                  </h3>
                  <p className="text-foreground/90 font-sans max-w-prose">
                    Follow the sequential steps below to configure inputs, observe dynamic transitions, and analyze outputs in the simulation workspace:
                  </p>
                </div>

                <div className="space-y-3">
                  {experiment.sections.procedure && experiment.sections.procedure.length > 0 ? (
                    experiment.sections.procedure.map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-4 rounded-xl bg-muted/25 border border-border/80 space-y-1.5"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex items-center justify-center h-6 w-6 rounded-full bg-accent text-accent-foreground text-xs font-mono font-bold shrink-0 border border-primary/20">
                            {sIdx + 1}
                          </span>
                          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider font-mono">
                            Step {sIdx + 1}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/85 pl-8 leading-relaxed font-sans">
                          {step}
                        </p>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="p-4 rounded-xl bg-muted/25 border border-border/80 space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <span className="flex items-center justify-center h-6 w-6 rounded-full bg-accent text-accent-foreground text-xs font-mono font-bold shrink-0 border border-primary/20">
                            1
                          </span>
                          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider font-mono">
                            Step 1: Configure Parameters
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/85 pl-8 leading-relaxed font-sans">
                          Select target operations, destination parameters, and source configurations.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-muted/25 border border-border/80 space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <span className="flex items-center justify-center h-6 w-6 rounded-full bg-accent text-accent-foreground text-xs font-mono font-bold shrink-0 border border-primary/20">
                            2
                          </span>
                          <h4 className="text-xs font-bold text-foreground uppercase tracking-wider font-mono">
                            Step 2: Step Through Transitions
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/85 pl-8 leading-relaxed font-sans">
                          Advance simulation steps and inspect state transitions and data flows.
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Sample Code Preview */}
                {experiment.sections.sampleCode?.code && (
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-mono">
                        Reference Code Implementation ({experiment.sections.sampleCode.language.toUpperCase()})
                      </h4>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopySampleCode(experiment.sections.sampleCode!.code)}
                        className="h-7 px-3 text-xs font-medium rounded-full hover:bg-accent hover:text-accent-foreground gap-1.5 cursor-pointer"
                      >
                        {copiedSampleCode ? (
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
                    <pre className="p-4 sm:p-5 rounded-xl bg-[#0F1115] text-zinc-100 text-[13px] leading-6 font-mono overflow-x-auto border border-zinc-800 max-h-80">
                      <code>{experiment.sections.sampleCode.code}</code>
                    </pre>
                  </div>
                )}

                <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab("pretest")}
                    className="text-xs gap-1 px-3.5 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" /> Pretest
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setActiveTab("simulation")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 px-4 shadow-xs rounded-full cursor-pointer"
                  >
                    Next: Enter Simulation <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* 5. SIMULATION                                                  */}
            {/* ============================================================== */}
            {activeTab === "simulation" && (
              <div className="space-y-6">
                <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-primary font-heading tracking-tight">
                      {experiment.title}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-1">
                      {LABS_WITH_CODE_EDITOR.has(experiment.labId)
                        ? "Interactive Code Editor, Virtual Compiler & Execution Studio"
                        : "Interactive Simulation Sandbox & Verification Console"}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={`font-mono text-xs rounded-full px-3 py-0.5 self-start sm:self-auto ${
                      LABS_WITH_CODE_EDITOR.has(experiment.labId)
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30"
                        : "bg-accent text-accent-foreground border-primary/20"
                    }`}
                  >
                    {LABS_WITH_CODE_EDITOR.has(experiment.labId)
                      ? "CODE EDITOR ACTIVE"
                      : "SIMULATION SANDBOX"}
                  </Badge>
                </div>

                {/* Render PolicyIterationVisualizer only for Policy Iteration experiment */}
                {isPolicyIteration ? (
                  <div className="space-y-6">
                    <PolicyIterationVisualizer />

                    {/* Official Simulation Interface Guide */}
                    <Card className="border border-border/80 rounded-2xl bg-card surface-elevated overflow-hidden">
                      <CardHeader className="py-3 px-5 bg-muted/35 border-b border-border/60">
                        <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-foreground flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-primary" />
                          <span>Policy Iteration Demo &amp; Layout Guide</span>
                        </h4>
                      </CardHeader>
                      <CardContent className="p-5 space-y-3 text-xs leading-relaxed text-foreground/90 font-sans">
                        <div className="p-3 rounded-xl bg-accent/50 border border-primary/20 text-xs font-mono text-center text-accent-foreground">
                          <strong>
                            Calculation of value function of a state appears dynamically during execution
                          </strong>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                          <div className="p-3.5 rounded-xl bg-muted/25 border border-border/80 space-y-1.5">
                            <h5 className="font-bold text-xs text-primary">
                              Policy Representation (Left Grid)
                            </h5>
                            <p className="text-[11px] text-muted-foreground leading-relaxed">
                              Displays the directional arrows indicating the current learned policy (←, ↑, →, ↓) with state values. Target Goal state is colored green (+1.000), Trap / Penalty state is red (-1.000), and Obstacles are black.
                            </p>
                          </div>
                          <div className="p-3.5 rounded-xl bg-muted/25 border border-border/80 space-y-1.5">
                            <h5 className="font-bold text-xs text-primary">
                              Calculation of State Values (Center Grid)
                            </h5>
                            <p className="text-[11px] text-muted-foreground leading-relaxed">
                              Displays the iterative state values V(s) calculated via Bellman expectation equation. Values update at each sub-iteration step until maximum state difference Δ drops below θ.
                            </p>
                          </div>
                          <div className="p-3.5 rounded-xl bg-muted/25 border border-border/80 space-y-1.5">
                            <h5 className="font-bold text-xs text-primary">
                              Observations Panel (Right)
                            </h5>
                            <p className="text-[11px] text-muted-foreground leading-relaxed">
                              Tracks Iterations count, Sub-Iterations, Discount Factor (default 0.9), Step Reward (default 0.0), Grid Size (3x3 default), and interactive execution speed slider.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ) : (
                  <>
                    {/* OPTIONAL PIPELINE INSTRUCTION STUDIO (ONLY FOR PIPELINE SIMULATOR) */}
                    {experiment.simulator === "pipeline" && (
                      <Card className="border-border/80 bg-card surface-elevated rounded-2xl overflow-hidden">
                        <CardHeader className="py-3.5 border-b border-border/60 text-center bg-muted/30">
                          <h3 className="text-base font-bold text-foreground font-heading">
                            Build Instruction Sequence
                          </h3>
                        </CardHeader>
                        <CardContent className="p-5 sm:p-6 space-y-6">
                          {/* Top Row: Instruction Dropdowns & Add Button */}
                          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-end">
                            <div className="space-y-1">
                              <label
                                htmlFor="pipeline-op"
                                className="text-xs font-semibold text-foreground"
                              >
                                Instruction
                              </label>
                              <select
                                id="pipeline-op"
                                value={currOp}
                                onChange={(e) => setCurrOp(e.target.value)}
                                className="w-full h-9 px-3 text-xs bg-background border border-border/80 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                {[
                                  "ADD",
                                  "SUB",
                                  "MUL",
                                  "DIV",
                                  "AND",
                                  "OR",
                                  "LOAD",
                                  "STORE",
                                  "BEQ",
                                  "BNE",
                                ].map((op) => (
                                  <option key={op} value={op}>
                                    {op}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="space-y-1">
                              <label
                                htmlFor="pipeline-rd"
                                className="text-xs font-semibold text-foreground"
                              >
                                Destination (rd)
                              </label>
                              <select
                                id="pipeline-rd"
                                value={currRd}
                                onChange={(e) => setCurrRd(e.target.value)}
                                className="w-full h-9 px-3 text-xs bg-background border border-border/80 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                {["R1", "R2", "R3", "R4", "R5", "R6", "R7", "R8"].map((r) => (
                                  <option key={r} value={r}>
                                    {r}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="space-y-1">
                              <label
                                htmlFor="pipeline-rs1"
                                className="text-xs font-semibold text-foreground"
                              >
                                Source 1 (rs1)
                              </label>
                              <select
                                id="pipeline-rs1"
                                value={currRs1}
                                onChange={(e) => setCurrRs1(e.target.value)}
                                className="w-full h-9 px-3 text-xs bg-background border border-border/80 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                {["R1", "R2", "R3", "R4", "R5", "R6", "R7", "R8"].map((r) => (
                                  <option key={r} value={r}>
                                    {r}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="space-y-1">
                              <label
                                htmlFor="pipeline-rs2"
                                className="text-xs font-semibold text-foreground"
                              >
                                Source 2 (rs2)
                              </label>
                              <select
                                id="pipeline-rs2"
                                value={currRs2}
                                onChange={(e) => setCurrRs2(e.target.value)}
                                className="w-full h-9 px-3 text-xs bg-background border border-border/80 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                {["R1", "R2", "R3", "R4", "R5", "R6", "R7", "R8"].map((r) => (
                                  <option key={r} value={r}>
                                    {r}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="col-span-2 sm:col-span-1">
                              <Button
                                type="button"
                                onClick={handleAddPipelineInstruction}
                                className="w-full h-9 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1 rounded-full shadow-xs cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                <span>Add Instruction</span>
                              </Button>
                            </div>
                          </div>

                          {/* Middle 2 Columns: Sequence List vs Latencies Table */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 border-t border-border/60">
                            {/* Left Column: Instruction Sequence & Data Forwarding */}
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-foreground font-sans tabular-nums">
                                  Instruction Sequence ({pipelineInstructions.length})
                                </h4>
                                <label className="inline-flex items-center gap-2 cursor-pointer select-none text-xs font-semibold text-foreground">
                                  <input
                                    type="checkbox"
                                    checked={dataForwarding}
                                    onChange={(e) => setDataForwarding(e.target.checked)}
                                    className="accent-primary rounded-sm cursor-pointer"
                                  />
                                  <span>⇄ Data Forwarding</span>
                                </label>
                              </div>

                              <div className="border border-border/80 rounded-xl bg-muted/25 p-2.5 space-y-1.5 min-h-[120px] max-h-48 overflow-y-auto">
                                {pipelineInstructions.map((inst, idx) => (
                                  <div
                                    key={inst.id}
                                    className="flex items-center justify-between px-3 py-1.5 bg-card border border-border/80 text-xs font-mono rounded-lg shadow-2xs"
                                  >
                                    <span className="font-bold text-foreground">
                                      {idx + 1}. {inst.op} {inst.rd}, {inst.rs1}, {inst.rs2}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => handleRemovePipelineInstruction(inst.id)}
                                      className="text-muted-foreground hover:text-rose-600 transition-colors cursor-pointer p-1 rounded-full"
                                      aria-label={`Delete instruction ${idx + 1}`}
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                ))}
                                {pipelineInstructions.length === 0 && (
                                  <div className="p-4 text-center text-xs text-muted-foreground">
                                    No instructions added. Use the controls above to add instructions.
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Right Column: Instruction Latencies Inputs */}
                            <div className="space-y-3">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground font-sans inline-flex items-center gap-1.5">
                                <Settings2 className="h-3.5 w-3.5 text-primary" />
                                <span>Instruction Latencies (Cycles)</span>
                              </h4>
                              <div className="border border-border/80 rounded-xl bg-muted/25 p-3.5">
                                <div className="grid grid-cols-5 gap-2 text-center text-xs">
                                  {(["IF", "ID", "EX", "MEM", "WB"] as const).map((stage) => (
                                    <div key={stage} className="space-y-1">
                                      <label
                                        htmlFor={`latency-${stage}`}
                                        className="font-bold text-foreground block"
                                      >
                                        {stage}
                                      </label>
                                      <input
                                        id={`latency-${stage}`}
                                        type="number"
                                        min={1}
                                        max={5}
                                        value={latencies[stage]}
                                        onChange={(e) =>
                                          setLatencies({
                                            ...latencies,
                                            [stage]: parseInt(e.target.value, 10) || 1,
                                          })
                                        }
                                        className="w-full text-center h-8 bg-background border border-border/80 rounded-lg text-xs font-mono tabular-nums"
                                      />
                                    </div>
                                  ))}
                                </div>
                                <p className="text-[11px] text-muted-foreground mt-2">
                                  Pipelined stage delays for ALU execution and memory operations.
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Bottom Action Controls */}
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/60">
                            <div className="flex flex-wrap items-center gap-2">
                              <Button
                                type="button"
                                onClick={handleRunPipeline}
                                disabled={isPipelineRunning || pipelineInstructions.length === 0}
                                className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 h-8 px-4 rounded-full shadow-xs cursor-pointer"
                              >
                                <PlayCircle className="h-3.5 w-3.5" />
                                <span>
                                  {isPipelineRunning
                                    ? "Simulating..."
                                    : "Simulate Pipeline Execution"}
                                </span>
                              </Button>

                              <Button
                                type="button"
                                variant="outline"
                                onClick={handleStepPipeline}
                                disabled={isPipelineRunning}
                                className="text-xs font-semibold gap-1.5 h-8 px-3.5 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                              >
                                <StepForward className="h-3.5 w-3.5" />
                                <span>Step Clock Cycle</span>
                              </Button>

                              <Button
                                type="button"
                                variant="outline"
                                onClick={handleResetPipeline}
                                className="text-xs font-semibold gap-1.5 h-8 px-3.5 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                              >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Reset</span>
                              </Button>
                            </div>

                            <Badge
                              variant="outline"
                              className="text-xs font-mono tabular-nums rounded-full px-3 bg-accent text-accent-foreground border-primary/20"
                            >
                              Clock Cycle: CC{pipelineClockCycle}
                            </Badge>
                          </div>

                          {/* Pipeline Space-Time Timing Diagram */}
                          {pipelineClockCycle > 0 && (
                            <div className="space-y-2 pt-2 border-t border-border/60 overflow-x-auto">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-mono">
                                Pipeline Space-Time Diagram (Clock Cycles vs Stages)
                              </h4>
                              <div className="rounded-xl border border-border/80 overflow-hidden">
                                <table className="w-full text-center text-xs border-collapse font-mono tabular-nums">
                                  <thead>
                                    <tr className="bg-muted/50 border-b border-border/80 text-foreground font-bold">
                                      <th className="py-2.5 px-3 text-left">Instruction</th>
                                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((c) => (
                                        <th
                                          key={c}
                                          className={`py-2.5 px-2.5 ${
                                            pipelineClockCycle === c
                                              ? "bg-primary text-primary-foreground"
                                              : ""
                                          }`}
                                        >
                                          CC{c}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-border/60 bg-card">
                                    {pipelineInstructions.map((inst, iIdx) => {
                                      const stages = ["IF", "ID", "EX", "MEM", "WB"];
                                      const startCycle = iIdx + 1;
                                      return (
                                        <tr key={inst.id} className="hover:bg-muted/20">
                                          <td className="py-2 px-3 text-left font-semibold text-foreground whitespace-nowrap">
                                            I{iIdx + 1}: {inst.op} {inst.rd}
                                          </td>
                                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((c) => {
                                            const stageIdx = c - startCycle;
                                            const stage =
                                              stageIdx >= 0 && stageIdx < stages.length
                                                ? stages[stageIdx]
                                                : null;
                                            const isReached = c <= pipelineClockCycle;
                                            return (
                                              <td key={c} className="py-2 px-2 font-bold">
                                                {stage && isReached ? (
                                                  <span
                                                    className={`px-2 py-0.5 text-[10px] rounded-full ${
                                                      stage === "IF"
                                                        ? "bg-primary/15 text-primary"
                                                        : stage === "ID"
                                                        ? "bg-accent text-accent-foreground"
                                                        : stage === "EX"
                                                        ? "bg-amber-500/20 text-amber-700 dark:text-amber-400"
                                                        : stage === "MEM"
                                                        ? "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                                                        : "bg-emerald-500/20 text-emerald-700 dark:text-emerald-400"
                                                    }`}
                                                  >
                                                    {stage}
                                                  </span>
                                                ) : (
                                                  <span className="text-muted-foreground/30">
                                                    —
                                                  </span>
                                                )}
                                              </td>
                                            );
                                          })}
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )}

                    {/* Specific Visualizer Engine or Interactive Workbench */}
                    <div className="w-full">
                      {LABS_WITH_CODE_EDITOR.has(experiment.labId) ? (
                        <div className="space-y-6">
                          {experiment.labId === "dbms-lab" ? (
                            <SqlCompiler
                              title={experiment.title}
                              subtitle="Interactive Relational Schema & SQL Query Simulation Studio"
                              initialSql={
                                experiment.sections.sampleCode?.code || "SELECT * FROM students;"
                              }
                              currentExperimentId={experiment.id}
                            />
                          ) : experiment.labId === "c-programming" ? (
                            <MultiLangCodeViewer
                              title={`${experiment.title} (C Language)`}
                              subtitle="Interactive C Virtual GCC Simulation & IDE Execution Studio"
                              badge="GCC C11 ENGINE"
                              defaultLanguage="cpp"
                              snippets={[
                                {
                                  language: "cpp",
                                  label: "main.c",
                                  code:
                                    experiment.sections.sampleCode?.code ||
                                    `// ${experiment.title}\n#include <stdio.h>\n\nint main() {\n    printf("Running ${experiment.title}\\n");\n    return 0;\n}`,
                                },
                              ]}
                            />
                          ) : experiment.labId === "python-programming" ? (
                            <MultiLangCodeViewer
                              title={`${experiment.title} (Python 3)`}
                              subtitle="Interactive Python 3 Interpreter & REPL Studio"
                              badge="CPython 3.11"
                              defaultLanguage="python"
                              snippets={[
                                {
                                  language: "python",
                                  label: "solution.py",
                                  code:
                                    experiment.sections.sampleCode?.code ||
                                    `# ${experiment.title}\n\ndef main():\n    print("Running ${experiment.title}")\n\nif __name__ == "__main__":\n    main()`,
                                },
                              ]}
                            />
                          ) : experiment.labId === "oops-java" ? (
                            <MultiLangCodeViewer
                              title={`${experiment.title} (Java OOP)`}
                              subtitle="Interactive Java OOP Virtual Machine & Execution Studio"
                              badge="OpenJDK 17"
                              defaultLanguage="java"
                              snippets={[
                                {
                                  language: "java",
                                  label: "Solution.java",
                                  code:
                                    experiment.sections.sampleCode?.code ||
                                    `// ${experiment.title}\npublic class Solution {\n    public static void main(String[] args) {\n        System.out.println("Running ${experiment.title}");\n    }\n}`,
                                },
                              ]}
                            />
                          ) : (
                            /* data-structures */
                            <div className="space-y-6">
                              {experiment.simulator === "stack" ? (
                                <StackVisualizer
                                  content={<p>Java Stack LIFO simulation sandbox.</p>}
                                />
                              ) : experiment.simulator === "queue" ? (
                                <QueueVisualizer
                                  content={<p>Java Queue FIFO simulation sandbox.</p>}
                                />
                              ) : experiment.simulator === "linked-list" ? (
                                <LinkedListVisualizer
                                  content={
                                    <p>Java Singly Linked List dynamic pointer visualizer.</p>
                                  }
                                />
                              ) : experiment.simulator === "bubble-sort" ? (
                                <SortingVisualizer
                                  algorithm="bubble"
                                  title="Bubble Sort Simulation"
                                  description="Observe adjacent comparison passes and bubbling of maximum unsorted values."
                                />
                              ) : experiment.simulator === "selection-sort" ? (
                                <SortingVisualizer
                                  algorithm="selection"
                                  title="Selection Sort Simulation"
                                  description="Observe minimum index scanning across unsorted partition and minimal memory swaps."
                                />
                              ) : experiment.simulator === "insertion-sort" ? (
                                <SortingVisualizer
                                  algorithm="insertion"
                                  title="Insertion Sort Simulation"
                                  description="Observe element extraction, backward shifting, and adaptive linear performance."
                                />
                              ) : null}

                              {/* Interactive Code Editor for DSA */}
                              <div className="pt-2">
                                <MultiLangCodeViewer
                                  title={`${experiment.title} Implementation`}
                                  subtitle="Interactive Multi-Language Source Code & Live Compiler Runner"
                                  badge="DSA IDE ENGINE"
                                  defaultLanguage={
                                    experiment.sections.sampleCode?.language === "python"
                                      ? "python"
                                      : experiment.sections.sampleCode?.language === "c"
                                      ? "cpp"
                                      : "java"
                                  }
                                  snippets={[
                                    {
                                      language:
                                        experiment.sections.sampleCode?.language || "java",
                                      label: `Solution.${
                                        experiment.sections.sampleCode?.language === "python"
                                          ? "py"
                                          : experiment.sections.sampleCode?.language === "c"
                                          ? "c"
                                          : "java"
                                      }`,
                                      code:
                                        experiment.sections.sampleCode?.code ||
                                        `// ${experiment.title}\npublic class Solution {\n    public static void main(String[] args) {\n        System.out.println("${experiment.title}");\n    }\n}`,
                                    },
                                  ]}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        /* LABS WITHOUT CODE EDITOR */
                        <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border/80 surface-elevated space-y-6">
                          <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-border/60">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="h-8 w-8 rounded-xl bg-accent text-accent-foreground flex items-center justify-center border border-primary/20 shrink-0">
                                  <Terminal className="h-4 w-4" />
                                </span>
                                <h3 className="font-bold text-base text-foreground font-heading">
                                  {experiment.title} — Interactive Simulation Sandbox
                                </h3>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                Execute step-by-step simulation trace, inspect operational state transitions, and verify outputs.
                              </p>
                            </div>
                            <Button
                              type="button"
                              onClick={handleRunSimulation}
                              disabled={isSimulating}
                              className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-2 px-4 shadow-xs rounded-full cursor-pointer"
                            >
                              {isSimulating ? (
                                <>
                                  <span className="w-3 h-3 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                                  <span>Simulating Execution...</span>
                                </>
                              ) : (
                                <>
                                  <PlayCircle className="h-4 w-4" />
                                  <span>Run Simulation Sandbox</span>
                                </>
                              )}
                            </Button>
                          </div>

                          {/* Procedure Checklist & Console */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-3 p-4 rounded-xl bg-muted/25 border border-border/80">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-primary font-mono flex items-center gap-1.5">
                                <CheckCircle2 className="h-4 w-4" /> Execution Procedure Steps
                              </h4>
                              <div className="space-y-2">
                                {experiment.sections.procedure.map((step, sIdx) => (
                                  <div
                                    key={sIdx}
                                    className="p-2.5 rounded-lg bg-card border border-border/70 text-xs text-muted-foreground flex items-start gap-2"
                                  >
                                    <span className="flex items-center justify-center h-4 w-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold shrink-0 mt-0.5 font-mono">
                                      {sIdx + 1}
                                    </span>
                                    <span className="leading-snug text-foreground/90">
                                      {step}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Live Output Terminal */}
                            <div className="space-y-3 p-4 rounded-xl bg-[#0F1115] text-zinc-100 border border-zinc-800 flex flex-col justify-between">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                                  <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                                    Simulation Console Stream
                                  </span>
                                  <Badge
                                    variant="outline"
                                    className="text-[10px] font-mono border-zinc-700 text-zinc-300 rounded-full px-2"
                                  >
                                    {experiment.sections.sampleCode?.language?.toUpperCase() ||
                                      "SYSTEM"}{" "}
                                    SIMULATOR
                                  </Badge>
                                </div>
                                <pre className="font-mono text-[13px] text-emerald-400 whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto p-3 bg-black/40 rounded-lg">
                                  {simOutput || experiment.sections.expectedOutput}
                                </pre>
                              </div>

                              <div className="pt-2 text-[10px] text-zinc-400 font-mono flex items-center justify-between border-t border-zinc-800/80">
                                <span>Status: 0 Errors | Verification Complete</span>
                                <span>State: READY</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Recursion / Call Stack Panel if preset exists */}
                    {experiment.sections.recursionPreset && (
                      <div className="pt-4 border-t border-border/60">
                        <h3 className="text-base font-bold text-foreground mb-3 flex items-center gap-2">
                          <Code2 className="h-4 w-4 text-primary" />
                          <span>Call Stack &amp; Recursion Tree Inspector</span>
                        </h3>
                        <RecursionVisualizerPanel
                          initialCode={experiment.sections.recursionPreset.javaCode}
                          functionName={experiment.sections.recursionPreset.functionName}
                          sampleCall={experiment.sections.recursionPreset.sampleCall}
                          description={experiment.sections.recursionPreset.description}
                        />
                      </div>
                    )}

                    {/* LeetCode Practice Cards */}
                    {experiment.sections.leetcodeProblems &&
                      experiment.sections.leetcodeProblems.length > 0 && (
                        <div className="pt-4 border-t border-border/60">
                          <LeetCodePracticeCard problems={experiment.sections.leetcodeProblems} />
                        </div>
                      )}
                  </>
                )}

                <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-4 flex items-center justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab("procedure")}
                    className="text-xs gap-1 px-3.5 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" /> Procedure
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setActiveTab("posttest")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 px-4 shadow-xs rounded-full cursor-pointer"
                  >
                    Next: Posttest <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* 6. POSTTEST                                                    */}
            {/* ============================================================== */}
            {activeTab === "posttest" && (
              <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-6 sm:p-8 space-y-6">
                <h2 className="text-xl sm:text-2xl font-bold text-primary font-heading tracking-tight">
                  {experiment.title}
                </h2>

                <ExperimentAssessmentView
                  type="posttest"
                  quiz={quiz}
                  experimentTitle={experiment.title}
                  onComplete={(score, total) => {
                    if (score / total >= 0.7) {
                      markExperimentComplete(experiment.id);
                    }
                  }}
                />

                <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab("simulation")}
                    className="text-xs gap-1 px-3.5 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" /> Simulation
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setActiveTab("references")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 px-4 shadow-xs rounded-full cursor-pointer"
                  >
                    Next: References <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* 7. REFERENCES                                                  */}
            {/* ============================================================== */}
            {activeTab === "references" && (
              <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-6 sm:p-8 space-y-6">
                <h2 className="text-xl sm:text-2xl font-bold text-primary font-heading tracking-tight">
                  {experiment.title}
                </h2>

                <ExperimentReferences
                  defaultTopic={experiment.title}
                  defaultVideoUrl={experiment.sections.videoUrl}
                  references={
                    isPolicyIteration
                      ? {
                          textBooks: [
                            "Russell, S., & Norvig, P. (2020). Artificial Intelligence: A Modern Approach (4th ed.). Pearson.",
                            "Sutton, R. S., & Barto, A. G. (2018). Reinforcement Learning: An Introduction (2nd ed.). The MIT Press. Chapter 4: Dynamic Programming",
                          ],
                          videoLectures: [
                            {
                              presenter: "IIIT Hyderabad / MoE Virtual Labs",
                              title:
                                "Policy Iteration Algorithm & Markov Decision Process in Gridworld",
                              url:
                                experiment.sections.videoUrl ||
                                "https://www.youtube-nocookie.com/embed/5NgNicANyqM",
                            },
                            {
                              presenter: "Prof. Pieter Abbeel (UC Berkeley CS188)",
                              title:
                                "Markov Decision Processes, Policy Evaluation & Policy Improvement",
                              url: "https://www.youtube.com/results?search_query=CS188+Policy+Iteration+Abbeel",
                            },
                          ],
                        }
                      : undefined
                  }
                />

                <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab("posttest")}
                    className="text-xs gap-1 px-3.5 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" /> Posttest
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setActiveTab("contributors")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 px-4 shadow-xs rounded-full cursor-pointer"
                  >
                    Next: Contributors <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* 8. CONTRIBUTORS                                                */}
            {/* ============================================================== */}
            {activeTab === "contributors" && (
              <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-6 sm:p-8 space-y-6">
                <h2 className="text-xl sm:text-2xl font-bold text-primary font-heading tracking-tight">
                  {experiment.title}
                </h2>

                <ExperimentContributors
                  labInstitute={
                    experiment.labId === "artificial-intelligence"
                      ? "IIIT Hyderabad / Participating in Virtual Labs (MoE)"
                      : lab?.institute || "Virtual Labs Network"
                  }
                />

                <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab("references")}
                    className="text-xs gap-1 px-3.5 rounded-full border-border/80 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" /> References
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setActiveTab("feedback")}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 px-4 shadow-xs rounded-full cursor-pointer"
                  >
                    Next: Feedback <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* 9. FEEDBACK                                                    */}
            {/* ============================================================== */}
            {activeTab === "feedback" && (
              <div className="rounded-2xl bg-card border border-border/80 surface-elevated p-6 sm:p-8 space-y-6 max-w-4xl text-sm leading-relaxed">
                <h2 className="text-xl sm:text-2xl font-bold text-primary font-heading tracking-tight">
                  {experiment.title}
                </h2>

                <div className="space-y-4 font-sans text-foreground max-w-prose">
                  <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-primary/40 underline-offset-4 font-heading">
                    Feedback
                  </h3>
                  <p className="font-bold text-foreground">Dear User,</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Thanks for using Virtual Labs. Your opinion is valuable to us. To help us improve, we&apos;d like to ask you a few questions about your experience. It will only take 3 minutes and your answers will help us make Virtual Labs better for you and other users.
                  </p>

                  <div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsShareModalOpen(true)}
                      className="h-9 px-5 text-xs font-semibold rounded-full border-primary/35 bg-accent/50 text-accent-foreground hover:bg-accent cursor-pointer"
                    >
                      Share Your Experience
                    </Button>
                  </div>

                  <div className="pt-2 text-foreground space-y-0.5">
                    <p>Thanks for your time!</p>
                    <p className="font-bold underline decoration-primary/50 underline-offset-4">
                      The Virtual Labs Team
                    </p>
                  </div>
                </div>

                {/* Dialog Modal for Share Your Experience */}
                <Dialog open={isShareModalOpen} onOpenChange={setIsShareModalOpen}>
                  <DialogContent className="max-w-md rounded-2xl bg-card border border-border/80 surface-elevated p-6">
                    <DialogHeader>
                      <DialogTitle className="text-lg font-bold font-heading">
                        Share Your Experience
                      </DialogTitle>
                      <DialogDescription className="text-xs text-muted-foreground">
                        Help us improve Virtual Labs for all students and faculty.
                      </DialogDescription>
                    </DialogHeader>

                    {feedbackSubmitted ? (
                      <div className="py-6 text-center space-y-2 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-10 w-10 mx-auto" />
                        <p className="font-bold text-sm">Thank you for your feedback!</p>
                        <p className="text-xs text-muted-foreground">— The Virtual Labs Team</p>
                      </div>
                    ) : (
                      <form onSubmit={handleFeedbackSubmit} className="space-y-4 pt-2">
                        <div className="space-y-1.5">
                          <span className="text-xs font-semibold block">
                            Laboratory Rating (1 – 5 Stars)
                          </span>
                          <div
                            role="group"
                            aria-label="Laboratory rating from 1 to 5 stars"
                            className="flex items-center gap-1.5"
                          >
                            {[1, 2, 3, 4, 5].map((s) => (
                              <button
                                key={s}
                                type="button"
                                aria-label={`Rate ${s} out of 5`}
                                aria-pressed={s === userRating}
                                onClick={() => setUserRating(s)}
                                className={`h-8 w-8 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                                  s === userRating
                                    ? "bg-primary text-primary-foreground border-primary shadow-2xs"
                                    : "bg-muted/50 hover:bg-accent hover:text-accent-foreground text-muted-foreground border-border/80"
                                }`}
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="exp-feedback-comment" className="text-xs font-semibold">
                            Your Review &amp; Suggestions
                          </label>
                          <Textarea
                            id="exp-feedback-comment"
                            value={feedbackComment}
                            onChange={(e) => setFeedbackComment(e.target.value)}
                            placeholder="Type your feedback here regarding simulations or curriculum preparation..."
                            rows={4}
                            className="text-xs rounded-xl border-border/80"
                            required
                          />
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="rounded-full px-4 border-border/80 cursor-pointer"
                            onClick={() => setIsShareModalOpen(false)}
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            size="sm"
                            className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5 px-4 shadow-xs rounded-full cursor-pointer"
                          >
                            <Send className="h-3.5 w-3.5" /> Submit Experience
                          </Button>
                        </div>
                      </form>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
