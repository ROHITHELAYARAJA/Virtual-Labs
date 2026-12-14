"use client";

import { useEffect, useId, useRef, useState } from "react";
import { getYouTubeId, mergeWatched, playedRange, type WatchedRange } from "@/lib/video-coverage";
import { getYouTubeEmbedUrl } from "@/data/resources";
import audit from "@/data/video-audit.json";
import { useAuth } from "@/context/auth-context";

const auditedVideos: Record<string, { status: string; title: string }> = audit;

type Player = {
  getPlayerState(): number;
  getCurrentTime(): number;
  getPlaybackRate(): number;
  getDuration(): number;
  destroy(): void;
};
type API = { Player: new (el: HTMLIFrameElement, options: {
  events: { onError: () => void; onReady: () => void };
}) => Player };
type YTWindow = Window & { YT?: API; onYouTubeIframeAPIReady?: () => void };
let apiPromise: Promise<API> | undefined;

function loadAPI() {
  const w = window as YTWindow;
  if (w.YT?.Player) return Promise.resolve(w.YT);
  if (!apiPromise) {
    apiPromise = new Promise<API>((resolve, reject) => {
      const previous = w.onYouTubeIframeAPIReady;
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      const timeout = window.setTimeout(() => reject(new Error("YouTube API timed out")), 12000);
      script.onerror = () => { window.clearTimeout(timeout); reject(new Error("YouTube API failed")); };
      w.onYouTubeIframeAPIReady = () => {
        window.clearTimeout(timeout);
        if (w.YT?.Player) resolve(w.YT);
        else reject(new Error("YouTube API unavailable"));
        previous?.();
      };
      document.head.appendChild(script);
    }).catch((error) => { apiPromise = undefined; throw error; });
  }
  return apiPromise;
}

export function TrackedYouTube({ url, title }: { url: string; title: string }) {
  const id = getYouTubeId(url);
  if (!id) return <Playlist url={url} title={title} />;
  const checked = auditedVideos[id];
  if (checked?.status === "unavailable") {
    return (
      <div className="bg-card p-4 text-sm text-muted-foreground">
        <p>YouTube did not return an embeddable video for this lesson. The lab notes and experiments are still available.</p>
      </div>
    );
  }
  const params = new URL(url).searchParams;
  const offset = params.get("start") ?? params.get("t") ?? "";
  const start = /^\d+s?$/.test(offset) ? Math.min(86400, Number.parseInt(offset, 10)) : 0;
  return (
    <>
      <VideoLauncher key={id} id={id} title={checked?.title || title} start={start} />
      {checked?.title && checked.title !== title && (
        <p className="border-t border-border bg-card px-4 py-2 text-xs text-muted-foreground">YouTube title: {checked.title}</p>
      )}
    </>
  );
}

function VideoLauncher({ id, title, start }: { id: string; title: string; start: number }) {
  const [opened, setOpened] = useState(false);
  if (opened || start > 0) return <TrackedVideo key={start} id={id} title={title} start={start} />;
  return (
    <div className="grid aspect-video w-full max-h-[65dvh] place-items-center bg-slate-950 p-4">
      <button type="button" onClick={() => setOpened(true)} className="min-h-11 rounded-md border border-slate-400 bg-white px-4 text-sm font-semibold text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        Load video<span className="sr-only">: {title}</span>
      </button>
    </div>
  );
}

function Playlist({ url, title }: { url: string; title: string }) {
  const embed = getYouTubeEmbedUrl(url);
  const isPlaylist = /^https:\/\/www\.youtube\.com\/embed\/videoseries\?list=[a-zA-Z0-9_-]+&rel=0$/.test(embed);
  if (!isPlaylist) return <p className="p-4 text-sm">This YouTube link is unavailable.</p>;
  return (
    <div className="aspect-video w-full bg-black">
      <iframe src={`${embed}&playsinline=1&fs=1`} title={title} className="h-full w-full border-0" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen />
    </div>
  );
}

function TrackedVideo({ id, title, start }: { id: string; title: string; start: number }) {
  const reactId = useId();
  const { user } = useAuth();
  const owner = user?.id ?? "guest";
  const host = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!host.current) return;
    const frame = document.createElement("iframe");
    frame.id = reactId;
    frame.title = title;
    frame.className = "h-full w-full border-0";
    frame.allow = "fullscreen; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    const params = new URLSearchParams({ enablejsapi: "1", origin: window.location.origin, playsinline: "1", fs: "1", rel: "0" });
    if (start > 0) params.set("start", String(start));
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?${params}`;
    host.current.replaceChildren(frame);
    const storageKey = `vsb-video-coverage:${owner}:${id}`;
    let ranges: WatchedRange[] = [];
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(saved)) {
        for (const range of saved) if (Array.isArray(range) && range.length === 2) ranges = mergeWatched(ranges, range as WatchedRange);
      }
    } catch { /* Storage unavailable or invalid. */ }
    let player: Player | undefined;
    let stopped = false;
    let ready = false;
    let previous: { time: number; wall: number } | undefined;
    let lastSaved = 0;
    const save = () => { try { localStorage.setItem(storageKey, JSON.stringify(ranges)); } catch { /* Local storage may be blocked. */ } };
    void loadAPI().then(API => {
      if (stopped) return;
      player = new API.Player(frame, { events: {
        onReady: () => { ready = true; },
        onError: () => { if (!stopped) setMessage("This video could not be played in the lab. Try opening it on YouTube."); },
      } });
    }).catch(() => { if (!stopped) setMessage("Playback tracking is unavailable. You can still try watching the video."); });
    const timer = window.setInterval(() => {
      if (!ready || !player) return;
      const duration = player.getDuration();
      if (!Number.isFinite(duration) || duration <= 0) return;
      const wall = performance.now();
      if (player.getPlayerState() === 1) {
        const time = player.getCurrentTime();
        if (previous) {
          const range = playedRange(previous.time, time, (wall - previous.wall) / 1000, player.getPlaybackRate(), duration);
          if (range) ranges = mergeWatched(ranges, range);
        }
        previous = { time, wall };
      } else previous = undefined;
      const seconds = ranges.reduce((sum, [from, to]) => sum + Math.max(0, Math.min(duration, to) - from), 0);
      setProgress(Math.min(100, Math.floor(seconds / duration * 100)));
      if (wall - lastSaved >= 5000) { save(); lastSaved = wall; }
    }, 500);
    window.addEventListener("pagehide", save);
    return () => {
      stopped = true;
      window.clearInterval(timer);
      window.removeEventListener("pagehide", save);
      save();
      player?.destroy();
      frame.remove();
    };
  }, [id, title, start, reactId, owner]);

  return (
    <div className="min-w-0">
      <div ref={host} className="aspect-video max-h-[65dvh] w-full bg-black" />
      <div className="flex flex-wrap justify-between gap-2 border-t border-border bg-card px-4 py-2 text-sm text-muted-foreground">
        <span>{message || `${progress}% watched on this browser`}</span>
        <a className="underline" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Open on YouTube</a>
      </div>
    </div>
  );
}
