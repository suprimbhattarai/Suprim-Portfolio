import resumeFile from "../assets/Suprim_Bhattarai_Resume_2027.pdf";
import sipCover from "../assets/sipndip.png";
import myclistalImage from "../assets/myclistal1.png";
import homesphereImage from "../assets/homesphere.png";
import roomsewaImage from "../assets/room.png";
import buyEAppImage from "../assets/buyeapp.png";
import eatEaseImage from "../assets/eat2.png";
import emisCover from "../assets/emis-cover.svg";
import palmMindImage from "../assets/palm-mind.png";
import semanticRetrievalImage from "../assets/semantic-retrieval.png";
import secureAgentImage from "../assets/secure-agent.png";

export const profile = {
  name: "Suprim Bhattarai",
  role: "Junior Full Stack Developer",
  location: "Kathmandu, Nepal",
  email: "suprimbhattarai2004@gmail.com",
  phone: "+977 9749235700",
  website: "https://suprimbhattarai.com.np",
  linkedin: "https://www.linkedin.com/in/suprim-bhattarai-494441226/",
  github: "https://github.com/suprimbhattarai",
  instagram: "https://www.instagram.com/suprimbhattarai/",
  chess: "https://www.chess.com/member/suprimbhattarai",
  spotify: "https://open.spotify.com/user/th7zdpbegkhmmwcdg9rmex4se",
  x: "https://x.com/suprimbhattara1",
  youtube: "https://www.youtube.com/@suprimbhattarai",
  resume: resumeFile,
};

export const experiences = [
  {
    company: "MansaTech Group",
    location: "Remote · Auckland, New Zealand",
    role: "Full Stack Developer Intern → Junior Full Stack Developer",
    period: "Sep 2025 — Oct 2026",
    website: "https://mansatechgroup.com",
    points: [
      "Engineer backend services with Node.js, Express.js, and MongoDB for production web applications.",
      "Design secure REST APIs using JWT authentication and role-based access control.",
      "Deploy and manage AWS infrastructure with Docker and GitHub Actions CI/CD pipelines.",
      "Build responsive product features with React, TypeScript, and Tailwind CSS.",
    ],
  },
  {
    company: "New Summit College Incubation Center",
    location: "Kathmandu, Nepal",
    role: "Backend Developer",
    period: "Dec 2024 — Jun 2025",
    website: "https://newsummit.edu.np",
    points: [
      "Developed and tested REST APIs with authentication, request validation, and structured error handling.",
      "Designed relational data models and implemented efficient CRUD operations using an ORM.",
      "Focused on API reliability, security, and maintainability through clean, structured code.",
    ],
  },
];

export const projects = [
  {
    number: "01",
    name: "Secure AI Agent & MCP Reliability Framework",
    type: "AI · Agent security research",
    image: secureAgentImage,
    description:
      "A security-focused AI agent framework using Claude, LangGraph, and MCP. Focuses on deny-by-default tool access, schema validation, prompt injection defenses, human approval, and audit logging, with controlled tool-poisoning experiments planned.",
    stack: [
      "Python",
      "FastAPI",
      "Claude",
      "LangGraph",
      "MCP",
      "PostgreSQL",
      "React",
    ],
    link: "https://github.com/suprimbhattarai/Secure-AI-Agent-MCP-Reliability-Framework",
    linkLabel: "View GitHub repository",
    note: "In progress",
  },
  {
    number: "02",
    name: "Palm Mind AI Assistant",
    type: "AI · RAG document assistant",
    image: palmMindImage,
    description:
      "A document assistant with a custom RAG pipeline that answers questions from uploaded files and provides source references. Includes a conversational booking workflow and automated tests covering booking, chat, and document features.",
    stack: ["FastAPI", "React", "Qdrant", "PostgreSQL", "Redis", "RAG"],
    link: "https://github.com/suprimbhattarai",
    linkLabel: "View GitHub profile",
    note: "Retrieval augmented generation",
  },
  {
    number: "03",
    name: "Multilingual Semantic Retrieval Engine",
    type: "AI · Semantic search",
    description:
      "A multilingual search engine supporting English, Nepali, Romanized Nepali, and mixed-language queries. Improved Recall@5 from 0.39 with keyword search to 0.72 using hybrid search in a small pilot evaluation.",
    stack: [
      "Python",
      "FastAPI",
      "FAISS",
      "Sentence Transformers",
      "Hybrid Search",
    ],
    image: semanticRetrievalImage,
    link: "https://github.com/suprimbhattarai",
    linkLabel: "View GitHub profile",
    note: "Recall@5: 0.72",
  },
  {
    number: "04",
    name: "BuyeApp",
    type: "AI · Sustainability hackathon",
    description:
      "An LLM-powered ingredient scanner that analyzes food ingredients for potential health concerns. Presented at a sustainability hackathon.",
    stack: ["Django", "React", "LLM Integration"],
    image: buyEAppImage,
    imageAlt: "AI-themed illustration from the original portfolio assets",
    link: "https://github.com/suprimbhattarai",
    linkLabel: "View GitHub profile",
    note: "Generative AI project",
  },
  {
    number: "05",
    name: "Sip-n-Dip",
    type: "Commercial platform",
    description:
      "A live full-stack solution with separate consumer and administration experiences, deployed to AWS behind Nginx.",
    stack: ["MERN", "AWS", "Nginx", "Docker"],
    image: sipCover,
    imageAlt: "Abstract cover image for a commercial platform project",
    link: "https://sipndip.nz",
    linkLabel: "Visit live platform",
    note: "Production deployment",
  },
  {
    number: "06",
    name: "MyClistal",
    type: "Client & service portal",
    description:
      "A financial client portal for secure file submission and verification, task scheduling, progress tracking, and real-time communication.",
    stack: ["MongoDB", "Express", "React", "Node.js", "WebSockets"],
    image: myclistalImage,
    imageAlt: "MyClistal client portal screenshot",
    link: "https://myclistalbysuprim.vercel.app/",
    linkLabel: "Explore project",
    note: "Client-facing product",
  },
  {
    number: "07",
    name: "HomeSphere",
    type: "Service booking platform",
    description:
      "A platform connecting customers with verified tradespeople, featuring JWT authentication, booking management, and two-way real-time interaction.",
    stack: ["MERN", "JWT", "WebSockets"],
    image: homesphereImage,
    imageAlt: "HomeSphere home page screenshot",
    link: "https://homesphere.co.nz",
    linkLabel: "Visit live platform",
    note: "Real-time experience",
  },
  {
    number: "08",
    name: "EAT EASE",
    type: "Restaurant seat booking",
    description:
      "A restaurant booking system with real-time seat availability, role-based access control, and end-to-end booking management.",
    stack: ["Django", "React", "MySQL"],
    image: eatEaseImage,
    imageAlt: "Restaurant booking interface screenshot",
    link: "https://suprimprojects.carrd.co/",
    linkLabel: "View project overview",
    note: "Booking workflow",
  },
  {
    number: "09",
    name: "EMIS",
    type: "Education management system",
    description:
      "An Education Management Information System supported by Django REST APIs, role-based access control, and complete CRUD workflows.",
    stack: ["Django", "MySQL", "REST API", "RBAC"],
    image: emisCover,
    imageAlt: "Illustrated education management dashboard cover",
    link: "https://github.com/suprimbhattarai",
    linkLabel: "View GitHub profile",
    note: "Backend-focused system",
  },
  {
    number: "10",
    name: "Roomsewa",
    type: "Responsive web experience",
    description:
      "A responsive room-rental landing page designed around clear information, usability, and a focused property-search experience.",
    stack: ["React", "Tailwind CSS", "UI/UX"],
    image: roomsewaImage,
    imageAlt: "Roomsewa room rental website screenshot",
    link: "https://roomsewa.com.np",
    linkLabel: "Visit website",
    note: "Responsive design",
  },
];

export const skillGroups = [
  {
    label: "Languages",
    subtitle: "The building blocks",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "C#",
      "C / C++",
      "SQL",
    ],
  },
  {
    label: "Frontend",
    subtitle: "Interfaces & experience",
    skills: [
      "React.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Context API",
      "Responsive UI",
    ],
  },
  {
    label: "Backend & APIs",
    subtitle: "Application logic",
    skills: [
      "Node.js",
      "Express.js",
      "Django REST",
      "ASP.NET Core MVC",
      "REST APIs",
      "WebSockets",
      "JWT",
      "RBAC",
    ],
  },
  {
    label: "Data, cloud & tools",
    subtitle: "Shipping reliable software",
    skills: [
      "MongoDB",
      "MySQL",
      "AWS EC2 / S3 / IAM",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "Git",
      "Swagger",
    ],
  },
  {
    label: "AI & CS foundations",
    subtitle: "What I am exploring",
    skills: [
      "RAG",
      "Automations",
      "MCP",
      "LLM Integration",
      "Prompt Engineering",
      "Data Structures",
      "OOP",
      "System Design",
      "UML",
    ],
  },
];

export const education = [
  {
    level: "Undergraduate",
    qualification: "B.Sc. in Computer Science & Information Technology",
    institution: "New Summit College · Tribhuvan University",
    location: "Kathmandu, Nepal",
    period: "2023 — 2027 (expected)",
    detail:
      "Currently pursuing an undergraduate degree in computer science and information technology.",
    result: "In progress",
  },
  {
    level: "+2 / Grade XII",
    qualification: "National Examination Board · Grade XII",
    institution: "Shiksha Deep Boarding Secondary School",
    location: "Biratnagar, Morang, Nepal",
    period: "2019 — 2021",
    detail: "Completed Grade XII under Nepal's National Examination Board.",
    result: "GPA 3.43",
  },
];

export const writingIdeas = [
  {
    index: "01",
    category: "Engineering notes",
    title: "What it takes to move a web application from code to production",
    description:
      "Practical lessons from APIs, cloud deployment, containers, and the small details behind a reliable release.",
  },
  {
    index: "02",
    category: "AI notebook",
    title: "Learning to build with retrieval-augmented generation",
    description:
      "An evolving set of notes on LLM applications, context retrieval, and the questions I am still exploring.",
  },
  {
    index: "03",
    category: "Computer science journal",
    title: "Connecting fundamentals with the software we build",
    description:
      "Reflections on data structures, system design, and learning to think beyond the framework.",
  },
];
