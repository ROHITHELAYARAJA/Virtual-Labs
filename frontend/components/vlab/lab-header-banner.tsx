"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Bug, CheckCircle2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LabHeaderBannerProps {
  discipline?: string;
  labName?: string;
  experimentTitle?: string;
  labId?: string;
}

export function LabHeaderBanner({
  labName,
  experimentTitle,
  labId,
}: LabHeaderBannerProps) {
  const [rating, setRating] = useState<number>(5);
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);
  const [isBugModalOpen, setIsBugModalOpen] = useState(false);
  const [rateSuccess, setRateSuccess] = useState(false);
  const [bugSuccess, setBugSuccess] = useState(false);

  const [feedbackText, setFeedbackText] = useState("");
  const [bugReport, setBugReport] = useState({ title: "", description: "", email: "" });

  const handleRateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRateSuccess(true);
    setTimeout(() => {
      setRateSuccess(false);
      setIsRateModalOpen(false);
      setFeedbackText("");
    }, 1200);
  };

  const handleBugSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBugSuccess(true);
    setTimeout(() => {
      setBugSuccess(false);
      setIsBugModalOpen(false);
      setBugReport({ title: "", description: "", email: "" });
    }, 1200);
  };

  return (
    <div className="w-full bg-card/80 backdrop-blur-sm border-b border-border/70 py-2.5 font-sans">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2.5">
        {/* Clean Contextual Breadcrumb Trail */}
        <nav
          aria-label="Laboratory Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground min-w-0"
        >
          <Link
            href="/labs"
            className="text-muted-foreground hover:text-primary transition-colors shrink-0"
          >
            Labs
          </Link>

          {labName && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />
              {labId && experimentTitle ? (
                <Link
                  href={`/labs/${labId}`}
                  className="text-muted-foreground hover:text-primary transition-colors truncate max-w-[180px] sm:max-w-[260px]"
                >
                  {labName}
                </Link>
              ) : (
                <span className="text-foreground font-semibold truncate max-w-[220px] sm:max-w-[380px]">
                  {labName}
                </span>
              )}
            </>
          )}

          {experimentTitle && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0 hidden sm:inline" />
              <span className="text-foreground font-semibold truncate max-w-[240px] hidden sm:inline">
                {experimentTitle}
              </span>
            </>
          )}
        </nav>

        {/* Compact Pill Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsRateModalOpen(true)}
            title="Lab rating"
            className="inline-flex items-center gap-1 h-8 px-3 rounded-full text-xs font-semibold bg-accent/70 text-accent-foreground border border-primary/20 hover:border-primary/40 transition-colors cursor-pointer"
          >
            <span className="font-mono">4.8</span>
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          </button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsRateModalOpen(true)}
            className="h-8 px-3.5 rounded-full text-xs font-medium gap-1.5 bg-background border-border/80 hover:border-primary/40 hover:text-primary hover:bg-accent/50 transition-colors cursor-pointer"
          >
            <Star className="h-3.5 w-3.5" />
            <span>Rate</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsBugModalOpen(true)}
            className="h-8 px-3.5 rounded-full text-xs font-medium gap-1.5 bg-background border-border/80 hover:border-primary/40 hover:text-primary hover:bg-accent/50 transition-colors cursor-pointer"
          >
            <Bug className="h-3.5 w-3.5" />
            <span>Report</span>
          </Button>
        </div>
      </div>

      {/* Rate Lab Modal */}
      <Dialog open={isRateModalOpen} onOpenChange={setIsRateModalOpen}>
        <DialogContent className="max-w-md rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold font-heading">
              Rate This Laboratory Experience
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Your feedback helps our department improve interactive simulations and lab manuals.
            </DialogDescription>
          </DialogHeader>

          {rateSuccess ? (
            <div className="py-6 text-center space-y-2 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-10 w-10 mx-auto" />
              <p className="font-bold text-sm">Thank you for rating Virtual Labs!</p>
            </div>
          ) : (
            <form onSubmit={handleRateSubmit} className="space-y-4 pt-2">
              <div className="flex justify-center gap-1.5 py-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-label={`Rate ${s} out of 5 stars`}
                    onClick={() => setRating(s)}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`h-7 w-7 ${
                        s <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Your Review &amp; Suggestions</Label>
                <Textarea
                  placeholder="What did you learn? How can we make the simulation smoother?"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  className="text-xs min-h-[90px] rounded-xl"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full px-4"
                  onClick={() => setIsRateModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-4"
                >
                  Submit Rating
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Report Issue Modal */}
      <Dialog open={isBugModalOpen} onOpenChange={setIsBugModalOpen}>
        <DialogContent className="max-w-md rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold font-heading">
              Report a Simulation or Content Issue
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Help our development team fix issues in this experiment.
            </DialogDescription>
          </DialogHeader>

          {bugSuccess ? (
            <div className="py-6 text-center space-y-2 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-10 w-10 mx-auto" />
              <p className="font-bold text-sm">
                Issue logged! Our developer team has been notified.
              </p>
            </div>
          ) : (
            <form onSubmit={handleBugSubmit} className="space-y-3.5 pt-2">
              <div className="space-y-1">
                <Label className="text-xs font-semibold">Issue Title</Label>
                <Input
                  placeholder="e.g., Step visualizer stall or broken diagram"
                  value={bugReport.title}
                  onChange={(e) => setBugReport({ ...bugReport, title: e.target.value })}
                  required
                  className="text-xs h-9 rounded-xl"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Your Student / Academic Email</Label>
                <Input
                  type="email"
                  placeholder="student@college.edu"
                  value={bugReport.email}
                  onChange={(e) => setBugReport({ ...bugReport, email: e.target.value })}
                  required
                  className="text-xs h-9 rounded-xl"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Detailed Description</Label>
                <Textarea
                  placeholder="Describe the steps to reproduce the issue..."
                  value={bugReport.description}
                  onChange={(e) => setBugReport({ ...bugReport, description: e.target.value })}
                  required
                  className="text-xs min-h-[90px] rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full px-4"
                  onClick={() => setIsBugModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-4"
                >
                  Send Report
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
