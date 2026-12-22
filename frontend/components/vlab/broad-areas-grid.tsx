"use client";

import React from "react";
import Link from "next/link";
import { LABS_DATA } from "@/data/labs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Code2,
  BrainCircuit,
  Database,
  Network,
  ArrowRight,
  Layers,
  Cpu,
  Bot,
  BarChart3,
  Cloud,
  Server,
  Terminal,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Code2,
  BrainCircuit,
  Database,
  Network,
  Cpu,
  Bot,
  BarChart3,
  Cloud,
  Server,
  Terminal,
};

export function BroadAreasGrid() {
  return (
    <section className="py-16 bg-muted/20 border-b border-border/60">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge
            variant="outline"
            className="mb-2.5 text-xs uppercase tracking-wider bg-primary/10 text-primary border-primary/20 font-mono rounded-md"
          >
            Curriculum Core Domains
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground font-heading">
            Department Laboratories Catalogue
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
            Explore our {LABS_DATA.length} core engineering virtual laboratories with simulation
            sandboxes, Java/Python/C code traces, and structured problem assessments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {LABS_DATA.map((lab) => {
            const Icon = ICON_MAP[lab.iconName] || Code2;

            return (
              <Card
                key={lab.id}
                className="h-full border border-border bg-card hover:border-primary/50 transition-colors shadow-xs flex flex-col justify-between group rounded-lg"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide">
                        <span>{lab.shortTitle}</span>
                        <span className="w-1 h-1 rounded-full bg-primary/50" />
                        <span className="font-mono text-[11px] font-bold">{lab.code}</span>
                      </div>
                    </div>
                  </div>

                  <CardTitle className="text-lg font-bold mt-3 group-hover:text-primary transition-colors font-heading">
                    {lab.name}
                  </CardTitle>
                  <div className="text-[11px] text-muted-foreground font-mono">
                    {lab.semester} • {lab.department}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                  <CardDescription className="text-xs leading-relaxed line-clamp-3">
                    {lab.shortDesc}
                  </CardDescription>

                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {lab.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-muted/60 text-[10px] text-muted-foreground border border-border/60 font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-muted/60 border border-border/60 text-xs font-medium text-muted-foreground">
                        <Layers className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span>
                          <strong className="font-bold text-foreground">{lab.experimentsCount}</strong>{" "}
                          Experiments
                        </span>
                      </div>

                      <Button
                        asChild
                        size="sm"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs gap-1.5 font-semibold rounded-lg transition-colors"
                      >
                        <Link href={`/labs/${lab.id}`} prefetch={true}>
                          <span>Enter Laboratory</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
