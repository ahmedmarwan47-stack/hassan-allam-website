import { LIVE_NEWS } from "./hapLive";

export type NewsSpan = "third" | "two-thirds" | "full";

export const NEWS_CATEGORIES = ["News", "Event", "Blog"] as const;
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export interface NewsArticle {
  id: string;
  date: string;
  title: string;
  image: string;
  category: NewsCategory;
  /** Grid span for desktop layout only — mobile always stacks full-width. */
  span: NewsSpan;
}

/**
 * The live site's articles (hap.com.eg/news, via src/data/hapLive.ts),
 * newest first — only the articles HAP has published.
 */
export const NEWS: NewsArticle[] = LIVE_NEWS.map((a) => {
  const [y, m, d] = a.date.split("-");
  return {
    id: a.slug,
    category: /award/i.test(a.title) ? "News" : "Event",
    date: `${d}.${m}.${y}`,
    title: a.title,
    image: a.thumbnail ?? a.images[0] ?? "/images/office.jpg",
    span: "third",
  };
});

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Dates are stored day first ("09.03.2025"). English shows them month
 *  first as on hap.com.eg ("03.09.2025"); Arabic keeps day first. */
export function displayNewsDate(date: string, rtl = false): string {
  if (rtl) return date;
  const [d, m, y] = date.split(".");
  return `${m}.${d}.${y}`;
}

/** "09.03.2025" → "9 March 2025". */
export function formatNewsDate(date: string): string {
  const [d, m, y] = date.split(".").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
