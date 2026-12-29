import { profileData } from "../data/portofolio";

export default function ContactPage() {
  return (
    <main>
      <section className="contact-hero" aria-labelledby="contact-title">
        <img
          className="contact-hero__image"
          src={profileData.contactImage}
          alt=""
        />
        <div className="contact-hero__shade" aria-hidden="true" />

        <div className="contact-hero__content">
          <p className="contact-hero__eyebrow">Contact</p>
          <h1 className="contact-hero__title" id="contact-title">
            Let&apos;s <em>talk.</em>
          </h1>
          <p className="contact-hero__intro">
            Interested in web or mobile application development, exploring new opportunities, or discussing ideas about software engineering? Feel free to reach out.
          </p>

          <a className="contact-hero__email" href={`mailto:${profileData.email}`}>
            {profileData.email}
          </a>

          <nav className="contact-hero__socials" aria-label="Tautan kontak">
            {profileData.socials.map((social) => (
              <a
                className="contact-social"
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Kunjungi profil ${social.label}`}
                title={social.label}
              >
                {social.label === "GitHub" ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .7 2.62.5 3.26.38.1-.72.4-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.03.76 2.08v3.61c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-14a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 18v-7.5H5.85V18h2.49ZM7.1 9.48a1.44 1.44 0 1 0-.02-2.88 1.44 1.44 0 0 0 .02 2.88ZM18.15 18v-4.1c0-2.2-1.18-3.22-2.76-3.22a2.38 2.38 0 0 0-2.15 1.18v-1.01h-2.49V18h2.49v-4.18c0-1.1.21-2.16 1.57-2.16 1.34 0 1.35 1.25 1.35 2.23V18h1.99Z"
                    />
                  </svg>
                )}
                <span>{social.label}</span>
                <span className="contact-social__arrow" aria-hidden="true">
                </span>
              </a>
            ))}
            <a
              className="contact-social"
              href={profileData.cvUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Buka CV dalam format PDF"
              title="CV (PDF)"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M6 3.75h8l4 4V20.25H6zM14 3.75v4h4M9 12h6M9 15h6"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.6"
                />
              </svg>
              <span>CV</span>
              <span className="contact-social__arrow" aria-hidden="true"></span>
            </a>
          </nav>
        </div>

        <p className="contact-hero__aside">
          {profileData.location}
        </p>
      </section>
    </main>
  );
}