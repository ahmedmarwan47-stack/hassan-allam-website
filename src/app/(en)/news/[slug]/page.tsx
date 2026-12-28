import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { seo, snippet } from "@/lib/seo";
import NewsDetailTemplate from "@/components/sections/news-detail/NewsDetailTemplate";
import { getNewsArticle, NEWS_DETAILS } from "@/data/newsDetail";

export function generateStaticParams() {
  return Object.keys(NEWS_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const found = getNewsArticle(slug);
  if (!found) return {};
  return seo(`/news/${slug}`, {
    title: `${found.article.title} — Hassan Allam Properties`,
    description: snippet(found.detail.intro.join(" ") || found.detail.bigIntroParagraph),
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const found = getNewsArticle(slug);
  if (!found) notFound();

  return <NewsDetailTemplate article={found.article} detail={found.detail} />;
}
