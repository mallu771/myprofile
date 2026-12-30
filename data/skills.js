
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaAws,
  FaLayerGroup,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiGraphql,
  SiPostgresql,
  SiTypescript,
  SiDocker,
  SiRedis,
  SiBabel,
  SiWebpack,
  SiJest,
  SiMongodb,
  SiGithubactions,
  SiShadcnui,
  SiPrisma,
  SiVite,
  SiRedux,
  SiSvelte,
} from "react-icons/si";

export const skills = [
  // Frontend
  { icon: FaReact, name: "React.js" },
  { icon: SiJavascript, name: "JavaScript" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiSvelte, name: "Svelte" },
  { icon: FaHtml5, name: "HTML5" },
  { icon: FaCss3Alt, name: "CSS3" },
  { icon: SiTailwindcss, name: "Tailwind CSS" },
  { icon: SiShadcnui, name: "Shadcn UI" },
  { icon: SiRedux, name: "Redux Toolkit" },

  // Backend
  { icon: FaNodeJs, name: "Node.js" },
  { icon: SiExpress, name: "Express.js" },
  { icon: SiGraphql, name: "GraphQL" },
  { icon: FaDatabase, name: "REST APIs" },

  // Databases
  { icon: SiMysql, name: "MySQL" },
  { icon: SiPostgresql, name: "PostgreSQL" },
  { icon: SiMongodb, name: "MongoDB" },
  { icon: SiRedis, name: "Redis" },

  // DevOps & Tools
  { icon: FaGitAlt, name: "Git" },
  { icon: FaGithub, name: "GitHub" },
  { icon: SiGithubactions, name: "GitHub Actions" },
  { icon: SiDocker, name: "Docker" },
  { icon: FaAws, name: "AWS" },
  { icon: SiBabel, name: "Babel" },
  { icon: SiWebpack, name: "Webpack" },
  { icon: SiVite, name: "Vite" },

  // Testing & Engineering
  { icon: SiJest, name: "Jest" },
  { icon: FaLayerGroup, name: "System Design" },
  { icon: FaLayerGroup, name: "Data Structures & Algorithms" },
];
