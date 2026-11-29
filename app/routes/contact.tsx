import { useState } from "react";
import { profileData } from "../data/portofolio";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-14 md:py-20">
      <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        Contact
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-4xl">
        Mari Terhubung
      </h1>
      <p className="mt-2 max-w-xl text-sm text-[var(--text-subtle)] sm:text-base">
        Punya ide proyek, kolaborasi, atau pertanyaan? Kirim pesan atau hubungi langsung melalui kanal berikut.
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
            <img
              src={profileData.contactImage}
              alt={`Kontak ${profileData.name}`}
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-sm">
            <p className="text-xs font-medium text-[var(--text-subtle)]">Email</p>
            <a
              href={`mailto:${profileData.email}`}
              className="font-mono-tech mt-1 block font-medium text-[var(--accent)] hover:underline"
            >
              {profileData.email}
            </a>

            <div className="mt-4 flex flex-wrap gap-4">
              {profileData.socials.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono-tech text-xs font-medium text-[var(--text-main)] hover:text-[var(--accent)]"
                >
                  {item.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <div>
              <label className="block text-xs font-semibold text-[var(--text-main)]">
                Nama
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama kamu"
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-main)] outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-main)]">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-main)] outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-main)]">
                Pesan
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ceritakan kebutuhan atau pesanmu..."
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-main)] outline-none focus:border-[var(--accent)]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Kirim Pesan
            </button>

            {submitted && (
              <p className="rounded-xl bg-[var(--accent-soft)] p-3 text-xs font-medium text-[var(--accent)]">
                Pesan sudah tercatat di tampilan form. Untuk pengiriman email otomatis ke inbox, form ini bisa dihubungkan ke layanan seperti Formspree atau API endpoint.
              </p>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}