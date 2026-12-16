import Reveal from "@/components/ui/reveal";
import SectionLabel from "@/components/ui/section-label";
import { ownership } from "@/constants/contents";

const AboutMe = () => {
  return (
    <section className="about wrap" id="about">
      <SectionLabel n={3}>About</SectionLabel>
      <Reveal className="about__body">
        <p className="statement">
          I take technical ownership of frontend work, from code reviews and
          performance optimization to full delivery: SIT and UAT through
          production and post-release support.
        </p>
        <div>
          <p className="label">What I own on a team</p>
          <div className="stats">
            {ownership.map((text, i) => (
              <div className="stat" key={text}>
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <em>{text}</em>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default AboutMe;
