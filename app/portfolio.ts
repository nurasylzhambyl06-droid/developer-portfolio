export const githubUrl = "https://github.com/nurasylzhambyl06-droid";

export const navigation = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "development", label: "Development approach"},
  { id: "learning", label: "Learning" },
];

export const interests = [
  "Software development", "Algorithms", "Artificial intelligence",
  "Videogames", "Continuous learning",
];

export const skillGroups = [
  { title: "Used in Study Tracker", tools: ["HTML", "CSS", "JavaScript", "localStorage", "Web APIs", "Git", "GitHub"] },
  { title: "Using in this portfolio", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
];

export const learningGoals = [
  { title: "Algorithms", description: "Practice data structures and compare the time and space costs of different solutions." },
  { title: "Frontend development", description: "Build small projects to practice React components, TypeScript, and accessible interfaces." },
  { title: "Artificial intelligence", description: "Learn the basics of machine learning and explore how models are trained and evaluated." },
];

export const ability = [
  "Problem solving", "Debugging", "Code review",
];

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  repository: string;
}

export const projects: Project[] = [
  {
    title: "Study Tracker",
    description: "A productivity app for organizing study sessions and seeing how you spend your study time.",
    technologies: ["HTML", "CSS", "Vanilla JavaScript"],
    features: [
      "Manage study sessions and review statistics",
      "Save sessions locally with localStorage",
      "Stay on task with a focus timer",
      "Get motivational quotes from an API",
    ],
    repository: `${githubUrl}/study-tracker`,
  },
];
