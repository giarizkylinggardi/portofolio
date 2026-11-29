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
  certiUrl?: string;
  coverImage: string;
  demoVideo?: string;
  featured?: boolean;
  caseStudy: {
    overview: string;
    challenge: string[];
    solution: string[];
    highlights: string[];
    gallery: ProjectMedia[];
  };
}

export const profileData = {
  name: "Gia Rizky Linggardi",
  role: " Programmer & Full-Stack Web Developer",
  headline: "Saya membangun aplikasi web untuk kebutuhan nyata.",
  subheadline:
    "Full-Stack Web Developer di Garut, Jawa Barat. Saya merancang sistem informasi, dashboard, dan katalog digital menggunakan Laravel, PHP, MySQL, serta React.",
  email: "giarizkylinggardi@gmail.com",
  location: "Garut, West Java, Indonesia",
  profileImage: "/project/fotoprofil.jpg",
  contactImage: "/project/foto-contact.jpg",
  cvUrl: "/CV/Gia-Rizky-Linggardi-Resume.pdf",
  certiUrl:"https://bit.ly/sertifikatgiarizkylinggardi",
  navLinks: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Projects", to: "/work" },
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
    coverImage: "/project/katalog-publik.png",
    demoVideo: "/project/motorcycle-showroom.mp4",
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
          src: "/project/motorcycle-showroom.mp4",
          caption: "Preview alur utama aplikasi web showroom motor",
          type : "video",
        },
      ],
    },
  },
  {
    slug: "sipkl-diskominfo-kabupaten-garut",
    title: "SIPKL — Web-Based Field Work Practice Information System (Garut Regency Department of Communication and Informatics)",
    category: "Web Application",
    month: "September",
    year: "2025",
    featured: true,
    summary:
      "A web-based internship management application designed to digitize the entire internship process, from registration and document verification to department placement, weekly and final report monitoring, and the downloading of internship completion certificates for students at the Garut Regency Department of Communication and Informatics.",
    role: "Full-Stack Developer",
    techStack: ["Laravel 12", "PHP", "MySQL", "Tailwind CSS"],
    repoUrl: "https://github.com/giarizkylinggardi/sipkl.git",
    coverImage: "/public/project/Picture1.jpg",
    demoVideo: "/project/motorcycle-showroom.mp4",
    caseStudy: {
        overview:
          "Developed during an internship program (September 9 – October 9, 2025) at the Informatics Applications Division of the Garut Regency Department of Communication and Informatics. The system follows the iterative Rational Unified Process (RUP) methodology, covering four phases: Inception, Elaboration, Construction, and Transition. It supports three primary user roles: Students, Institutional Administrators, and Department Administrators.",
      challenge: [
        "Manual Administrative Processes: Internship applications, physical document submission (such as campus recommendation letters and Bakesbangpol letters), participant recording, and previous report verification are conducted manually and separately.",
        "Unstructured Monitoring & Archiving: The lack of an integrated system has the potential to slow down verification, cause duplication or data entry errors, and make it difficult to monitor student progress and archive documents.",
        "Scope & System Limitations: The coverage is focused on the data entry and reporting workflow for student internships, while the issuance of response letters from institutions still follows conventional methods, and testing concludes with internal alpha testing before handing over the source code.",
      ],
      solution:[
        "End-to-End PKL Digitalization: Providing a digital workflow from student registration/login, queue management, document upload, weekly and final reporting, status notifications, to downloading the Internship Completion Certificate (SK).",
        "Role-Based Access Control (3 Roles): Separating access rights and workflows between Students, Institutional Administrators (queue verification & documents, department placement, admin/department management, archiving & uploading certificates), and Department Administrators (placement confirmation, weekly/final report verification, quota management).",
        "Measurable Functional Validation: Testing all core features using Black Box Testing with Equivalence Partitioning techniques on valid and invalid input scenarios before submitting the source code to the internal Git repository.",
      ],
      highlights: [
        "System Modeling: Completed with Use Case Diagram, Activity Diagram, Sequence Diagram, Class Diagram, and interface mockups in Figma.",
        "Equivalence Partitioning Testing: Identified 12 test scenario groups (EP.1-EP.12) validating mandatory input rules, file formats (.pdf/.docx), date ranges, verification statuses, and notifications.",
        "Source Code Handover: The final deliverable was submitted as source code to the internal Git repository of the Garut Regency Department of Communication and Informatics as a foundation for future development (e.g., SMK student support, email verification, and digital response letters).",
      ],
      gallery: [
        {
          src: "/public/project/Picture1.jpg",
          caption: "Discussion with the field supervisor regarding the requirements of the internship information system.",
          type : "image",
        },
      ],
    },
  },
];