import type { Route } from "./+types/home";
import { Link } from "react-router";
import { profileData } from "../data/portofolio";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${profileData.name} | Full-Stack Web Developer di Garut` },
    { name: "description", content: profileData.subheadline },
  ];
}

export default function Home() {
  return (
    <main className="home-landing">
      <div className="home-landing__inner">
        <section className="home-landing__intro" aria-labelledby="home-title">
          <p className="home-landing__name">{profileData.name}</p>
          <h1 className="home-landing__title" id="home-title">
            Programmer & Full-Stack
            <br />
            <em>Developer.</em>
          </h1>
          <p className="home-landing__description">
            I design and build web applications, transforming real-world user needs into meaningful digital experiences.
          </p>
          <p className="home-landing__note">
            Systems. <span>Develop.</span> Deploy.
          </p>
        </section>

        <nav className="home-landing__nav" aria-label="Navigasi utama">
          <Link className="home-landing__link" to="/work">
            <span className="home-landing__link-title">Work</span>
            <span className="home-landing__link-caption">Selected projects</span>
          </Link>
          <Link className="home-landing__link" to="/about">
            <span className="home-landing__link-title">About</span>
            <span className="home-landing__link-caption">
              The person &amp; the practice
            </span>
          </Link>
          <Link className="home-landing__link" to="/contact">
            <span className="home-landing__link-title">Contact</span>
            <span className="home-landing__link-caption">
              Start a conversation
            </span>
          </Link>
        </nav>

        <footer className="home-landing__footer">
          <p className="home-landing__copyright">
            <strong>{profileData.name}.</strong>
            <span>© {new Date().getFullYear()}</span>
          </p>
          <p className="home-landing__location">{profileData.location}</p>
          <nav className="home-landing__socials" aria-label="Profil sosial">
            {profileData.socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noreferrer"
              >
                {social.label}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </main>
  );
}