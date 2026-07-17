import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Education } from "@/components/education";
import { Skills } from "@/components/skills";
import { Certifications } from "@/components/certifications";
import { Projects } from "@/components/projects";
import { Achievements } from "@/components/achievements";
import { Contact, Footer } from "@/components/contact";
import { PageTransition } from "@/components/page-transition";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <About />
      <Experience />
      <Education />
      <Projects />
      <Certifications />
      <Skills />
      <Achievements />
      <Contact />
      <Footer />
    </PageTransition>
  );
}
