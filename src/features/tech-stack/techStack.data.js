import { Github } from "lucide-react";

const rgb = (hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

const key = (id, name, icon, brand, description) => ({ id, name, icon, brand: rgb(brand), description });

// 5 × 4 keyboard, row by row. `icon` is a Figma tech asset name, or a Lucide component for
// glyph-only logos (GitHub); `brand` tints the keycap.
export const techKeys = [
  key("react", "React", "react", "#61DAFB", "Fast, interactive interfaces for your web app."),
  key("fastapi", "FastAPI", "fastapi", "#05998B", "The API behind your app: fast, secure and documented."),
  key("python", "Python", "python", "#3776AB", "Back-end logic, automation and data processing."),
  key("postgresql", "PostgreSQL", "postgresql", "#4A7FBF", "A reliable database that keeps your data consistent."),
  key("tailwind", "Tailwind CSS", "tailwind", "#38BDF8", "Clean, responsive styling that looks right on every screen."),

  key("javascript", "JavaScript", "javascript", "#F7DF1E", "Interactivity in the browser, wherever it is needed."),
  key("html5", "HTML5", "html5", "#E34F26", "Accessible, well-structured pages that search engines can read."),
  key("nodejs", "Node.js", "nodejs", "#5FA04E", "Lightweight servers and real-time features."),
  key("django", "Django", "django", "#44B78B", "Full-featured back ends with an admin panel built in."),
  key("vite", "Vite", "vite", "#8B7BFF", "Fast builds, so updates reach you sooner."),

  key("flutter", "Flutter", "flutter", "#42A5F5", "One app for iOS and Android from a single codebase."),
  key("dart", "Dart", "dart", "#00B4AB", "Fast, type-safe code for your Flutter app."),
  key("supabase", "Supabase", "supabase", "#3ECF8E", "Database, sign-in and real-time updates, ready fast."),
  key("firebase", "Firebase", "firebase", "#FFCA28", "Push notifications, analytics and quick back ends."),
  key("android-studio", "Android Studio", "android-studio", "#3DDC84", "Building and testing your Android app."),

  key("mongodb", "MongoDB", "mongodb", "#47A248", "Flexible storage for data that does not fit tables."),
  key("mysql", "MySQL", "mysql", "#4479A1", "A proven database for websites and business tools."),
  key("sqlite", "SQLite", "sqlite", "#0F80CC", "Offline data stored right on the device."),
  key("java", "Java", "java", "#F89820", "Robust back-end and Android code."),
  key("github", "GitHub", Github, "#F5F3FF", "Your code versioned, reviewed and yours to keep."),
];

export const DEFAULT_KEY = "fastapi";

// Keyboard geometry in Figma units (scaled by --u in CSS).
export const KEYBOARD = { cols: 5, key: 104, gap: 16, pad: 36, width: 656, height: 536 };
