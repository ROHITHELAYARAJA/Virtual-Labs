export type WatchedRange = [number, number];

export function mergeWatched(ranges: WatchedRange[], range: WatchedRange): WatchedRange[] {
  const merged: WatchedRange[] = [];
  for (const [from, to] of [...ranges, range].sort((a, b) => a[0] - b[0])) {
    if (!Number.isFinite(from) || !Number.isFinite(to) || from < 0 || to <= from) continue;
    const last = merged[merged.length - 1];
    if (last && from <= last[1]) last[1] = Math.max(last[1], to);
    else merged.push([from, to]);
  }
  return merged;
}

export function getYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return null;
    const [kind, pathId] = parsed.pathname.split("/").filter(Boolean);
    const id = parsed.hostname === "youtu.be" ? kind :
      ["youtube.com", "www.youtube.com", "m.youtube.com", "www.youtube-nocookie.com"].includes(parsed.hostname)
        ? kind === "watch" ? parsed.searchParams.get("v") : ["embed", "shorts", "live"].includes(kind) ? pathId : null
        : null;
    return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}

export function playedRange(previous: number, current: number, elapsed: number, rate: number, duration: number): WatchedRange | null {
  const advance = current - previous;
  if (elapsed <= 0 || elapsed > 2 || advance <= 0 || advance > elapsed * rate + 0.3) return null;
  return current <= duration + 0.3 ? [previous, Math.min(current, duration)] : null;
}


export function withVideoStart(url: string, seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0 || !getYouTubeId(url)) return url;
  const parsed = new URL(url);
  parsed.searchParams.set("start", String(Math.min(86400, Math.floor(seconds))));
  return parsed.href;
}
