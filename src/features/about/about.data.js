import { Code, Palette, SquareKanban } from "lucide-react";

export const aboutCopy = {
  headline: { before: "Passionate ", highlight: "Mobile & Web", after: " developer" },
  paragraphs: [
    "I'm a full stack developer with a deep passion for crafting high-quality web and mobile applications. With expertise in both front-end and back-end technologies, I bring ideas to life with clean, efficient, and scalable code.",
    "I thrive on solving complex problems and delivering seamless user experiences through intuitive design and robust functionality. My goal is to build digital products that make an impact and help businesses grow.",
  ],
};

export const services = [
  {
    id: "development",
    icon: Code,
    tone: "cyan",
    title: "Web & Mobile App Development",
    summary: "Scalable web & mobile apps",
    body: "I specialize in building responsive, high-performance web and mobile applications using modern technologies like React and Django for the web, and Flutter for cross-platform mobile apps. Whether it's a sleek single-page website or a full-featured mobile app, I deliver scalable solutions tailored to your needs.",
  },
  {
    id: "design",
    icon: Palette,
    tone: "pink",
    title: "UI/UX Design",
    summary: "Intuitive, accessible interfaces",
    body: "Creating user-centered designs is key to my development process. I focus on intuitive interfaces, accessibility, and smooth interactions that ensure users enjoy every step of their journey across web and mobile apps.",
  },
  {
    id: "management",
    icon: SquareKanban,
    tone: "violet",
    title: "Project Management",
    summary: "From concept to deployment",
    body: "With experience managing projects from conception to deployment, I ensure deadlines are met and teams collaborate efficiently. I prioritize clear communication, agile methodologies, and quality assurance to guarantee successful outcomes.",
  },
];
