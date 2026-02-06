
import React from 'react';
import { 
  Code2, 
  LineChart, 
  Wrench, 
  Layers, 
  BrainCircuit,
  Database,
  Terminal,
  Cpu,
  Globe,
  Stethoscope,
  Palette
} from 'lucide-react';
import { Experience, Project, SkillCategory, Achievement } from './types';

export const EXPERIENCES: Experience[] = [
  {
    company: "Polestar Analytics",
    role: "Data Analyst",
    period: "Feb 2025 – Present",
    points: [
      "Built and optimized data models and forecasting frameworks, improving business planning accuracy.",
      "Developed interactive dashboards to track business KPIs and identify trends.",
      "Automated reporting workflows using Python and SQL to reduce manual effort.",
      "Performed rigorous data validation and anomaly detection for consistent reporting.",
      "Collaborated with stakeholders to translate complex business problems into analytics solutions."
    ]
  },
  {
    company: "Freelance",
    role: "Full Stack Developer",
    period: "2023 – Present",
    points: [
      "Architected and deployed high-performance web applications for diverse industries including Healthcare and Creative Studios.",
      "Engineered custom E-commerce and portfolio solutions with focus on SEO and performance.",
      "Nitumed: Developed a comprehensive medical equipment platform (nitumed.com).",
      "Bloomspace Studio: Built a minimalist, high-end architectural portfolio showcase."
    ]
  },
  {
    company: "DRDO",
    role: "Web Developer",
    period: "May 2024 – July 2024",
    points: [
      "Developed and maintained the BATL website using Drupal CMS, leading to a 30% traffic increase.",
      "Built 5+ custom modules and themes improving user engagement by 25%.",
      "Ensured 99.9% uptime through rigorous testing and debugging."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Nitumed Diagnostics",
    description: "A professional medical equipment and services platform engineered for the healthcare industry. Focused on accessibility, speed, and reliable data management.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    metrics: "Freelance Project | Healthcare",
    image: "https://ik.imagekit.io/NishantSuman/fc181d04-e2d3-433e-b57f-1773967ad559.png",
    liveUrl: "https://nitumed.com/"
  },
  {
    title: "Bloomspace Studio",
    description: "A premium portfolio for an architectural design studio, featuring high-fidelity image galleries and smooth motion design for a luxury user experience.",
    tech: ["React", "Framer Motion", "GSAP", "Vite"],
    metrics: "Freelance Project | Architecture",
    image: "https://ik.imagekit.io/NishantSuman/Screenshot%202026-02-06%20at%2010.04.14%E2%80%AFPM.png",
    liveUrl: "https://bloom-space-studio.vercel.app/"
  },
  {
    title: "Reversible Data Hiding (Rhombus Predictor)",
    description: "Research project implementing a comprehensive rhombus predictor for lossless data recovery and improved compression efficiency.",
    tech: ["Python", "Image Processing", "ML", "Signal Processing"],
    metrics: "Research | Lossless Recovery",
    image: "https://ik.imagekit.io/NishantSuman/image.png",
    githubUrl: "https://github.com/Nishantsuman07/RDH-reversible-Data-Hiding-",
    liveUrl: "https://rdh-reversible-data-hiding-1.onrender.com/"
  },
  {
    title: "Movie Recommendation System",
    description: "Collaborative filtering and matrix factorization system to provide personalized movie suggestions based on user behavior.",
    tech: ["Python", "Numpy", "Pandas", "Scikit-Learn"],
    metrics: "85% Accuracy | Analytics Engine",
    image: "https://ik.imagekit.io/NishantSuman/f60d5962-7cac-42bc-825c-e527d9139d26.png",
    githubUrl: "https://github.com/Nishantsuman07/Movie_recomeendation_system",
    liveUrl: "https://movie-rec-demo.netlify.app"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Analytics Stack",
    icon: "LineChart",
    skills: ["SQL", "Anaplan", "Pigment", "Power BI", "Excel Advanced"]
  },
  {
    name: "Engineering",
    icon: "Terminal",
    skills: ["Python","Python", "C++", "Java", "NodeJS", "ReactJS"]
  },
  {
    name: "Strategy",
    icon: "BrainCircuit",
    skills: ["Data Modeling", "Forecasting", "KPI Analytics", "Machine Learning", "System Design"]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "JEE Mains (Top 0.7%)",
    description: "Scored 6,943th All India Rank out of 1.05 million candidates.",
    rank: "AIR 6943"
  },
  {
    title: "NPTEL Python",
    description: "Top 5% candidates in advanced Python certification.",
    rank: "Top 5%"
  },
  {
    title: "Desh Ke Mentor",
    description: "Volunteered to guide and mentor school students in Delhi."
  }
];

export const LEADERSHIP = [
  {
    role: "Hostel President",
    organization: "VVS Hostel, DTU",
    description: "Managed selection and records for 250+ students, representing student interests to DTU admin."
  },
  {
    role: "PR & Publicity Head",
    organization: "Yuvaan Cultural Fest",
    description: "Drove 20% increase in campus-wide engagement through digital campaigns."
  }
];
