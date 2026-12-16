import SectionLabel from "@/components/ui/section-label";
import { featuredWorks } from "@/constants/contents";
import ListProject from "./ListProject";

const Projects = () => {
  return (
    <section className="works wrap" id="work">
      <SectionLabel n={1}>Work</SectionLabel>
      {featuredWorks.map((work, index) => (
        <ListProject {...work} index={index + 1} key={work.title} />
      ))}
    </section>
  );
};

export default Projects;
