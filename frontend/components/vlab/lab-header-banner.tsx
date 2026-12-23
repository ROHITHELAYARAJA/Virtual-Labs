"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, CheckCircle2 } from "lucide-react";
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
    <div className="w-full border-b border-border bg-background py-2.5 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2.5">
        {/* Quiet Monochrome Breadcrumb */}
        <nav
          aria-label="Laboratory Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground min-w-0"
        >
          <Link
            href="/labs"
            className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            Labs
          </Link>

          {labName && (
            <>
              <span aria-hidden="true" className="text-muted-foreground/50 shrink-0">
                /
              </span>
              {labId && experimentTitle ? (
                <Link
                  href={`/labs/${labId}`}
                  className="text-muted-foreground hover:text-foreground transition-colors truncate max-w-[180px] sm:max-w-[260px]"
                >
                  {labName}
                </Link>
              ) : (
                <span className="text-foreground font-medium truncate max-w-[220px] sm:max-w-[420px]">
                  {labName}
                </span>
              )}
            </>
          )}

          {experimentTitle && (
            <>
              <span aria-hidden="true" className="text-muted-foreground/50 shrink-0 hidden sm:inline">
                /
              </span>
              <span className="text-foreground font-medium truncate max-w-[240px] hidden sm:inline">
                {experimentTitle}
              </span>
            </>
          )}
        </nav>

        {/* Plain Bordered Monochrome Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsRateModalOpen(true)}
            className="h-7 px-2.5 rounded-md text-xs font-medium bg-background border-border text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors cursor-pointer"
          >
            Rate
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsBugModalOpen(true)}
            className="h-7 px-2.5 rounded-md text-xs font-medium bg-background border-border text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors cursor-pointer"
          >
            Report
          </Button>
        </div>
      </div>

      {/* Rate Lab Modal */}
      <Dialog open={isRateModalOpen} onOpenChange={setIsRateModalOpen}>
        <DialogContent className="max-w-md rounded-md p-6 border-border bg-background">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold font-heading text-foreground">
              Rate This Laboratory Experience
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Your feedback helps our department improve interactive simulations and lab manuals.
            </DialogDescription>
          </DialogHeader>

          {rateSuccess ? (
            <div className="py-6 text-center space-y-2 text-foreground">
              <CheckCircle2 className="h-8 w-8 mx-auto text-foreground" />
              <p className="font-medium text-sm">Thank you for rating Virtual Labs.</p>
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
                      className={`h-6 w-6 ${
                        s <= rating ? "fill-foreground text-foreground" : "text-muted-foreground/30"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-foreground">
                  Your Review &amp; Suggestions
                </Label>
                <Textarea
                  placeholder="What did you learn? How can we make the simulation smoother?"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  className="text-xs min-h-[90px] rounded-md border-border"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-md px-3.5 text-xs border-border cursor-pointer"
                  onClick={() => setIsRateModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-[#0A0A0A] text-white hover:bg-[#0A0A0A]/90 dark:bg-foreground dark:text-background dark:hover:bg-foreground/90 rounded-md px-3.5 text-xs cursor-pointer"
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
        <DialogContent className="max-w-md rounded-md p-6 border-border bg-background">
          <DialogHeader>
            <DialogTitle className="text-base font-semibold font-heading text-foreground">
              Report a Simulation or Content Issue
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Help our development team fix issues in this experiment.
            </DialogDescription>
          </DialogHeader>

          {bugSuccess ? (
            <div className="py-6 text-center space-y-2 text-foreground">
              <CheckCircle2 className="h-8 w-8 mx-auto text-foreground" />
              <p className="font-medium text-sm">
                Issue logged. Our developer team has been notified.
              </p>
            </div>
          ) : (
            <form onSubmit={handleBugSubmit} className="space-y-3.5 pt-2">
              <div className="space-y-1">
                <Label className="text-xs font-medium text-foreground">Issue Title</Label>
                <Input
                  placeholder="e.g., Step visualizer stall or broken diagram"
                  value={bugReport.title}
                  onChange={(e) => setBugReport({ ...bugReport, title: e.target.value })}
                  required
                  className="text-xs h-9 rounded-md border-border"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-medium text-foreground">
                  Your Student / Academic Email
                </Label>
                <Input
                  type="email"
                  placeholder="student@college.edu"
                  value={bugReport.email}
                  onChange={(e) => setBugReport({ ...bugReport, email: e.target.value })}
                  required
                  className="text-xs h-9 rounded-md border-border"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs font-medium text-foreground">Detailed Description</Label>
                <Textarea
                  placeholder="Describe the steps to reproduce the issue..."
                  value={bugReport.description}
                  onChange={(e) => setBugReport({ ...bugReport, description: e.target.value })}
                  required
                  className="text-xs min-h-[90px] rounded-md border-border"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-md px-3.5 text-xs border-border cursor-pointer"
                  onClick={() => setIsBugModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="sm"
                  className="bg-[#0A0A0A] text-white hover:bg-[#0A0A0A]/90 dark:bg-foreground dark:text-background dark:hover:bg-foreground/90 rounded-md px-3.5 text-xs cursor-pointer"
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
