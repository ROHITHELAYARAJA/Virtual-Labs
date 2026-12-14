import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Lab } from "@/data/labs";

export function LabCatalogueCard({ lab }: { lab: Lab }) {
  const resources = lab.resources ?? [];
  return (
    <article className="rounded-md border border-border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1 basis-64">
          <p className="text-xs font-medium text-muted-foreground">{lab.semester} · {lab.code}</p>
          <h2 className="mt-1 text-lg font-semibold">
            <Link href={`/labs/${lab.id}`} prefetch={false} className="hover:underline focus-visible:outline focus-visible:outline-2">{lab.name}</Link>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{lab.shortDesc}</p>
        </div>
        <Link href={`/labs/${lab.id}`} prefetch={false} aria-label={`Open ${lab.name}`} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-semibold hover:border-primary focus-visible:outline focus-visible:outline-2">
          Open lab <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      {(
        <details className="mt-4 border-t border-border pt-3 text-sm">
          <summary className="cursor-pointer font-medium">Study references</summary>
          <ul className="mt-2 space-y-2">
            <li><Link href={lab.id === "computer-networks" ? "/resources/networking-notes" : `/resources/lab-notes/${lab.id}`} className="underline">Quick notes and PDF</Link></li>
            {resources.map((resource, index) => (
              <li key={`${resource.url}:${index}`}>
                {resource.materialId
                  ? <Link href={`/resources/${resource.materialId}`} className="underline">{resource.title}</Link>
                  : <a href={resource.url} target="_blank" rel="noreferrer" className="underline">{resource.title}</a>}
                <span className="ml-2 text-xs text-muted-foreground">{resource.source}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}
