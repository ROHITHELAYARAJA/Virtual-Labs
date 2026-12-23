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
        <main className="flex-1 flex items-center justify-center pt-32 sm:pt-36 pb-12">
          <div className="text-center space-y-2">
            <div className="animate-spin rounded-full h-7 w-7 border-2 border-primary border-t-transparent mx-auto" />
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
      <main className="flex-1 bg-background pt-32 sm:pt-36 pb-16">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Header */}
          <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pb-6 border-b border-border">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground">
                <span className="uppercase tracking-widest">Academic Progress Hub</span>
                <span>•</span>
                <span className="text-primary font-semibold">
                  {studentProfile?.semester || (isSem3 ? "Semester III" : "Semester V")}
                </span>
                <span>•</span>
                <span>Live Student Session</span>
              </div>

              {/* Welcome & Student Name */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight font-heading">
                Welcome back, {studentName}
              </h1>

              <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono flex-wrap pt-0.5">
                <span className="px-2 py-0.5 rounded-md bg-accent text-accent-foreground font-semibold border border-primary/20 tabular-nums">
                  Reg No: {studentRollNo}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-muted text-foreground font-medium border border-border">
                  {studentProfile?.cohort || studentProfile?.className || (isSem3 ? "II AIDS" : "III AIDS")}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-background text-muted-foreground font-medium border border-border">
                  {studentProfile?.semester || (isSem3 ? "Semester III" : "Semester V")}
                </span>
                {studentProfile?.advisor && (
                  <>
                    <span>•</span>
                    <span className="text-foreground font-medium font-sans">Advisor: {studentProfile.advisor}</span>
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
                className="rounded-md text-xs gap-1.5 text-muted-foreground hover:text-destructive border-border bg-card"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="rounded-md text-xs gap-1.5 text-foreground hover:bg-muted border-border bg-card"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </Button>
            </div>
          </header>

          {/* Academic Semester Awareness Banner */}
          <div className="p-5 rounded-lg bg-card border border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase font-semibold tracking-wider bg-accent text-accent-foreground border border-primary/20">
                  {isSem3 ? "Semester III Curriculum Active" : "Semester V Curriculum Active"}
                </span>
                <span className="text-xs font-bold text-foreground">
                  {isSem3 ? "Second Year (II AIDS) Laboratories" : "Third Year (III AIDS) Laboratories"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {isSem3 ? (
                  <>Your official practical courses are <strong className="text-foreground">AD8302 OOP (Java)</strong>, <strong className="text-foreground">AD8301 Data Structures Design</strong>, and <strong className="text-foreground">AD8303 DBMS</strong>. The <strong className="text-foreground">DSA Studio</strong> is universal for all students.</>
                ) : (
                  <>Your official practical courses are <strong className="text-foreground">AI3401 Artificial Intelligence Lab</strong>, <strong className="text-foreground">CS8711 Big Data Analytics Lab</strong>, and <strong className="text-foreground">CS8811 Cloud Service Management Lab</strong>. The <strong className="text-foreground">DSA Studio</strong> is universal for all students.</>
                )}
              </p>
            </div>

            <Button asChild size="sm" className="rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium px-4 gap-1.5 shrink-0">
              <Link href="/labs">
                <span>View Full Lab Catalogue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          {/* Student Dashboard KPI & Lab Progress Panel */}
          <section className="rounded-lg bg-card border border-border p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    Department Learner Profile
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-accent text-accent-foreground border border-primary/20 text-xs font-mono font-semibold tabular-nums">
                    {studentRollNo}
                  </span>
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

            {/* Lab Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-foreground">Overall Curriculum Mastery</span>
                <span className="text-primary font-semibold font-mono tabular-nums">
                  {masteryPercentage}% ({completedCount}/{totalExperiments} Experiments)
                </span>
              </div>
              <div className="h-2 w-full bg-muted rounded-sm overflow-hidden border border-border">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${masteryPercentage}%` }}
                />
              </div>
            </div>

            {/* 4 Crisp Tabular KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-background border border-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-muted-foreground">Completed Labs</span>
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-foreground">
                  {completedCount}
                  <span className="text-xs font-normal text-muted-foreground ml-1">/ {totalExperiments}</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-background border border-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-muted-foreground">Quizzes Attempted</span>
                  <FileQuestion className="h-4 w-4 text-primary" />
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-foreground">
                  {attemptsArray.length}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-background border border-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-muted-foreground">Quiz Accuracy Avg</span>
                  <Flame className="h-4 w-4 text-primary" />
                </div>
                <div className="text-2xl font-bold font-mono tabular-nums text-foreground">
                  {averagePercentage}%
                </div>
              </div>

              <div className="p-4 rounded-lg bg-background border border-border space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-muted-foreground">Certification</span>
                  <Award className="h-4 w-4 text-primary" />
                </div>
                <div className={`text-lg sm:text-xl font-bold font-mono ${completedCount >= 3 ? "text-primary" : "text-foreground"}`}>
                  {completedCount >= 3 ? "Unlocked" : "In Progress"}
                </div>
              </div>
            </div>
          </section>

          {/* Quick Shortcuts: Tailored to Student's Year & Semester + Universal DSA */}
          <div className="space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-primary block">
              {isSem3 ? "Semester III Laboratory Portals" : "Semester V Laboratory Portals"} &amp; Universal Studio
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {isSem3 ? (
                <>
                  {/* Semester 3 Lab 1 */}
                  <div className="p-5 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold text-primary bg-accent border border-primary/20">
                        AD8302 • Semester III
                      </span>
                      <h3 className="font-bold text-sm text-foreground font-heading">OOP (Java) Laboratory</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">Classes, Encapsulation, Polymorphism &amp; JDBC.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium gap-1.5">
                      <Link href="/labs/oops-java">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>

                  {/* Semester 3 Lab 2 */}
                  <div className="p-5 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold text-primary bg-accent border border-primary/20">
                        AD8301 • Semester III
                      </span>
                      <h3 className="font-bold text-sm text-foreground font-heading">Data Structures Design</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">Stacks, Queues, BST, AVL Trees &amp; Dijkstra.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium gap-1.5">
                      <Link href="/labs/data-structures">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>

                  {/* Semester 3 Lab 3 */}
                  <div className="p-5 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold text-primary bg-accent border border-primary/20">
                        AD8303 • Semester III
                      </span>
                      <h3 className="font-bold text-sm text-foreground font-heading">DBMS Laboratory</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">SQL DDL/DML, Joins, Normalization &amp; PL/SQL.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium gap-1.5">
                      <Link href="/labs/dbms-lab">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  {/* Semester 5 Lab 1 */}
                  <div className="p-5 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold text-primary bg-accent border border-primary/20">
                        AI3401 • Semester V
                      </span>
                      <h3 className="font-bold text-sm text-foreground font-heading">Artificial Intelligence Lab</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">A* Search, Minimax Alpha-Beta, N-Queens &amp; Logic.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium gap-1.5">
                      <Link href="/labs/artificial-intelligence">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>

                  {/* Semester 5 Lab 2 */}
                  <div className="p-5 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold text-primary bg-accent border border-primary/20">
                        CS8711 • Semester V
                      </span>
                      <h3 className="font-bold text-sm text-foreground font-heading">Big Data Analytics Lab</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">Hadoop HDFS, MapReduce, Spark &amp; PySpark.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium gap-1.5">
                      <Link href="/labs/big-data-analytics">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>

                  {/* Semester 5 Lab 3 */}
                  <div className="p-5 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold text-primary bg-accent border border-primary/20">
                        CS8811 • Semester V
                      </span>
                      <h3 className="font-bold text-sm text-foreground font-heading">Cloud Service Management</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">AWS EC2/S3, Docker Compose &amp; Kubernetes.</p>
                    </div>
                    <Button asChild size="sm" className="w-full rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium gap-1.5">
                      <Link href="/labs/cloud-service-management">
                        Open Lab <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </>
              )}

              {/* Universal DSA Visualizer Studio (For All Years) */}
              <div className="p-5 rounded-lg bg-card border border-primary/30 hover:border-primary/60 transition-colors flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold text-primary bg-accent border border-primary/20">
                    Universal • All Years
                  </span>
                  <h3 className="font-bold text-sm text-foreground font-heading">DSA Visualization Studio</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">Interactive Sorting, BST, AVL Trees &amp; 75 Sheets.</p>
                </div>
                <Button asChild variant="outline" size="sm" className="w-full rounded-md text-xs font-medium gap-1.5 border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                  <Link href="/visualizer">
                    Explore Studio <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Dashboard Tabs — Underline Navigation */}
          <Tabs defaultValue="attempts" className="w-full space-y-5">
            <TabsList className="flex w-full justify-start overflow-x-auto h-auto bg-transparent border-b border-border rounded-none p-0 gap-6">
              <TabsTrigger
                value="attempts"
                className="rounded-none border-b-2 border-transparent px-1 py-2.5 text-xs sm:text-sm font-medium text-muted-foreground bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-primary data-[state=active]:text-primary hover:text-foreground gap-1.5 shrink-0"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Lab Assessments</span>
              </TabsTrigger>
              <TabsTrigger
                value="files"
                className="rounded-none border-b-2 border-transparent px-1 py-2.5 text-xs sm:text-sm font-medium text-muted-foreground bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-primary data-[state=active]:text-primary hover:text-foreground gap-1.5 shrink-0"
              >
                <FolderOpen className="h-3.5 w-3.5" />
                <span>Lab Files &amp; Manuals</span>
              </TabsTrigger>
              <TabsTrigger
                value="notes"
                className="rounded-none border-b-2 border-transparent px-1 py-2.5 text-xs sm:text-sm font-medium text-muted-foreground bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-primary data-[state=active]:text-primary hover:text-foreground gap-1.5 shrink-0"
              >
                <StickyNote className="h-3.5 w-3.5" />
                <span>Viva Notes</span>
              </TabsTrigger>
              <TabsTrigger
                value="team"
                className="rounded-none border-b-2 border-transparent px-1 py-2.5 text-xs sm:text-sm font-medium text-muted-foreground bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-primary data-[state=active]:text-primary hover:text-foreground gap-1.5 shrink-0"
              >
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
