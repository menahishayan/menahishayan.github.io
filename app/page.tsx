import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import StatsBanner from "@/components/sections/StatsBanner";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Speaking from "@/components/sections/Speaking";
import OpenSource from "@/components/sections/OpenSource";
import Press from "@/components/sections/Press";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navigation />
      <Hero />
      <StatsBanner />
      <About />
      <Experience />
      <Press />
      <OpenSource />
      <Speaking />
      <Testimonials />
      <Contact />
    </main>
  );
}
