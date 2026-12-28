import type { Metadata } from "next";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import LegalDocument from "@/components/sections/legal/LegalDocument";
import { TERMS_OF_USE as DOC } from "@/data/legal";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo("/legals/terms-of-use", {
  title: `${DOC.metaTitle} — Hassan Allam Properties`,
  description: DOC.description,
});

export default function TermsOfUsePage() {
  return (
    <main>
      <PageHero eyebrow="Legal" lines={DOC.title} size="md" />
      <LegalDocument doc={DOC} />
      <Footer />
    </main>
  );
}
