"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { RESOURCES_DATA, ResourceItem, getResourceId, getYouTubeEmbedUrl } from "@/data/resources";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FileText,
  Search,
  BookOpen,
  Video,
  FlaskConical,
  Play,
  Layers,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

function ResourcesPageContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [selectedType, setSelectedType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [tenantResources, setTenantResources] = useState<ResourceItem[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<ResourceItem | null>(null);

  useEffect(() => {
    const paramSearch = searchParams.get("search");
    if (paramSearch !== null) {
      setSearchQuery(paramSearch);
    }
  }, [searchParams]);

  useEffect(() => {
    try {
      const dynamicItems: ResourceItem[] = [];
      const collegeSlug = "vsb";

      const rawMats = localStorage.getItem(`vlab_tenant_${collegeSlug}_materials`);
      if (rawMats) {
        const mats = JSON.parse(rawMats);
        mats.forEach((m: any) => {
          if (!RESOURCES_DATA.some((r) => r.title === m.title || r.fileUrl === m.fileUrl)) {
            dynamicItems.push({
              id: m.id || getResourceId({ subject: m.department, title: m.title }),
              subject: m.department || "Academic Material",
              title: m.title,
              unit: "All",
              type: "Lab Material",
              provider: "Official Docs",
              format: m.fileType === "pdf" ? "PDF Manual" : "Web Guide",
              fileUrl: m.fileUrl,
              description: m.description || "Faculty uploaded reference material.",
              tags: [m.category || "Study Material", m.semester || "Semester"],
            });
          }
        });
      }

      const rawMans = localStorage.getItem(`vlab_tenant_${collegeSlug}_manuals`);
      if (rawMans) {
        const mans = JSON.parse(rawMans);
        mans.forEach((m: any) => {
          if (!RESOURCES_DATA.some((r) => r.title === m.labName || r.fileUrl === m.manualUrl)) {
            dynamicItems.push({
              id: m.id || getResourceId({ subject: m.department, title: m.labName }),
              subject: `${m.labCode || "LAB"} — ${m.department || "Department"}`,
              title: m.labName,
              unit: "All",
              type: "Lab Manual",
              provider: "Virtual Labs Manual",
              format: "PDF Manual",
              fileUrl: m.manualUrl,
              description: m.description || "Official institutional laboratory manual.",
              tags: [m.labCode || "Manual", m.semester || "Semester"],
            });
          }
        });
      }

      const rawLabs = localStorage.getItem(`vlab_tenant_${collegeSlug}_custom_labs`);
      if (rawLabs) {
        const labs = JSON.parse(rawLabs);
        labs.forEach((l: any) => {
          if (!RESOURCES_DATA.some((r) => r.title === l.title || r.fileUrl === l.labUrl)) {
            dynamicItems.push({
              id: l.id,
              subject: l.domain || "Virtual Simulation",
              title: l.title,
              unit: "All",
              type: "Virtual Lab",
              provider: "Simulation Studio",
              format: "Interactive Simulator",
              fileUrl: l.labUrl,
              description: l.description || "Interactive browser simulation module.",
              difficulty: l.difficulty || "Intermediate",
              tags: [l.domain || "Simulation", l.department || "Dept"],
            });
          }
        });
      }

      const rawVids = localStorage.getItem(`vlab_tenant_${collegeSlug}_videos`);
      if (rawVids) {
        const vids = JSON.parse(rawVids);
        vids.forEach((v: any) => {
          if (!RESOURCES_DATA.some((r) => r.title === v.title || r.fileUrl === v.youtubeUrl)) {
            dynamicItems.push({
              id: v.id || getResourceId({ subject: v.topic, title: v.title }),
              subject: v.topic || "Video Tutorial",
              title: v.title,
              unit: "All",
              type: "Video Tutorial",
              provider: "YouTube Video",
              format: "Video Guide",
              fileUrl: v.youtubeUrl,
              description: `${v.department} • Walkthrough simulation tutorial.`,
              duration: v.duration || "15 mins",
              language: v.language || "Tamil",
              tags: [v.language || "Tamil", v.topic || "Tutorial"],
            });
          }
        });
      }

      setTenantResources(dynamicItems);
    } catch {}
  }, []);

  const allCombinedResources = useMemo(() => {
    return [...RESOURCES_DATA, ...tenantResources];
  }, [tenantResources]);

  const resourceTypes = [
    { key: "all", label: "All Resources", icon: Layers },
    { key: "Lab Material", label: "Lab Materials & Guides", icon: FileText },
    { key: "Lab Manual", label: "Lab Manuals", icon: BookOpen },
    { key: "Video Tutorial", label: "Video Tutorials", icon: Video },
    { key: "Virtual Lab", label: "Virtual Labs", icon: FlaskConical },
  ];

  const filteredResources = allCombinedResources.filter((res) => {
    const matchesType = selectedType === "all" || res.type === selectedType;
    const matchesSearch =
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (res.tags && res.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesType && matchesSearch;
  });

  const getProviderBadge = (provider: string) => {
    switch (provider) {
      case "Academic Curriculum":
      case "Curriculum Handbook":
      case "Official Academic Guide":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-muted text-foreground border border-border">
            Academic Curriculum
          </span>
        );
      case "Virtual Labs Manual":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-muted text-foreground border border-border">
            Virtual Labs Manual
          </span>
        );
      case "VSB Autonomous Curriculum":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-muted text-foreground border border-border">
            VSB Autonomous Curriculum
          </span>
        );
      case "YouTube Video":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-muted text-foreground border border-border">
            <Video className="h-3 w-3 text-muted-foreground" />
            <span>Video Guide</span>
          </span>
        );
      case "Simulation Studio":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-muted text-foreground border border-border">
            <FlaskConical className="h-3 w-3 text-muted-foreground" />
            <span>Interactive Simulator</span>
          </span>
        );
      case "GeeksforGeeks":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-muted text-foreground border border-border">
            Lab Reference
          </span>
        );
      case "W3Schools":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-muted text-foreground border border-border">
            Reference Guide
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-muted text-muted-foreground border border-border">
            {provider}
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1 container max-w-7xl mx-auto px-4 sm:px-6 pt-32 sm:pt-36 pb-16">
        {/* Editorial Header */}
        <header className="mb-8 pb-6 border-b border-border space-y-2.5 max-w-4xl">
          <p className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
            Curated Academic Vault
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-heading">
            Department Resource Vault
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-3xl">
            Study guides, laboratory manuals, curated video playlists, and interactive virtual laboratories.
          </p>
        </header>

        {/* Search & Underline Filter Bar */}
        <div className="mb-8 space-y-5">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by subject, topic (e.g. Stack, Semaphores, SQL Joins, A* Search, AWS, Python)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-card border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-foreground placeholder:text-muted-foreground transition-colors"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border">
            <div className="flex items-center gap-5 overflow-x-auto -mb-px">
              {resourceTypes.map((type) => {
                const IconComp = type.icon;
                const isActive = selectedType === type.key;
                return (
                  <button
                    key={type.key}
                    type="button"
                    onClick={() => setSelectedType(type.key)}
                    className={`inline-flex items-center gap-1.5 pb-2.5 pt-1 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <IconComp className="h-3.5 w-3.5" />
                    <span>{type.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-muted-foreground font-mono tabular-nums pb-2 shrink-0">
              Showing {filteredResources.length} items
            </span>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredResources.map((res, idx) => {
            const targetUrl =
              res.type === "Virtual Lab" ||
              (res.type === "Lab Manual" && res.fileUrl.startsWith("/labs/"))
                ? res.fileUrl
                : `/resources/${getResourceId(res)}`;

            return (
              <Card
                key={idx}
                className="flex flex-col h-full rounded-lg bg-card border border-border shadow-none hover:border-primary/40 transition-colors group overflow-hidden"
              >
                <CardHeader className="p-5 pb-3 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1.5 min-w-0">
                      <span className="block text-[11px] font-semibold text-primary tracking-wider uppercase font-mono truncate">
                        {res.subject}
                      </span>
                      <div className="flex items-center gap-2 pt-0.5">
                        {getProviderBadge(res.provider)}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono shrink-0 px-2 py-0.5 rounded-md border border-border bg-background text-muted-foreground">
                      {res.type}
                    </span>
                  </div>

                  <CardTitle className="text-sm sm:text-base font-bold text-foreground font-heading leading-snug line-clamp-2">
                    <Link href={targetUrl} className="hover:text-primary hover:underline underline-offset-4 transition-colors">
                      {res.title}
                    </Link>
                  </CardTitle>

                  <CardDescription className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {res.description}
                  </CardDescription>

                  {(res.duration || res.language || res.difficulty) && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] font-medium text-muted-foreground">
                      {res.language && (
                        <span className="bg-muted text-foreground border border-border px-2 py-0.5 rounded-md text-[10px] font-mono">
                          {res.language}
                        </span>
                      )}
                      {res.duration && (
                        <span className="bg-muted text-muted-foreground border border-border px-2 py-0.5 rounded-md text-[10px] font-mono tabular-nums">
                          {res.duration}
                        </span>
                      )}
                      {res.difficulty && (
                        <span className="bg-muted text-foreground border border-border px-2 py-0.5 rounded-md text-[10px] font-mono">
                          {res.difficulty}
                        </span>
                      )}
                    </div>
                  )}
                </CardHeader>

                <CardContent className="p-5 pt-0 flex-1 flex flex-col justify-end space-y-4">
                  {res.tags && res.tags.length > 0 && (
                    <div className="flex flex-wrap gap-x-2.5 gap-y-1 pt-2">
                      {res.tags.slice(0, 3).map((tag, tIdx) => (
                        <span key={tIdx} className="text-[11px] text-muted-foreground font-mono">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-3 border-t border-border flex items-center justify-end">
                    {res.type === "Virtual Lab" ? (
                      <Button
                        size="sm"
                        className="h-8 px-3.5 text-xs font-medium gap-1.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90"
                        asChild
                      >
                        <Link href={res.fileUrl}>
                          <Play className="h-3 w-3" />
                          <span>Launch Simulator</span>
                        </Link>
                      </Button>
                    ) : res.type === "Video Tutorial" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 px-3.5 text-xs font-medium gap-1.5 rounded-md border-border text-foreground hover:bg-muted cursor-pointer"
                        onClick={() => setSelectedVideo(res)}
                      >
                        <Video className="h-3.5 w-3.5" />
                        <span>Watch in App</span>
                      </Button>
                    ) : res.type === "Lab Manual" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 px-3.5 text-xs font-medium gap-1.5 rounded-md border-border text-foreground hover:bg-muted"
                        asChild
                      >
                        <Link href={targetUrl}>
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>View Manual</span>
                        </Link>
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="h-8 px-3.5 text-xs font-medium gap-1.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90"
                        asChild
                      >
                        <Link href={targetUrl}>
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Open Material</span>
                          <ArrowRight className="h-3 w-3 ml-0.5" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* In-App Video Tutorial Player Modal */}
        <Dialog open={!!selectedVideo} onOpenChange={(open) => !open && setSelectedVideo(null)}>
          <DialogContent className="max-w-4xl p-0 overflow-hidden bg-card border border-border rounded-lg shadow-xl">
            {selectedVideo && (
              <div>
                {/* Header */}
                <div className="p-4 sm:p-5 bg-muted/40 border-b border-border flex items-start justify-between gap-4">
                  <div className="space-y-1.5 pr-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md border border-border text-foreground bg-background">
                        {selectedVideo.language || "English"}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-muted text-muted-foreground border border-border">
                        {selectedVideo.subject}
                      </span>
                      {selectedVideo.duration && (
                        <span className="text-[11px] text-muted-foreground font-mono tabular-nums">
                          • {selectedVideo.duration}
                        </span>
                      )}
                    </div>
                    <DialogTitle className="text-base sm:text-lg font-bold text-foreground font-heading">
                      {selectedVideo.title}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-muted-foreground line-clamp-2">
                      {selectedVideo.description}
                    </DialogDescription>
                  </div>
                </div>

                {/* Video Player */}
                <div className="relative w-full aspect-video bg-[#0A0A0A]">
                  {selectedVideo.fileUrl && (
                    <iframe
                      src={getYouTubeEmbedUrl(selectedVideo.fileUrl)}
                      title={selectedVideo.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  )}
                </div>

                {/* Actions Footer */}
                <div className="p-4 bg-muted/40 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                    <span>
                      {selectedVideo.provider === "YouTube Video"
                        ? "Source: YouTube"
                        : `Instructor: ${selectedVideo.provider}`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 px-3.5 text-xs font-medium gap-1.5 rounded-md border-border text-foreground hover:bg-muted"
                      asChild
                    >
                      <a href={selectedVideo.fileUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Open on YouTube</span>
                      </a>
                    </Button>

                    <Button
                      size="sm"
                      className="h-8 px-3.5 text-xs font-medium gap-1.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90"
                      asChild
                    >
                      <Link
                        href={`/resources/${getResourceId(selectedVideo)}`}
                        onClick={() => setSelectedVideo(null)}
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Full Lesson &amp; Notes</span>
                        <ArrowRight className="h-3 w-3 ml-0.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>

      <Footer />
    </div>
  );
}

export default function ResourcesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-col min-h-screen bg-background">
          <Navbar />
          <main className="flex-1 container max-w-7xl mx-auto px-4 sm:px-6 pt-32 sm:pt-36 pb-16 flex items-center justify-center">
            <div className="h-7 w-7 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          </main>
          <Footer />
        </div>
      }
    >
      <ResourcesPageContent />
    </Suspense>
  );
}
