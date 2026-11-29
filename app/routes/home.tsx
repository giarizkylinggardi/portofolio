import type { Route } from "./+types/home";
import { Hero } from "../components/Hero";
import { FeaturedProjects } from "../components/FeaturedProjects";
import { profileData } from "../data/portofolio";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${profileData.name} — Portfolio` },
    { name: "description", content: profileData.subheadline },
  ];
}

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedProjects />
    </main>
  );
}