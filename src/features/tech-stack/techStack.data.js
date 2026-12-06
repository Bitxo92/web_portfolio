import { Github } from "lucide-react";

const rgb = (hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

const key = (id, name, icon, brand, tags, description) => ({ id, name, icon, brand: rgb(brand), tags, description });

// 5 × 4 keyboard, row by row. `icon` is a Figma tech asset name, or a Lucide component for
// glyph-only logos (GitHub); `brand` tints the keycap. `tags` and `description` are what the
// monitor prints: what the technology is (for employers) and what it does for a client.
export const techKeys = [
  key("react", "React", "react", "#61DAFB", "frontend · javascript",
    "Component-based UI library for fast, interactive front ends. Paired with FastAPI, it's how I build complete web apps."),
  key("fastapi", "FastAPI", "fastapi", "#05998B", "backend · python",
    "Modern Python framework for fast, typed APIs with auto-generated docs. The back end I pair with React for full web apps."),
  key("python", "Python", "python", "#3776AB", "backend · language",
    "Readable, versatile language. I use it for API logic, automation scripts and data processing on the server."),
  key("postgresql", "PostgreSQL", "postgresql", "#4A7FBF", "database · sql",
    "Robust relational database with strong data integrity. Keeps users, orders and records consistent as your app grows."),
  key("tailwind", "Tailwind CSS", "tailwind", "#38BDF8", "frontend · styling",
    "Utility-first CSS framework. Consistent, responsive design shipped quickly, so your app looks right on every screen."),

  key("javascript", "JavaScript", "javascript", "#F7DF1E", "frontend · language",
    "The language of the web. Powers interactivity in the browser and, through Node.js, servers and tooling too."),
  key("html5", "HTML5", "html5", "#E34F26", "frontend · markup",
    "Semantic, accessible structure that screen readers and search engines understand: the foundation of every site I build."),
  key("nodejs", "Node.js", "nodejs", "#5FA04E", "backend · javascript",
    "JavaScript on the server. Lightweight APIs, real-time features and the build tooling behind modern front ends."),
  key("django", "Django", "django", "#44B78B", "backend · python",
    "Batteries-included Python framework with auth, an ORM and an admin panel built in. Ideal when a project needs a back office fast."),
  key("vite", "Vite", "vite", "#8B7BFF", "tooling · build",
    "Next-generation front-end tooling: an instant dev server and optimised production builds. This portfolio runs on it."),

  key("flutter", "Flutter", "flutter", "#42A5F5", "mobile · dart",
    "Google's UI toolkit for native iOS and Android apps from one codebase. I've shipped Flutter apps with Supabase, Stripe and push notifications."),
  key("dart", "Dart", "dart", "#00B4AB", "mobile · language",
    "Fast, type-safe language behind Flutter. Sound null safety means fewer crashes in the apps your users rely on."),
  key("supabase", "Supabase", "supabase", "#3ECF8E", "backend · postgres",
    "Open-source back end on PostgreSQL: sign-in, database, storage and real-time updates. My go-to for launching Flutter apps quickly."),
  key("firebase", "Firebase", "firebase", "#FFCA28", "mobile · cloud",
    "Google's app platform. I use Firebase Cloud Messaging to send the push notifications that bring users back to your app."),
  key("android-studio", "Android Studio", "android-studio", "#3DDC84", "mobile · ide",
    "The official Android IDE, where I build, profile and test apps on emulators and real devices before release."),

  key("mongodb", "MongoDB", "mongodb", "#47A248", "database · nosql",
    "Document database for flexible, evolving data that doesn't fit neatly into tables."),
  key("mysql", "MySQL", "mysql", "#4479A1", "database · sql",
    "Widely used open-source relational database. A proven choice for websites, online shops and business tools."),
  key("sqlite", "SQLite", "sqlite", "#0F80CC", "database · embedded",
    "Lightweight database that lives on the device, keeping mobile apps fast and usable offline."),
  key("java", "Java", "java", "#F89820", "backend · language",
    "Mature, strongly typed language for robust back ends and native Android code, and a core part of my multiplatform degree."),
  key("github", "GitHub", Github, "#F5F3FF", "tooling · git",
    "Version control and collaboration. Pull requests and Conventional Commits keep every change reviewed, traceable and yours."),
];

export const DEFAULT_KEY = "fastapi";

// Keyboard geometry in Figma units (scaled by --u in CSS).
export const KEYBOARD = { cols: 5, key: 104, gap: 16, pad: 36, width: 656, height: 536 };
