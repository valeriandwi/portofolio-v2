import Image from "next/image";
import { ArrowUpRight, StackList } from "@/components/ui/icons";
import Reveal from "@/components/ui/reveal";
import SectionLabel from "@/components/ui/section-label";
import { sideProjects } from "@/constants/contents";

const SideProjects = () => {
  return (
    <section className="side wrap" id="side-projects">
      <SectionLabel n={4}>Side Projects</SectionLabel>
      <Reveal className="side__grid">
        {sideProjects.map(
          ({ label, title, description, stack, image, links }) => (
            <article className="sp" key={title}>
              <div
                className="sp__media"
                data-credited={image.credit ? "" : undefined}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 820px) 100vw, 50vw"
                  style={
                    image.position
                      ? { objectPosition: image.position }
                      : undefined
                  }
                />
              </div>
              {image.credit && (
                <small className="sp__credit">{image.credit}</small>
              )}
              <div className="sp__text">
                <span className="label">{label}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <StackList items={stack} />
                <div className="sp__links">
                  {links.map(({ href, label }) => (
                    <a
                      key={href}
                      className="sp__link"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {label} <ArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          )
        )}
      </Reveal>
    </section>
  );
};

export default SideProjects;
