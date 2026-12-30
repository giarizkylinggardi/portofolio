import type { Route } from "./+types/home";
import { Link } from "react-router";
import { profileData } from "../data/portofolio";
import { Reveal } from "../components/Reveal";
import { SweepText } from "../components/SweepText";

export function meta({}: Route.MetaArgs) {
  return [
    { logo: `${profileData.logo}` },
    { title: `${profileData.name} | Software Developer` },
    { name: "description", content: profileData.subheadline },
  ];
}

export default function Home() {
  return (
    <main className="home-landing">
      <div className="home-landing__inner">
        <section className="home-landing__intro" aria-labelledby="home-title">
          <Reveal>
            <p className="home-landing__name">{profileData.name}</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="home-landing__title" id="home-title">
              <SweepText>Software Developer</SweepText>
              <br />
              <em><SweepText delay={140}>Building Web &amp; Mobile Applications.</SweepText></em>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="home-landing__description">
              I design and develop web and mobile applications, turning real-world requirements into practical digital solutions through thoughtful planning, development, and testing.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <p className="home-landing__note">
              Analyze. <span>Build.</span> Improve.
            </p>
          </Reveal>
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