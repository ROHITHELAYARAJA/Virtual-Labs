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
  discipline = "Artificial Intelligence & Data Science",
  labName,
  experimentTitle,
  labId,
}: LabHeaderBannerProps) {
  const [rating, setRating] = useState<number>(4);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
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

  const experimentsHref = labId ? `/labs/${labId}` : "/labs";

  return (
    <div className="w-full bg-card border-b border-border font-sans">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        {/* Contextual Breadcrumbs */}
        <nav
          aria-label="Laboratory Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground min-w-0"
        >
          <Link href="/labs" className="text-primary hover:underline transition-colors">
            {discipline}
          </Link>

          {labName && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
              {labId ? (
                <Link href={`/labs/${labId}`} className="text-primary hover:underline transition-colors">
                  {labName}
                </Link>
              ) : (
                <span className="text-foreground font-semibold">{labName}</span>
              )}
            </>
          )}

          {experimentTitle && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
              <Link
                href={experimentsHref}
                className="text-primary hover:underline transition-colors"
              >
                Experiments
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0 hidden sm:inline" />
              <span className="text-foreground font-semibold truncate max-w-[260px] hidden sm:inline">
                {experimentTitle}
              </span>
            </>
          )}
        </nav>

        {/* Contextual Actions: Star Rating, Rate Lab & Report Issue */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-0.5" title="Rate this lab / experiment">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`Rate ${star} out of 5 stars`}
                onClick={() => {
                  setRating(star);
                  setIsRateModalOpen(true);
                }}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(null)}
                className="text-amber-500 hover:text-amber-400 transition-colors p-0.5 cursor-pointer"
              >
                <Star
                  className={`h-4 w-4 ${
                    (hoverRating !== null ? star <= hoverRating : star <= rating)
                      ? "fill-amber-400 text-amber-400"
                      : "text-amber-400/30"
                  }`}
                />
              </button>
            ))}
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsRateModalOpen(true)}
            className="h-8 px-3 rounded-lg text-xs font-semibold gap-1.5 bg-background border-border hover:border-primary hover:text-primary hover:bg-accent/50 transition-colors cursor-pointer"
          >
            <Star className="h-3.5 w-3.5" />
            <span>Rate Lab</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsBugModalOpen(true)}
            className="h-8 px-3 rounded-lg text-xs font-semibold gap-1.5 bg-background border-border hover:border-primary hover:text-primary hover:bg-accent/50 transition-colors cursor-pointer"
          >
            <Bug className="h-3.5 w-3.5" />
            <span>Report Issue</span>
          </Button>
        </div>
      </div>

      {/* Rate Lab Modal */}
      <Dialog open={isRateModalOpen} onOpenChange={setIsRateModalOpen}>
        <DialogContent className="max-w-md rounded-lg p-6">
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
                  className="text-xs min-h-[90px] rounded-lg"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-lg"
                  onClick={() => setIsRateModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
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
        <DialogContent className="max-w-md rounded-lg p-6">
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
                  className="text-xs h-9 rounded-lg"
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
                  className="text-xs h-9 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-semibold">Detailed Description</Label>
                <Textarea
                  placeholder="Describe the steps to reproduce the issue..."
                  value={bugReport.description}
                  onChange={(e) => setBugReport({ ...bugReport, description: e.target.value })}
                  required
                  className="text-xs min-h-[90px] rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-lg"
                  onClick={() => setIsBugModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
                >
                  Send Issue Report
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
