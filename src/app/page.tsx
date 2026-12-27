import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import FeaturedWork from "@/components/FeaturedWork";
import Skills from "@/components/Skills";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-obsidian focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <div className="bg-canvas">
        <Navbar />
      </div>

      <main>
        <Hero />
        <About />
        <Services />
        <FeaturedWork />
        <Skills />
        <Process />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
