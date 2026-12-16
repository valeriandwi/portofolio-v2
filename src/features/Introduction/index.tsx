import Image from "next/image";
import { ArrowRight, Download, GitHub, LinkedIn } from "@/components/ui/icons";
import { heroStats, profile } from "@/constants/contents";
import Nav from "./Nav";

const Introduction = () => {
  return (
    <header className="hero" id="top">
      <div className="grain" />
      <Nav />
      <div className="hero__main wrap">
        <div className="hero__text">
          <h1>
            <span className="line">
              <span>Valerian</span>
            </span>
            <span className="line">
              <span>Dwi Purnomo</span>
            </span>
          </h1>
          <p className="hero__sub">
            Software Engineer building enterprise-scale React and Next.js
            applications, and running my own products end to end.
          </p>
          <div className="hero__cta">
            <a className="btn" href={profile.cv} download>
              Download CV <Download />
            </a>
            <a className="btn btn--ghost" href="#contact">
              Get in touch <ArrowRight />
            </a>
            <a
              className="btn btn--ghost btn--icon"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedIn />
            </a>
            <a
              className="btn btn--ghost btn--icon"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <GitHub />
            </a>
          </div>
          <div className="strip">
            {heroStats.map(({ value, label }) => (
              <div className="chip" key={label}>
                <b>{value}</b>
                <small>{label}</small>
              </div>
            ))}
          </div>
        </div>
        <figure className="hero__photo">
          <Image
            src="/valerian-cutout.webp"
            alt="Portrait of Valerian Dwi Purnomo"
            width={1080}
            height={1080}
            sizes="(max-width: 820px) 90vw, 36vw"
            priority
            quality={60}
          />
        </figure>
      </div>
    </header>
  );
};

export default Introduction;
