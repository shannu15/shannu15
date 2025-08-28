export const siteConfig = {
  name: "Shanmukhi Sudha Tirivedhi",
  role: "Full Stack AI Engineer",
  tagline: "Building elegant, scalable AI-powered products",
  location: "New Jersey, USA",
  email: "shanmu152001@gmail.com",
  phone: "+1-201-936-3741",
  github: "https://github.com/shannu15",
  linkedin:
    "https://www.linkedin.com/in/shanmukhi-sudha-tiriveedhi-3020351b3/",
  resumeUrl: "/resume.pdf",
};

export type Skill = {
  name: string;
  category: "Languages" | "Frameworks" | "AI/ML" | "Cloud" | "Tools";
};

export const skills: Skill[] = [
  { name: "Python", category: "Languages" },
  { name: "Java", category: "Languages" },
  { name: "TypeScript", category: "Languages" },
  { name: "C++", category: "Languages" },
  { name: "SQL", category: "Languages" },
  { name: "Next.js", category: "Frameworks" },
  { name: "React", category: "Frameworks" },
  { name: "Node.js", category: "Frameworks" },
  { name: "Express", category: "Frameworks" },
  { name: "Tailwind CSS", category: "Frameworks" },
  { name: "PyTorch", category: "AI/ML" },
  { name: "TensorFlow", category: "AI/ML" },
  { name: "OpenAI", category: "AI/ML" },
  { name: "LangChain", category: "AI/ML" },
  { name: "RAG", category: "AI/ML" },
  { name: "AWS", category: "Cloud" },
  { name: "Azure", category: "Cloud" },
  { name: "GCP", category: "Cloud" },
  { name: "Docker", category: "Tools" },
  { name: "Kubernetes", category: "Tools" },
  { name: "Git", category: "Tools" },
  { name: "Jira", category: "Tools" },
];

export type Project = {
  title: string;
  period?: string;
  description: string;
  highlights?: string[];
  tech?: string[];
  image?: string;
  repo?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "AI Travel Agent – Intelligent Trip Planner",
    period: "Oct 2024 – Dec 2024",
    description:
      "Customized an open-source travel assistant using LLMs and RAG for itinerary design; 80% faster planning and semantic retrieval across 1M+ locations in under 5s.",
    tech: ["Next.js", "Python", "RAG", "OpenAI", "LangChain"],
    image: "/projects/travel-agent.png",
    repo: "",
    demo: "",
  },
  {
    title: "Brain Tumor Detection using AI",
    period: "Feb 2024 – May 2024",
    description:
      "Built a CNN model in Python achieving 98.9% accuracy; optimized backend systems for efficient clinical interactions and 25% faster response times.",
    tech: ["Python", "TensorFlow", "Keras"],
    image: "/projects/brain-tumor.png",
  },
  {
    title: "Woody’s Automotive Online Application Portal",
    period: "Jan 2023 – Apr 2023",
    description:
      "Created a scalable full‑stack solution with React, MySQL, .NET Core; supported 500+ concurrent users and automated backend operations.",
    tech: ["React", "MySQL", ".NET Core", "Azure"],
    image: "/projects/woodys.png",
  },
];

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    company: "RKPharmaINC",
    role: "Full Stack AI Engineer",
    location: "New Jersey, USA",
    period: "Jan 2024 – May 2025",
    bullets: [
      "Developed a healthcare automation solution integrating a GenAI chatbot with Azure Cognitive Services, LLM pipelines, and RAG; reduced query resolution times by 30% and improved service efficiency by 30%.",
      "Orchestrated front‑end and back‑end API integrations using JavaScript, Angular, Logic Apps, SQL, REST; reduced pipeline latency from 5s to under 2s.",
      "Streamlined ML CI/CD for healthcare predictive analytics with Python, PyTorch, TensorFlow; cut model deployment from 5 days to 1 day while mentoring interns.",
    ],
  },
  {
    company: "CSS CORP",
    role: "Engineer Trainee – Networking",
    location: "Chennai, India",
    period: "Jan 2022 – Dec 2022",
    bullets: [
      "Automated TCP/IP network configuration, routing, and switch tasks using Scapy, Nmap, and Java; reduced manual effort by 30+ hours per month.",
      "Built APIs for LAN/WAN monitoring, DNS/DHCP status, and firewall checks; cut errors by 25%.",
    ],
  },
  {
    company: "VERZEO",
    role: "Cybersecurity & Full‑Stack Intern",
    location: "Chennai, India",
    period: "Mar 2021 – Aug 2021",
    bullets: [
      "Created ML dashboards with Python to detect breaches (85%+ accuracy) and reduced response time by 40%.",
      "Engineered full‑stack security modules with RESTful services and SQL; lowered security vulnerabilities by 60%.",
    ],
  },
];

export type Education = {
  school: string;
  credential: string;
  location: string;
  period: string;
  notes?: string;
};

export const education: Education[] = [
  {
    school: "New Jersey Institute of Technology (NJIT)",
    credential: "Master of Science in Computer Science (GPA 3.5)",
    location: "Newark, NJ",
    period: "Jan 2023 – Dec 2024",
  },
  {
    school: "Vignan Nirula Institute of Technology and Sciences for Women",
    credential: "Bachelor of Technology in Computer Science (GPA 8.37/10)",
    location: "AP, India",
    period: "Aug 2018 – Jun 2022",
  },
];

export const bio = `Experienced software engineer with scalable solutions expertise, achieving a 30% boost in
system performance and reducing data processing time by 80%. Proficient in Java, Python, cloud
technologies, and full‑stack development, with strong focus on machine learning to solve complex
business challenges.`;

