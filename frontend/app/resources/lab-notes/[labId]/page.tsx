import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navigation/navbar";
import briefs from "@/content/lab-quick-notes.json";

export function generateStaticParams() {
  return Object.keys(briefs).map(labId => ({ labId }));
}

export default async function LabNotes({ params }: { params: Promise<{ labId: string }> }) {
  const { labId } = await params;
  if (!Object.prototype.hasOwnProperty.call(briefs, labId)) notFound();
  const notes = briefs[labId as keyof typeof briefs];
  const pdf = `/materials/${labId}-quick-notes.pdf`;
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-5 pb-10 pt-36 sm:px-8 sm:pt-40">
        <Link href={`/labs/${labId}`} className="text-sm underline">Back to the lab</Link>
        <h1 className="mt-4 text-3xl font-semibold">{notes.title}: Quick Lab Notes</h1>
        <div className="mb-5 mt-4 flex flex-wrap gap-4 text-sm">
          <a href="#pdf-preview" className="underline">Preview PDF</a>
          <a href={pdf} download className="underline">Download PDF</a>
        </div>
        <section className="mt-5">
          <h2 className="text-lg font-semibold">Core idea</h2>
          <p className="mt-1 leading-relaxed">{notes.concept}</p>
        </section>
        <section className="mt-5">
          <h2 className="text-lg font-semibold">Try it in the lab</h2>
          <p className="mt-1 leading-relaxed">{notes.practice}</p>
        </section>
        <p className="mt-5 text-sm">Further reading: <a href={notes.url} className="underline">{notes.source}</a></p>
        <details id="pdf-preview" className="mt-8 scroll-mt-36 rounded-md border border-border p-4">
          <summary className="cursor-pointer font-semibold">PDF preview</summary>
          <object data={pdf} type="application/pdf" aria-label={`${notes.title} study notes PDF`} className="mt-3 h-[60vh] w-full border border-border">
            <p className="p-4">Preview not supported. <a href={pdf} className="underline">Open the PDF</a>.</p>
          </object>
        </details>
      </main>
    </>
  );
}
