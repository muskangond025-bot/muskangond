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
    url: "https://muskangond.vercel.app/start-project",
    siteName: siteConfig.creatorName,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://muskangond.vercel.app/og-image.jpg",
        secureUrl: "https://muskangond.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Muskan Gond — Website Design & Frontend Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Start Your Project — ${siteConfig.creatorName}`,
    description:
      "Tell me about your website project directly inside Muskan Gond's portfolio.",
    images: ["https://muskangond.vercel.app/og-image.jpg"],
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
