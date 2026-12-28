import Hero from "@/components/sections/Hero";
import AssetClasses from "@/components/sections/AssetClasses";
import PortfolioStatement from "@/components/sections/PortfolioStatement";
import ProjectGallery from "@/components/sections/ProjectGallery";
import DiscoverProjects from "@/components/sections/DiscoverProjects";
import FactsFigures from "@/components/sections/FactsFigures";
import HomeMediaCenter from "@/components/sections/HomeMediaCenter";
import AppCta from "@/components/sections/AppCta";
import Footer from "@/components/Footer";
import ContactUsSection from "@/components/ContactUsSection";
import type { Metadata } from "next";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo("/", {
  title: "Hassan Allam Properties — Asset Classes Designed for Future Lifestyles",
  description:
    "Hassan Allam Properties delivers a nationwide portfolio of residential, commercial, hospitality and mixed-use developments designed for future lifestyles.",
});

export default function Home() {
  return (
    <main>
      <Hero />
      <AssetClasses />
      <PortfolioStatement />
      <ProjectGallery />
      <DiscoverProjects />
      <FactsFigures />
      <HomeMediaCenter />
      <AppCta />
      <ContactUsSection />
      <Footer />
    </main>
  );
}
