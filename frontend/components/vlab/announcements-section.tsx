"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BellRing, ExternalLink, Calendar, Compass } from "lucide-react";
import Link from "next/link";

const ANNOUNCEMENTS = [
  {
    id: "ann-1",
    title: "Expression of Interest (EoI) 2026 for Virtual Labs Nodal Center",
    date: "Aug 24, 2026",
    isNew: true,
    desc: "Department student registrations open for the annual Algorithmic Problem Solving & Simulation Hackathon.",
    link: "/labs",
  },
  {
    id: "ann-2",
    title: "New Data Structures Interactive Lab Modules Released",
    date: "Aug 18, 2026",
    isNew: true,
    desc: "Added interactive simulators for Circular Queues, AVL Tree balancing rotations, and Dijkstra shortest-path algorithms.",
    link: "/labs/data-structures",
  },
  {
    id: "ann-3",
    title: "Faculty Workshop on Simulation-Based Pedagogy",
    date: "Aug 10, 2026",
    isNew: false,
    desc: "Curriculum alignment guide and NMEICT ICT-initiative documentation on digital virtual laboratories available for student reference.",
    link: "/courses",
  },
];

export function AnnouncementsSection() {
  return (
    <section className="py-14 border-b border-border/60">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left Column: Announcements list */}
          <Card className="border border-border bg-card rounded-lg flex flex-col justify-between shadow-xs">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-lg sm:text-xl font-bold font-heading flex items-center gap-2 text-foreground">
                  <BellRing className="h-5 w-5 text-primary shrink-0" />
                  <span>Announcements &amp; Circulars</span>
                </CardTitle>
                <Badge variant="outline" className="text-xs text-primary border-primary/30 rounded-md">
                  Latest Updates
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3.5 divide-y divide-border/60">
                {ANNOUNCEMENTS.map((item) => (
                  <div key={item.id} className="pt-3.5 first:pt-0 space-y-1.5 group">
                    <div className="flex items-center gap-2">
                      {item.isNew && (
                        <span className="px-1.5 py-0.5 rounded bg-orange-500/10 text-[#ea580c] dark:text-[#f97316] text-[10px] font-bold uppercase tracking-wider border border-orange-500/20">
                          NEW
                        </span>
                      )}
                      <span className="text-[11px] text-muted-foreground flex items-center gap-1 font-mono">
                        <Calendar className="h-3 w-3" /> {item.date}
                      </span>
                    </div>

                    <Link
                      href={item.link}
                      className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{item.title}</span>
                      <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </Link>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border/60 text-xs text-muted-foreground">
                <span>
                  * ICT initiatives under the Ministry of Education &amp; National Mission on Education through ICT.
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Right Column: Platform Quick Start Guide */}
          <Card className="border border-border bg-card rounded-lg flex flex-col overflow-hidden shadow-xs">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg sm:text-xl font-bold font-heading flex items-center gap-2 text-foreground">
                <Compass className="h-5 w-5 text-primary shrink-0" />
                <span>Virtual Labs Orientation &amp; Features</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="grid grid-cols-1 gap-3 p-4 rounded-lg bg-muted/30 border border-border/60">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground font-heading">
                      Explore Department Labs
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      Browse Data Structures, Operating Systems, Computer Networks, and AI/ML modules.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-3 border-t border-border/60">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground font-heading">
                      Interactive Simulators
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      Step through algorithm execution with real-time stack tracing and tree visualizers.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-3 border-t border-border/60">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-foreground font-heading">
                      Practice &amp; Master
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      Solve curated problem sets with live asymptotic complexity analysis.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-muted/40 border border-border/60 text-xs text-muted-foreground leading-relaxed">
                <strong className="text-foreground font-semibold">How to use: </strong>
                Browse our department lab catalogue, select any experiment to study the theory &amp;
                step-by-step procedures, and launch the interactive simulation sandbox.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
