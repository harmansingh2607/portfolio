export const profile = {
  name: "Harmandeep Singh",
  role: "Software Engineer",
  location: "India",
  tagline:
    "I build software end to end — from the data layer and APIs to the systems and automation around them. Give me a problem and I'll ship the whole thing.",
  email: "hs377750@gmail.com",
  phone: "+91 70422 40242",
  socials: [
    { label: "GitHub", href: "https://github.com/harmansingh2607" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harman2001/" },
    { label: "Email", href: "mailto:hs377750@gmail.com" },
  ],
};

export const about = [
  "I'm a software engineer who likes owning problems end to end — designing the system, writing the services and APIs, wiring up the data, and shipping it to production.",
  "My work spans document processing, automation, ML and LLM pipelines, and the infrastructure that ties them together. Whatever the stack or the layer, I'm comfortable picking it up and figuring it out.",
  "I care about reliability, readable systems, and getting things across the finish line.",
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  stack: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "Scry AI",
    role: "Python Developer",
    period: "Feb 2026 — Present",
    stack: "Python · FastAPI · NLP · PostgreSQL",
    points: [
      "Building backend services for the Equity Relations Model Automation feature in Collatio, automating financial data extraction and model population from annual reports.",
      "Engineered end-to-end pipelines to parse, classify, and transform unstructured financial documents into structured datasets.",
      "Designed intelligent document workflows that adapt to varied report formats and improve extraction accuracy.",
      "Built and optimized RESTful APIs connecting automation modules, databases, and internal platforms.",
    ],
  },
  {
    company: "SparkEighteen Pvt Ltd",
    role: "Backend Engineer",
    period: "Jan 2024 — Jan 2026",
    stack: "Python · Django · FastAPI · AWS · Redis · MongoDB",
    points: [
      "Developed scalable backend systems and REST APIs for a Fortune 10 US healthcare client, ensuring secure and reliable data processing.",
      "Built ETL, validation, and automation utilities across PostgreSQL, MySQL, and Redshift, reducing operational issues by 45%.",
      "Optimized SQL queries and processing workflows, cutting execution time for critical services.",
      "Built an internal RAG-based AI assistant integrating LLM pipelines with backend retrieval to automate repetitive HR queries.",
    ],
  },
  {
    company: "Unicloud",
    role: "Backend & Python Developer Intern",
    period: "Aug 2023 — Jan 2024",
    stack: "Python · Flask · AWS · REST APIs",
    points: [
      "Developed backend modules and automation scripts for document processing and data management workflows.",
      "Built Flask REST APIs to integrate ML outputs — fraud detection and risk scoring — into client-facing systems.",
      "Integrated OCR pipelines that reduced manual review effort by 50%.",
      "Supported deployment and monitoring of backend apps on AWS and GCP.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages & Frameworks",
    items: ["Python", "SQL", "FastAPI", "Django", "Flask", "REST APIs"],
  },
  {
    group: "Data & Storage",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redshift", "Redis"],
  },
  {
    group: "Cloud & Tooling",
    items: ["AWS", "GCP", "Docker", "CI/CD", "Git", "Linux"],
  },
  {
    group: "Libraries & ML",
    items: ["Pandas", "NumPy", "Scikit-learn", "OCR", "NLP", "RAG / LLM Pipelines"],
  },
];

export const education = {
  school: "Thapar Institute of Engineering & Technology",
  degree: "B.Tech, Electronics & Computer Engineering",
  period: "2019 — 2023",
  detail: "CGPA 8.11",
};
