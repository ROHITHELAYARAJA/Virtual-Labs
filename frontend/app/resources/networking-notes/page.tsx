import Link from "next/link";
import notes from "@/content/computer-networks-notes.json";
import { Navbar } from "@/components/navigation/navbar";

export const metadata = { title: notes.title };

export default function NetworkingNotes() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 pb-10 pt-36 sm:px-8 sm:pt-40">
        <Link href="/labs/computer-networks" className="text-sm underline">Back to Computer Networks Lab</Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">{notes.title}</h1>
        <p className="mt-3 text-muted-foreground">{notes.summary}</p>
        <div className="my-5 flex flex-wrap gap-3 text-sm font-medium">
          <a href="#pdf-preview" className="underline">Preview PDF</a>
          <a href="/materials/computer-networks-notes.pdf" download className="underline">Download PDF</a>
        </div>
        <div className="space-y-6">
          {notes.sections.map(section => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <p className="mt-1 leading-relaxed">{section.text}</p>
            </section>
          ))}
        </div>
        <h2 className="mt-8 text-lg font-semibold">Further reading</h2>
        <ul className="mt-2 space-y-2">
          {notes.sources.map(source => <li key={source.url}><a href={source.url} className="underline">{source.title}</a></li>)}
        </ul>
        <section id="pdf-preview" className="mt-8">
          <h2 className="mb-3 text-lg font-semibold">PDF preview</h2>
          <object data="/materials/computer-networks-notes.pdf" type="application/pdf" aria-label="Computer Networks study notes PDF" className="h-[65vh] min-h-72 w-full rounded-md border border-border">
            <p className="p-4">Preview not supported. <a href="/materials/computer-networks-notes.pdf" className="underline">Open the PDF</a>.</p>
          </object>
        </section>
      </main>
    </>
  );
}
