import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from "react-router";
import type { Route } from "./+types/root";
import "./app.css";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

export const links: Route.LinksFunction = () => [
  { rel: "icon", type: "image/x-icon", href: "/favicon.ico?v=20261230" },
  { rel: "icon", type: "image/png", href: "/logo-webporto.png?v=20261230" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=20261230" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="min-h-screen flex flex-col bg-(--bg-page) text-(--text-main) antialiased selection:bg-(--accent) selection:text-white">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Terjadi kesalahan";
  let details = "Halaman tidak dapat dimuat sebagaimana mestinya.";

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404 — Halaman Tidak Ditemukan" : `Error ${error.status}`;
    details =
      error.status === 404
        ? "Halaman yang kamu cari tidak tersedia atau telah dipindahkan."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight">{message}</h1>
      <p className="mt-3 text-(--text-subtle)">{details}</p>
    </main>
  );
}