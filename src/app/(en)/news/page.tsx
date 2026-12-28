import Footer from "@/components/Footer";
import NewsGrid from "@/components/sections/news/NewsGrid";
import type { Metadata } from "next";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo("/news", {
  title: "Media Center — Hassan Allam Properties",
  description: "News, events and announcements from Hassan Allam Properties and its communities across Egypt.",
});

export default function NewsPage() {
  return (
    <main>
      <NewsGrid />
      <Footer />
    </main>
  );
}
