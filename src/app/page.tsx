import AboutMe from "@/features/AboutMe";
import Contact from "@/features/Contact";
import Introduction from "@/features/Introduction";
import Projects from "@/features/Projects";
import SideProjects from "@/features/Projects/SideProjects";
import TechnologyStacks from "@/features/Projects/TechnologyStacks";
import WorkExperience from "@/features/WorkExperience";

export default function Home() {
  return (
    <>
      <Introduction />
      <main>
        <Projects />
        <WorkExperience />
        <AboutMe />
        <SideProjects />
        <TechnologyStacks />
      </main>
      <Contact />
    </>
  );
}
