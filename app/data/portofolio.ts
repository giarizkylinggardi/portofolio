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
  role: "Software Developer",
  headline: "Software Developer building web & mobile applications.",
  subheadline:
    "I design and develop web and mobile applications, turning real-world requirements into practical digital solutions through thoughtful planning, development, and testing.",
  email: "giarizkylinggardi@gmail.com",
  location: "Garut, West Java, Indonesia",
  profileImage: "/project/fotoprofil.jpg",
  contactImage: "/project/foto-contact.jpg",
  cvUrl: "/CV/Gia-Rizky-Linggardi-Resume1.pdf",
  certiUrl:"https://bit.ly/sertifikatgiarizkylinggardi",
  navLinks: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Work", to: "/work" },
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
      "A web-based information system developed for Cepi Anugerah Motor to digitize motorcycle inventory management, organize vehicle specifications, and provide prospective buyers with a structured catalog and recommendation features.",
    role: "Full-Stack Developer",
    techStack: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    repoUrl: "https://github.com/giarizkylinggardi/showroom_motor.git",
    coverImage: "/project/motorcycle-showroom.mp4",
    demoVideo: "/project/motorcycle-showroom.mp4",
    caseStudy: {
      overview:
        "Developed a web-based information system for Cepi Anugerah Motor, a used motorcycle showroom in Sumedang Regency. The application improves inventory organization, simplifies motorcycle catalog management, and helps prospective buyers evaluate available motorcycles through a ranking-based recommendation system.",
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
        "Applied the Prototyping Model during development.",
        "Designed system models using UML and interface prototypes in Figma.",
        "Implemented dynamic criteria weighting and ranking with the Simple Additive Weighting (SAW) algorithm.",
        "Conducted alpha testing with Black-Box Testing and Equivalence Partitioning, followed by beta testing and deployment.",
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
    slug: "menu-catalog-website",
    title: "Menu Catalog Website",
    category: "Web Application",
    month: "March",
    year: "2026",
    featured: false,
    summary:
      "A responsive menu catalog website developed as an independent practice project, featuring menu listings, location information, WhatsApp contact details, and customizable visual themes.",
    role: "Frontend Developer",
    techStack: ["React", "JavaScript", "Vite", "Tailwind CSS"],
    repoUrl: "https://github.com/giarizkylinggardi/DapurNazwa.git",
    coverImage: "/project/menucatalog.mp4",
    demoVideo: "/project/menucatalog.mp4",
    caseStudy: {
      overview:
        "Developed a menu catalog website that presents menu information through a structured interface while keeping essential business information and contact options easy to find.",
      challenge: [
        "Organizing menu information into an accessible and user-friendly interface.",
        "Making location and WhatsApp contact details easy to locate.",
      ],
      solution: [
        "Implemented structured menu listings and a clear main page layout.",
        "Added location information and WhatsApp contact details.",
        "Implemented theme customization for visual flexibility.",
        "Built the interface using React, JavaScript, Vite, and Tailwind CSS.",
      ],
      highlights: [
        "Designed and developed the complete responsive interface.",
        "Implemented reusable React components.",
        "Integrated location and WhatsApp contact information.",
      ],
      gallery: [
        {
          src: "/project/menucatalog.mp4",
          caption: "Menu catalog website preview.",
          type: "video",
        },
      ],
    },
  },
  {
    slug: "sipkl-diskominfo-kabupaten-garut",
    title: "Web-Based Field Work Practice Information System (Garut Regency Department of Communication and Informatics)",
    category: "Web Application",
    month: "September",
    year: "2025",
    featured: true,
    summary:
      "A web-based internship management system developed during an internship at the Garut Regency Department of Communication and Informatics. It streamlines registration, document verification, internship reporting, and administrative monitoring through role-based access.",
    role: "Full-Stack Developer",
    techStack: ["Laravel 12", "PHP", "MySQL", "Tailwind CSS"],
    repoUrl: "https://github.com/giarizkylinggardi/sipkl.git",
    coverImage: "/public/project/Picture1.jpg",
    demoVideo: "/project/motorcycle-showroom.mp4",
    caseStudy: {
        overview:
          "Developed during an internship program (September 9 – October 9, 2025) at the Informatics Applications Division of the Garut Regency Department of Communication and Informatics. The system follows the iterative Rational Unified Process (RUP) methodology, covering four phases: Inception, Elaboration, Construction, and Transition. It supports three primary user roles: Students, Institutional Administrators, and Department Administrators.",
      challenge: [
        "Internship applications, document submission, and report verification were handled through separate administrative workflows.",
        "Monitoring student progress and maintaining internship records required a more structured and centralized process.",
        "Different responsibilities required clearly separated access permissions and workflows for students and administrators.",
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
  {
    slug: "news-mobile-application",
    title: "News Mobile Application",
    category: "Mobile Application",
    month: "June",
    year: "2025",
    featured: false,
    summary:
      "A Flutter-based application for Android and web platforms that provides news browsing and article management features, including authentication, category filtering, bookmarking, and profile management through REST API integration.",
    role: "Frontend & Backend Developer",
    techStack: ["Flutter", "Dart", "REST API"],
    repoUrl: "https://github.com/giarizkylinggardi/Prakmobile_Crypto.git",
    coverImage: "/project/news-mobile-app.png",
    caseStudy: {
      overview:
        "Developed a Flutter-based news application for Android and web platforms, combining news browsing with article management features. The application provides category filtering, search, bookmarking, authentication, and account management through REST API integration.",
      challenge: [
        "Delivering a consistent experience across Android and web platforms.",
        "Managing user sessions and article data through API integration.",
        "Organizing authentication, browsing, bookmarking, and account interactions.",
      ],
      solution: [
        "Designed responsive screens and navigation flows for onboarding, homepage, categories, search, and article details.",
        "Integrated REST API and authentication services using structured service classes and data models.",
        "Implemented registration, login, bookmarking, article CRUD, profile editing, and password changes.",
        "Added reusable shimmer loading widgets and custom image assets.",
      ],
      highlights: [
        "Built reusable Flutter UI components and navigation flows.",
        "Implemented authentication and article management functionality.",
        "Structured API service and data model integration.",
      ],
      gallery: [],
    },
  },
];