import { Hero } from "@/components/Hero";
import { WorkGrid } from "@/components/WorkGrid";
import { Experience } from "@/components/Experience";
import { Capabilities } from "@/components/Capabilities";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkGrid />
      <Experience />
      <Capabilities />
      <About />
      <Contact />
    </>
  );
}
