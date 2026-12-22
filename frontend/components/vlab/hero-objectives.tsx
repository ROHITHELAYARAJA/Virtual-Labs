"use client";

import React from "react";
import Link from "next/link";
import { LABS_DATA } from "@/data/labs";
import { EXPERIMENTS_DATA } from "@/data/experiments";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  BrainCircuit,
  Database,
  ArrowRight,
  Layers,
  Cpu,
  BarChart3,
  Cloud,
  GraduationCap,
} from "lucide-react";

const QUICK_ACCESS_LABS = [
  {
    title: "Data Structures Design Lab",
    tag: "DSDL • AD8301",
    desc: "Interactive sorting visualizers, Java recursion call stack & structured problem sets.",
    icon: Code2,
    url: "/labs/data-structures",
  },
  {
    title: "Deep Learning Laboratory",
    tag: "DLL • AD8481",
    desc: "DNN models, CNN digit/face recognition, RNN language models, LSTM & GAN architectures.",
    icon: BrainCircuit,
    url: "/labs/ai-machine-learning",
  },
  {
    title: "Database Management Systems Lab",
    tag: "DBMSL • AD8303",
    desc: "SQL relational execution engine, BCNF normalization, B+ Tree indexing & ACID transactions.",
    icon: Database,
    url: "/labs/dbms-lab",
  },
  {
    title: "Object Oriented Programming (Java)",
    tag: "OOPL • AD8302",
    desc: "Class encapsulation, inheritance hierarchies, collections, custom exceptions & JDBC.",
    icon: Code2,
    url: "/labs/oops-java",
  },
  {
    title: "Programming in C Laboratory",
    tag: "CPL • GE3171",
    desc: "Formatted I/O, control structures, pointer dereferencing, dynamic memory & structures.",
    icon: Cpu,
    url: "/labs/c-programming",
  },
  {
    title: "Big Data Analytics Lab",
    tag: "BDAL • CS8711",
    desc: "Hadoop HDFS cluster replication, Distributed MapReduce, Apache Hive & HBase.",
    icon: BarChart3,
    url: "/labs/big-data-analytics",
  },
  {
    title: "Cloud Service Management Lab",
    tag: "CSML • CS8811",
    desc: "AWS RBAC organization, web app TCO cost modeling, telemetry & workload migration.",
    icon: Cloud,
    url: "/labs/cloud-service-management",
  },
  {
    title: "DSA Visualization Studio",
    tag: "12 CORE MODULES",
    desc: "Complete interactive DSA learning curriculum with step-by-step live simulators.",
    icon: Layers,
    url: "/dsa-visualization",
  },
];

export function HeroObjectives() {
  const stats = [
    { label: "Virtual Laboratories", value: `${LABS_DATA.length}` },
    { label: "Guided Experiments", value: `${EXPERIMENTS_DATA.length}+` },
    { label: "Curriculum Mapped", value: "Sem 1 – 5" },
    { label: "DSA Visualizers", value: "12 Modules" },
  ];

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 px-4 sm:px-6 bg-white dark:bg-zinc-950 border-b border-border">
      <div className="container max-w-7xl mx-auto space-y-12">
        {/* Institutional Header & Mission */}
        <div className="max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide">
            <GraduationCap className="h-4 w-4 shrink-0" />
            <span>V.S.B. Engineering College — Department of AI &amp; Data Science</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-foreground tracking-tight leading-[1.1] font-heading">
            Virtual Laboratory Platform for{" "}
            <span className="text-primary">Artificial Intelligence &amp; Data Science</span>
          </h1>

          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
            An autonomous curriculum-aligned virtual laboratory environment enabling students to
            simulate algorithms, execute code traces, verify Bloom&apos;s Taxonomy Course Outcomes,
            and complete practical experiments anytime without local setup.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-6 h-12 font-semibold text-sm gap-2 transition-colors"
            >
              <Link href="/labs">
                <span>Browse Laboratories</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-lg px-6 h-12 text-sm font-semibold border-border hover:border-primary hover:text-primary transition-colors gap-2"
            >
              <Link href="/dsa-visualization">
                <span>DSA Visualizer</span>
                <Layers className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* 4-Stat Institutional Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-4 sm:p-5 rounded-lg bg-muted/30 border border-border flex flex-col justify-center"
            >
              <div className="text-2xl sm:text-3xl font-black text-foreground font-heading tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground font-medium mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Quick-Access Laboratories Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Quick-Access Laboratories
            </h2>
            <Link
              href="/labs"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>View full catalogue</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_ACCESS_LABS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.url}
                  href={card.url}
                  className="p-5 rounded-lg bg-card border border-border hover:border-primary/60 transition-colors flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary border border-primary/20">
                        <Icon className="h-4 w-4" />
                      </div>
                      <Badge variant="outline" className="text-[10px] font-mono font-semibold rounded-md">
                        {card.tag}
                      </Badge>
                    </div>

                    <h3 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1 font-heading">
                      {card.title}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-muted-foreground group-hover:text-primary transition-colors">
                    <span>Enter Module</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
