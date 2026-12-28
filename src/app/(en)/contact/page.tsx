import Footer from "@/components/Footer";
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactForm from "@/components/sections/contact/ContactForm";
import type { Metadata } from "next";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo("/contact", {
  title: "Contact Us — Hassan Allam Properties",
  description:
    "Send us a note to get the conversation started, and our team will be in touch shortly. Or call our hotline 19172.",
});

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactForm />
      <Footer />
    </main>
  );
}
