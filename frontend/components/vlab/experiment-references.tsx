"use client";

import React from "react";
import { BookOpen, Video, ExternalLink } from "lucide-react";

export interface ReferenceItem {
  textBooks?: string[];
  videoLectures?: { title: string; url: string; presenter?: string }[];
}

interface ExperimentReferencesProps {
  references?: ReferenceItem;
  defaultVideoUrl?: string;
}

export function ExperimentReferences({
  references,
  defaultVideoUrl,
}: ExperimentReferencesProps) {
  const defaultTextBooks = references?.textBooks || [
    "Mark Allen Weiss. Data Structures and Algorithm Analysis in Java, 3rd Edition. Pearson, 2012.",
    "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein. Introduction to Algorithms, 3rd/4th Edition. MIT Press.",
    "John L. Hennessy and David A. Patterson. Computer Architecture: A Quantitative Approach, 6th Edition. Morgan Kaufmann.",
    "Abraham Silberschatz, Peter B. Galvin, and Greg Gagne. Operating System Concepts, 10th Edition. Wiley.",
  ];

  const defaultVideos = references?.videoLectures ?? (defaultVideoUrl ? [
    { title: "Supplemental video", url: defaultVideoUrl },
  ] : []);
  const videoLectures = [...new Map(defaultVideos.map(video => [video.url, video])).values()];

  return (
    <div className="space-y-8 max-w-4xl text-sm leading-relaxed">
      {/* Text Books Section */}
      <div className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-[#ea580c] underline-offset-4 flex items-center gap-2 font-heading">
          <BookOpen className="h-4 w-4 text-[#0284c7]" />
          Text Books
        </h3>

        <ol className="list-decimal list-outside pl-5 space-y-2.5 text-foreground/90 font-sans">
          {defaultTextBooks.map((book, idx) => (
            <li key={idx} className="pl-1 leading-relaxed">
              {book}
            </li>
          ))}
        </ol>
      </div>

      {/* Video Lectures Section */}
      <div className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-foreground underline decoration-[#ea580c] underline-offset-4 flex items-center gap-2 font-heading">
          <Video className="h-4 w-4 text-[#0284c7]" />
          Video Lectures
        </h3>

        {!videoLectures.length && <p>No supplemental video is listed for this experiment.</p>}
        <ol className="list-decimal list-outside pl-5 space-y-3 text-foreground/90 font-sans" start={defaultTextBooks.length + 1}>
          {videoLectures.map((vid, idx) => (
            <li key={idx} className="pl-1 leading-relaxed">
              <span className="font-semibold text-foreground">{"presenter" in vid && vid.presenter ? `${vid.presenter}: ` : ""}</span>
              <span>&ldquo;{vid.title}&rdquo;. </span>
              <a
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0284c7] hover:underline font-mono text-xs inline-flex items-center gap-1 ml-1"
              >
                <span>Open video</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
