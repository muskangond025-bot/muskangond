import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import StartProjectClient from "@/components/StartProjectClient";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Start Your Project — ${siteConfig.creatorName}`,
  description:
    "Share your website idea, required pages, features, and timeline. Receive a direct personal reply from Muskan Gond.",
  openGraph: {
    title: `Start Your Project — ${siteConfig.creatorName}`,
    description:
      "Tell me about your business website, wedding invitation, landing page, or portfolio project.",
    url: "/start-project",
    siteName: siteConfig.creatorName,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `Start Your Project — ${siteConfig.creatorName}`,
    description:
      "Tell me about your website project directly inside Muskan Gond's portfolio.",
  },
};

export default function StartProjectPage() {
  return (
    <>
      <div className="bg-canvas">
        <Navbar isSubpage initialActiveId="" />
      </div>
      <StartProjectClient />
      <Footer isSubpage />
    </>
  );
}
