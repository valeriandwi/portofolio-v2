import { ArrowRight } from "@/components/ui/icons";
import SectionLabel from "@/components/ui/section-label";
import { profile } from "@/constants/contents";

const Contact = () => {
  return (
    <footer className="site-footer" id="contact">
      <div className="foot wrap">
        <div className="foot__lead">
          <SectionLabel n={6}>Contact</SectionLabel>
          <p className="foot__title">Let&apos;s build something real</p>
          <p className="foot__avail">
            {profile.availability} · {profile.location} · {profile.timezone}
          </p>
        </div>
        <div>
          <p className="label">Email</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div>
          <p className="label">Find me</p>
          <a href={profile.website}>{profile.websiteLabel}</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.cv} download>
            Download CV (PDF)
          </a>
        </div>
        <div>
          <a className="btn" href={`mailto:${profile.email}`}>
            Send an email <ArrowRight />
          </a>
        </div>
      </div>
      <div className="wrap">
        <div className="legal">
          <span>{profile.name}</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
      <p className="wordmark wrap" aria-hidden="true">
        <span>V</span>
        <i>++</i>
        <span>P</span>
      </p>
    </footer>
  );
};

export default Contact;
