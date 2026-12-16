import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Pipeline from "@/components/Pipeline";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Providers from "@/components/Providers";

export default function Home() {
  return (
    <Providers>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Expertise />
        <Pipeline />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </Providers>
  );
}
