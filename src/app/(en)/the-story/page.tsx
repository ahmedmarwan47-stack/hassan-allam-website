import Footer from "@/components/Footer";
import ContactUsSection from "@/components/ContactUsSection";
import SectionNav from "@/components/SectionNav";
import StoryHero from "@/components/sections/story/StoryHero";
import StoryIntro from "@/components/sections/story/StoryIntro";
import ConstructionUpdates from "@/components/sections/story/ConstructionUpdates";
import CeoQuote from "@/components/sections/story/CeoQuote";
import FactsList from "@/components/sections/story/FactsList";
import LegacySection from "@/components/sections/story/LegacySection";
import OurTeam from "@/components/sections/story/OurTeam";
import type { Metadata } from "next";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo("/the-story", {
  title: "The Story — Hassan Allam Properties",
  description:
    "Our story began in the 2000s with a vision to create more than buildings, to craft purposeful places and destinations where life unfolds with care, quality, and enduring value.",
});

// Sections listed in the bottom navigation bar (ids match the sections).
const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "our-history", label: "Our History" },
  { id: "chairman-message", label: "Message from our CEO" },
  { id: "people-behind-hap", label: "The People Behind HAP" },
  { id: "our-legacy", label: "Our Legacy" },
  { id: "facts-and-figures", label: "Facts and Figures" },
];

export default function StoryPage() {
  return (
    <main>
      <StoryHero />
      <StoryIntro id="overview" />
      <ConstructionUpdates id="our-history" />
      <CeoQuote id="chairman-message" />
      <OurTeam id="people-behind-hap" />
      <LegacySection id="our-legacy" />
      <FactsList id="facts-and-figures" />
      <ContactUsSection />
      <Footer />
      <SectionNav items={SECTIONS} />
    </main>
  );
}
