import React from "react";
import {
  Atom,
  Box,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  Eye,
  FileCode2,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  LayoutGrid,
  MapPin,
  Palette,
  Send,
  Server,
  Settings,
  Smartphone,
  Terminal,
  Workflow,
  Zap
} from "lucide-react";

const TECH_ICON_MAP = {
  "React.js": Atom,
  "Next.js": Zap,
  "JavaScript (ES6+)": Braces,
  "HTML5 & CSS3": FileCode2,
  "Tailwind CSS": Palette,
  Bootstrap: LayoutGrid,
  "WebGL / Canvas": Box,
  "Node.js": Server,
  "Express.js": Workflow,
  PHP: Code2,
  "RESTful APIs": Globe,
  Python: Terminal,
  "Django (Basic)": Layers,
  "JWT Auth": KeyRound,
  "Android Studio": Smartphone,
  Java: Cpu,
  Kotlin: Code2,
  "Android XML": FileCode2,
  "SQLite / Room": HardDrive,
  "GPS & Location Services": MapPin,
  "Flutter (Basic)": Smartphone,
  MySQL: Database,
  PostgreSQL: Database,
  "MS SQL Server": Database,
  "MongoDB (Basic)": Database,
  "Schema Design & Indexing": Layers,
  "Git & GitHub": GitBranch,
  "AWS Fundamentals": Cloud,
  "CI/CD Pipelines": Workflow,
  Linux: Terminal,
  "cPanel / DirectAdmin": Settings,
  "Vercel / Netlify": Globe,
  Postman: Send,
  OpenCV: Eye
};

export default function TechIcon({ name, size = 14 }) {
  const Icon = TECH_ICON_MAP[name] || Code2;
  return <Icon size={size} className="skill-pill-icon" aria-hidden="true" />;
}

