import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NotFoundClient from "@/components/NotFoundClient";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Page Not Found — ${siteConfig.creatorName}`,
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <>
      <div className="bg-canvas">
        <Navbar isSubpage initialActiveId="" />
      </div>
      <NotFoundClient />
      <Footer isSubpage />
    </>
  );
}
