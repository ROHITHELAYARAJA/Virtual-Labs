"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { useStudentProgress } from "@/hooks/use-student-progress";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { CertificateModal } from "@/components/dashboard/certificate-modal";
import { AttemptsTable } from "@/components/dashboard/attempts-table";
import { UserFilesSection } from "@/components/dashboard/user-files-section";
import { UserNotesSection } from "@/components/dashboard/user-notes-section";
import { UserTeamSection } from "@/components/dashboard/user-team-section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Award,
  RotateCcw,
  ArrowRight,
  LogOut,
  FolderOpen,
  StickyNote,
  Users,
  CheckCircle2,
  FileQuestion,
  Flame,
  Sparkles
} from "lucide-react";
import Link from "next/link";

export default function StudentDashboardPage() {
  const router = useRouter();
  const { user, studentProfile, logout, deleteAccount } = useAuth();
  const { progress, isLoaded, resetProgress } = useStudentProgress();

  const studentName =
    studentProfile?.name ||
    user?.displayName ||
    (user?.email ? user.email.split("@")[0] : progress.studentName);

  const studentRollNo =
    studentProfile?.registerNumber ||
    (user?.email ? user.email.split("@")[0].toUpperCase() : progress.studentRollNo);

  const department =
    studentProfile?.department ||
    progress.department ||
    "Department of Artificial Intelligence & Data Science";

  const totalExperiments = 6;
  const completedCount = progress.completedExperiments.length;
  const masteryPercentage = Math.round((completedCount / totalExperiments) * 100);
  const attemptsArray = Object.values(progress.quizAttempts);
  const totalScoreAchieved = attemptsArray.reduce((acc, curr) => acc + curr.score, 0);
  const totalPossibleScore = attemptsArray.reduce((acc, curr) => acc + curr.totalQuestions, 0);
  const averagePercentage = totalPossibleScore > 0 ? Math.round((totalScoreAchieved / totalPossibleScore) * 100) : 0;

  const isSem3 = studentProfile?.registerNumber?.startsWith("922525");

  const handleLogout = async () => {
    await logout();
    router.push("/auth/login");
  };

  const handleDeleteAccount = async () => {
    if (
      confirm(
        "Are you sure you want to permanently delete your account? All progress, certificates, notes, and bound Register Number will be erased."
      )
    ) {
      await deleteAccount();
      router.push("/");
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-24 sm:pt-28 pb-12">
          <div className="text-center space-y-2">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-600 mx-auto" />
            <p className="text-xs text-muted-foreground">Loading student learning records...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1 bg-background pt-24 sm:pt-28 pb-16">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-6 border-b border-border/80">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="rounded-full text-xs bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25">
                  Academic Progress Hub
                </Badge>
                <Badge variant="secondary" className="rounded-full text-xs font-mono">
                  {studentProfile?.semester || (isSem3 ? "Semester III" : "Semester V")}
                </Badge>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Live Student Session
                </span>
              </div>

              {/* Welcome & Student Name */}
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight font-heading flex items-center gap-2 flex-wrap">
                  <span>Welcome back,</span>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    {studentName}
                  </span>
                </h1>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono flex-wrap pt-0.5">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-500/25 tabular-nums">
                  Reg No: {studentRollNo}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-muted text-foreground font-semibold border border-border/80">
                  {studentProfile?.cohort || studentProfile?.className || (isSem3 ? "II AIDS" : "III AIDS")}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-500/20">
                  {studentProfile?.semester || (isSem3 ? "Semester III" : "Semester V")}
                </span>
                {studentProfile?.advisor && (
                  <>
                    <span>•</span>
                    <span className="text-foreground/90 font-medium font-sans">Advisor: {studentProfile.advisor}</span>
                  </>
                )}
                <span>•</span>
                <span className="font-sans">Dept. of Artificial Intelligence &amp; Data Science</span>
                <span>•</span>
                <span className="text-muted-foreground font-sans">VSB Engineering College</span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (confirm("Reset demo progress data to initial state?")) {
                    resetProgress();
                  }
                }}
                className="rounded-full text-xs gap-1.5 text-muted-foreground hover:text-destructive border-border/80 bg-card"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="rounded-full text-xs gap-1.5 text-foreground hover:bg-muted border-border/80 bg-card"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </Button>
            </div>
          </div>

          {/* Academic Semester Awareness Banner */}
          <div className="p-5 rounded-2xl bg-card border border-border/80 surface-elevated flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="rounded-full text-[10px] uppercase font-bold tracking-wider bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25">
                  {isSem3 ? "Semester III Curriculum Active" : "Semester V Curriculum Active"}
                </Badge>
                <span className="text-xs font-bold text-foreground">
                  {isSem3 ? "Second Year (II AIDS) Laboratories" : "Third Year (III AIDS) Laboratories"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {isSem3 ? (
                  <>Your official practical courses are <strong>AD8302 OOP (Java)</strong>, <strong>AD8301 Data Structures Design</strong>, and <strong>AD8303 DBMS</strong>. The <strong>DSA Studio</strong> is universal for all students.</>
                ) : (
                  <>Your official practical courses are <strong>AI3401 Artificial Intelligence Lab</strong>, <strong>CS8711 Big Data Analytics Lab</strong>, and <strong>CS8811 Cloud Service Management Lab</strong>. The <strong>DSA Studio</strong> is universal for all students.</>
                )}
              </p>
            </div>

            <Button asChild size="sm" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold px-4 gap-1.5 shrink-0">
              <Link href="/labs">
                <span>View Full Lab Catalogue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          {/* Student Dashboard KPI & Lab Progress Panel */}
          <section className="rounded-2xl bg-card border border-border/80 surface-elevated p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border/60">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="rounded-full text-xs bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25">
                    Department Learner Profile
                  </Badge>
                  <Badge variant="secondary" className="rounded-full text-xs font-mono font-bold tabular-nums">
                    {studentRollNo}
                  </Badge>
                </div>
                <h2 className="text-xl font-bold font-heading text-foreground">
                  {studentName}
                </h2>
                <p className="text-xs text-muted-foreground">{department}</p>
              </div>

              <CertificateModal
                progress={progress}
                studentName={studentName}
                studentRollNo={studentRollNo}
                department={department}
              />
            </div>

            {/* Emerald Lab Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-foreground">Overall Curriculum Mastery</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-bold font-mono tabular-nums">
                  {masteryPercentage}% ({completedCount}/{totalExperiments} Experiments)
                </span>
              </div>
              <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden border border-border/60">
                <div
                  className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full transition-all duration-500"
                  style={{ width: `${masteryPercentage}%` }}
                />
              </div>
            </div>

            {/* 4 Crisp Tabular KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-muted/30 border border-border/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-muted-foreground">Completed Labs</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-foreground">
                  {completedCount}
                  <span className="text-xs font-normal text-muted-foreground ml-1">/ {totalExperiments}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-muted/30 border border-border/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-muted-foreground">Quizzes Attempted</span>
                  <FileQuestion className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-foreground">
                  {attemptsArray.length}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-muted/30 border border-border/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-muted-foreground">Quiz Accuracy Avg</span>
                  <Flame className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-foreground">
                  {averagePercentage}%
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-muted/30 border border-border/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-muted-foreground">Certification</span>
                  <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="text-lg sm:text-xl font-bold font-mono text-foreground">
                  {completedCount >= 3 ? "Unlocked" : "In Progress"}
                </div>
              </div>
            </div>
          </section>

          {/* Quick Shortcuts: Tailored to Student's Year & Semester + Universal DSA */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block px-1">
              {isSem3 ? "Semester III Laboratory Portals" : "Semester V Laboratory Portals"} &amp; Universal Studio
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {isSem3 ? (
                <>
                  {/* Semester 3 Lab 1 */}
                  <div className="p-5 rounded-2xl bg-card border border-border/80 surface-elevated hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="rounded-full text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
                        AD8302 • Semester III
                      </Badge>
                      <h3 className="font-bold text-sm text-foreground font-heading">OOP (Java) Laboratory</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">Classes, Encapsulation, Polymorphism &amp; JDBC.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5">
                      <Link href="/labs/oops-java">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>

                  {/* Semester 3 Lab 2 */}
                  <div className="p-5 rounded-2xl bg-card border border-border/80 surface-elevated hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="rounded-full text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
                        AD8301 • Semester III
                      </Badge>
                      <h3 className="font-bold text-sm text-foreground font-heading">Data Structures Design</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">Stacks, Queues, BST, AVL Trees &amp; Dijkstra.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5">
                      <Link href="/labs/data-structures">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>

                  {/* Semester 3 Lab 3 */}
                  <div className="p-5 rounded-2xl bg-card border border-border/80 surface-elevated hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="rounded-full text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
                        AD8303 • Semester III
                      </Badge>
                      <h3 className="font-bold text-sm text-foreground font-heading">DBMS Laboratory</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">SQL DDL/DML, Joins, Normalization &amp; PL/SQL.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5">
                      <Link href="/labs/dbms-lab">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  {/* Semester 5 Lab 1 */}
                  <div className="p-5 rounded-2xl bg-card border border-border/80 surface-elevated hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="rounded-full text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
                        AI3401 • Semester V
                      </Badge>
                      <h3 className="font-bold text-sm text-foreground font-heading">Artificial Intelligence Lab</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">A* Search, Minimax Alpha-Beta, N-Queens &amp; Logic.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5">
                      <Link href="/labs/artificial-intelligence">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>

                  {/* Semester 5 Lab 2 */}
                  <div className="p-5 rounded-2xl bg-card border border-border/80 surface-elevated hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="rounded-full text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
                        CS8711 • Semester V
                      </Badge>
                      <h3 className="font-bold text-sm text-foreground font-heading">Big Data Analytics Lab</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">Hadoop HDFS, MapReduce, Spark &amp; PySpark.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5">
                      <Link href="/labs/big-data-analytics">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>

                  {/* Semester 5 Lab 3 */}
                  <div className="p-5 rounded-2xl bg-card border border-border/80 surface-elevated hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <Badge variant="outline" className="rounded-full text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25">
                        CS8811 • Semester V
                      </Badge>
                      <h3 className="font-bold text-sm text-foreground font-heading">Cloud Service Management</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">AWS EC2/S3, Docker Compose &amp; Kubernetes.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold gap-1.5">
                      <Link href="/labs/cloud-service-management">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </>
              )}

              {/* Universal DSA Visualizer Studio (For All Years) */}
              <div className="p-5 rounded-2xl bg-card border border-emerald-500/30 surface-elevated hover:border-emerald-500/50 transition-all flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <Badge variant="outline" className="rounded-full text-[10px] font-mono text-amber-700 dark:text-amber-400 bg-amber-500/10 border-amber-500/25 gap-1">
                    <Sparkles className="h-3 w-3" /> Universal (All Years)
                  </Badge>
                  <h3 className="font-bold text-sm text-foreground font-heading">DSA Visualization Studio</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">Interactive Sorting, BST, AVL Trees &amp; 75 Sheets.</p>
                </div>
                <Button asChild variant="outline" size="sm" className="w-full rounded-full text-xs font-semibold gap-1.5 border-border/80 hover:bg-foreground hover:text-background transition-colors">
                  <Link href="/visualizer">
                    Explore Studio <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Dashboard Tabs for Assessments, Lab Files, Viva Notes, and Lab Team */}
          <Tabs defaultValue="attempts" className="w-full space-y-4">
            <TabsList className="grid grid-cols-2 sm:grid-cols-4 w-full h-auto bg-card border border-border/80 surface-elevated p-1.5 rounded-2xl gap-1">
              <TabsTrigger value="attempts" className="text-xs font-semibold gap-1.5 py-2 rounded-xl data-[state=active]:bg-foreground data-[state=active]:text-background">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Lab Assessments</span>
              </TabsTrigger>
              <TabsTrigger value="files" className="text-xs font-semibold gap-1.5 py-2 rounded-xl data-[state=active]:bg-foreground data-[state=active]:text-background">
                <FolderOpen className="h-3.5 w-3.5" />
                <span>Lab Files &amp; Manuals</span>
              </TabsTrigger>
              <TabsTrigger value="notes" className="text-xs font-semibold gap-1.5 py-2 rounded-xl data-[state=active]:bg-foreground data-[state=active]:text-background">
                <StickyNote className="h-3.5 w-3.5" />
                <span>Viva Notes</span>
              </TabsTrigger>
              <TabsTrigger value="team" className="text-xs font-semibold gap-1.5 py-2 rounded-xl data-[state=active]:bg-foreground data-[state=active]:text-background">
                <Users className="h-3.5 w-3.5" />
                <span>Batch Partners</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="attempts" className="space-y-4">
              <AttemptsTable progress={progress} />
            </TabsContent>

            <TabsContent value="files" className="space-y-4">
              <UserFilesSection />
            </TabsContent>

            <TabsContent value="notes" className="space-y-4">
              <UserNotesSection />
            </TabsContent>

            <TabsContent value="team" className="space-y-4">
              <UserTeamSection />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
