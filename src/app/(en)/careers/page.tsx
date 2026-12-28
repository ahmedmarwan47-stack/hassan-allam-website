import type { Metadata } from "next";
import Footer from "@/components/Footer";
import CareersHero from "@/components/sections/careers/CareersHero";
import CareersList from "@/components/sections/careers/CareersList";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo("/careers", {
  title: "Careers — Hassan Allam Properties",
  description:
    "Open positions at Hassan Allam Properties — see every role and apply on our careers portal.",
});

export default function CareersPage() {
  return (
    <main>
      <CareersHero />
      <CareersList />
      <Footer />
    </main>
  );
}
