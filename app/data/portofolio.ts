export interface ProjectMedia {
  src: string;
  caption: string;
  type?: "image" | "video";
}
export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  month: string;
  year: string;
  summary: string;
  role: string;
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  coverImage: string;
  demoVideo?: string;
  featured?: boolean;
  caseStudy: {
    overview: string;
    challenge: string[];
    solution: string[];
    highlights: string[];
    gallery: { src: string; caption: string }[];
  };
}

export const profileData = {
  name: "Gia Rizky Linggardi",
  headline: "Programmer & Full-Stack Web Developer",
  subheadline:
    "Eager to Learn, Quick to Adapt, and Ready to Contribute",
  email: "giarizkylinggardi@gmail.com",
  location: "Garut, West Java, Indonesia",
  profileImage: "/public/project/fotoprofil.jpg",
  contactImage: "/public/project/foto-contact.jpg",
  cvUrl: "/public/CV/Gia-Rizky-Linggardi-Resume.pdf",
  navlinks: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Projects", to: "/projects" },
    { label: "Contact", to: "/contact" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/giarizkylinggardi" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gia-rizky-linggardi" },
  ],
};

export const projectsData: ProjectItem[] = [
  {
    slug: "Motorcycle-Showroom-Information-and-Recommendation-System",
    title: "Web-Based Used Motorcycle Showroom Information and Recommendation System",
    category: "Web Application",
    month: "August",
    year: "2026",
    featured: true,
    summary:
      "Design and develop an information system for the Cepi Anugerah Motor used motorcycle showroom in Sumedang Regency to digitize inventory tracking, manage product specifications and catalog display status, dynamically adjust the weighting of criteria, and provide a general catalog and ranking-based recommendation features with various criteria for prospective buyers.",
    role: "Full-Stack Developer",
    techStack: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    repoUrl: "https://github.com/giarizkylinggardi/showroom_motor.git",
    coverImage: "/public/project/katalog-publik.png",
    demoVideo: "/public/project/motorcycle-showroom.mp4",
    caseStudy: {
      overview:
        "Designed and Developed a web-based information system to digitize motorcycle showroom operations and help prospective buyers find suitable used motorcycles",
      challenge: [
        "Manual inventory management and vehicle data recording.",
        "Limited accessibility of motorcycle information.",
        "Difficulty comparing vehicles based on multiple criteria.",
      ],
      solution:[
        "Built an admin dashboard for managing motorcycle inventory and specifications.",
        "Developed a public motorcycle catalog with detailed vehicle information.",
        "Integrated the SAW algorithm to generate motorcycle recommendations based on five criteria.",
        "Implemented dynamic criteria weighting for flexible recommendation priorities.",
      ],
      highlights: [
        "Dynamic motorcycle recommendation system using SAW.",
        "Centralized inventory and catalog management.",
        "Black-Box Testing: All tested functional scenarios passed.",
        "Usability evaluation: SUS score of 71.16 from 28 respondents",
      ],
      gallery: [
        {
          src: "/public/project/motorcycle-showroom.mp4",
          caption: "Preview alur utama aplikasi web showroom motor",
          type : "video",
        },
      ],
    },
  },
];