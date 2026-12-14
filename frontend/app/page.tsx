import Link from "next/link";
import { ArrowRight, BookOpen, FlaskConical } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/navigation/footer";
import { LABS_DATA } from "@/data/labs";

export const metadata = {
  title: "Virtual Labs | AI & Data Science · V.S.B. Engineering College",
  description: "Course laboratories, experiments and reference material for the Department of Artificial Intelligence and Data Science.",
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-slate-700 bg-[#002b49] text-slate-50">
          <div className="mx-auto max-w-6xl px-5 pt-36 pb-10 sm:px-8 sm:pt-40 sm:pb-12">
            <p className="text-sm font-medium text-slate-300">V.S.B. Engineering College · Artificial Intelligence &amp; Data Science</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Department Virtual Labs</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Choose your course, read the experiment notes and practise in an interactive lab.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="#lab-catalogue" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-4 text-sm font-semibold text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                <FlaskConical aria-hidden="true" className="size-4" /> Browse labs
              </Link>
              <Link href="/resources" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-500 px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                <BookOpen aria-hidden="true" className="size-4" /> Study resources
              </Link>
            </div>
          </div>
        </section>
        <section id="lab-catalogue" aria-labelledby="lab-heading" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:px-8">
          <h2 id="lab-heading" className="text-2xl font-semibold tracking-tight">Lab catalogue</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LABS_DATA.map((lab) => (
              <li key={lab.id} className="flex">
                <Link href={`/labs/${lab.id}`} prefetch={false} className="flex w-full flex-col rounded-lg border border-border bg-card p-5 hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  <p className="text-xs font-medium text-muted-foreground">{lab.code} · {lab.semester}</p>
                  <h3 className="mt-2 flex-1 text-base font-semibold leading-snug">{lab.name}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {lab.experimentsCount} experiments <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm"><Link href="/resources/networking-notes" className="font-medium underline underline-offset-4">Computer Networks study notes and PDF</Link></p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
