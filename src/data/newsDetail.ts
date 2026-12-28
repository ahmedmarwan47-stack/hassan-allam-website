import { NEWS, type NewsArticle } from "./news";
import { LIVE_NEWS } from "./hapLive";

export interface NewsDetail {
  id: string;
  /** Display headline in the hero — usually longer/differently framed than the
   *  short listing title. */
  headline: string;
  intro: [string, string];
  heroImage: string;
  bigIntroParagraph: string;
  body: [string, string];
  bodyImages: [string, string];
  /** The article's remaining photos, after the pair (hap.com.eg shows all). */
  moreImages: string[];
}

// Detail pages for the live articles, from their published copy and photos.
const LIVE_DETAILS: Record<string, NewsDetail> = Object.fromEntries(
  LIVE_NEWS.map((a) => {
    const img = (i: number) => a.images[i] ?? a.thumbnail ?? "/images/office.jpg";
    return [
      a.slug,
      {
        id: a.slug,
        headline: a.title,
        intro: [a.intro[0] ?? "", a.intro[1] ?? ""],
        heroImage: img(0),
        bigIntroParagraph: a.paragraphs[0] ?? "",
        body: [a.paragraphs[1] ?? "", a.paragraphs[2] ?? ""],
        bodyImages: [img(1), img(2)],
        moreImages: a.images.slice(3),
      } satisfies NewsDetail,
    ];
  }),
);

export const NEWS_DETAILS: Record<string, NewsDetail> = LIVE_DETAILS;

export function getNewsArticle(slug: string):
  | { article: NewsArticle; detail: NewsDetail }
  | undefined {
  const detail = NEWS_DETAILS[slug];
  const article = NEWS.find((a) => a.id === slug);
  if (!detail || !article) return undefined;
  return { article, detail };
}
