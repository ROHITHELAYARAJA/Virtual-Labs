"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "One of the primary advantages associated with the utilization of Virtual Laboratory is the ability for students to engage in self-paced learning. This technology facilitates students in studying, preparing for, and conducting laboratory experiments at their own convenience.",
    author: "Dr. K. Manivannan",
    designation: "Professor & Head, Department of Artificial Intelligence & Data Science",
    institute: "V.S.B. Engineering College",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 bg-muted/20 border-b border-border/60">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <Badge
            variant="outline"
            className="px-3 py-1 text-xs uppercase tracking-wider bg-primary/10 text-primary border-primary/20 font-mono rounded-md"
          >
            Endorsements &amp; Insights
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground font-heading">
            Academic Testimonials
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            What faculty members and students say about remote laboratory learning and simulation pedagogies.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {TESTIMONIALS.map((t, idx) => (
            <Card
              key={idx}
              className="border border-border bg-card rounded-lg p-6 sm:p-10 shadow-xs"
            >
              <CardContent className="p-0 space-y-6 flex flex-col justify-between">
                <Quote className="h-8 w-8 sm:h-10 sm:w-10 text-primary shrink-0" />
                <p className="text-base sm:text-lg md:text-xl text-foreground font-medium leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-5 border-t border-border/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <div className="font-bold text-base sm:text-lg text-foreground font-heading">
                      {t.author}
                    </div>
                    <div className="text-xs sm:text-sm text-primary font-semibold mt-0.5">
                      {t.designation}
                    </div>
                    <div className="text-xs text-muted-foreground font-medium mt-0.5">
                      {t.institute}
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className="self-start sm:self-center px-3 py-1 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 text-xs font-semibold rounded-md"
                  >
                    Verified Faculty Endorsement
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
