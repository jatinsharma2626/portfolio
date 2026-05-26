import { About } from "@/app/components/sections/About";
import { Contact } from "@/app/components/sections/Contact";
import { Hero } from "@/app/components/sections/Hero";
import { Projects } from "@/app/components/sections/Projects";
import { Skills } from "@/app/components/sections/Skills";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
