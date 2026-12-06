import { startScopedConversion } from "./scoped-conversion.ts";

// Spotify gives Now Playing, Next in Queue, and Next Up the same section class.
const QUEUE_SECTION = ".Gvk66fhrMQY_xPTVkr4S";
const QUEUE_TEXT = [
  '[data-encore-id="listRowTitle"]',
  'a[href^="/artist/"]',
  // The Next Up heading can link to the playlist or album feeding the queue.
  'h2 a[href^="/playlist/"]',
  'h2 a[href^="/album/"]',
].join(",");

export function startQueueConversion(doc: Document): () => void {
  return startScopedConversion(doc, {
    rootSelector: QUEUE_SECTION,
    textSelector: QUEUE_TEXT,
    attributeFilter: ["class", "data-encore-id", "href"],
  });
}
