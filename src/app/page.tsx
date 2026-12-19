import Nav from "@/components/Nav";
import Starfield from "@/components/Starfield";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import SkillMarquee from "@/components/sections/SkillMarquee";
import Work from "@/components/sections/Work";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Starfield />
      <Nav />
      <main>
        <Hero />
        <SkillMarquee />
        <About />
        <Work />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
