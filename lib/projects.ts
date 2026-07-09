export type Project = {
  /* Also the key for the localized description in messages/*.json */
  slug: "aidevix" | "econur" | "odontohub";
  name: string;
  url: string;
  displayUrl: string;
  tags: string[];
  /* Tailwind gradient classes for the placeholder "screenshot" area */
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "aidevix",
    name: "Aidevix",
    url: "https://aidevix.uz/",
    displayUrl: "aidevix.uz",
    tags: ["Next.js", "React", "TypeScript"],
    gradient: "from-amber-500/25 via-orange-500/10 to-transparent",
  },
  {
    slug: "econur",
    name: "Eco Nur",
    url: "https://www.econur.uz/",
    displayUrl: "econur.uz",
    tags: ["React", "JavaScript", "CSS"],
    gradient: "from-emerald-500/25 via-teal-500/10 to-transparent",
  },
  {
    slug: "odontohub",
    name: "OdontoHub",
    url: "https://odontohub2.netlify.app/ru/menu",
    displayUrl: "odontohub2.netlify.app",
    tags: ["React", "TypeScript", "i18n"],
    gradient: "from-sky-500/25 via-cyan-500/10 to-transparent",
  },
];

export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Supabase",
  "Railway",
  "Git",
  "GitHub",
];

export const contacts = {
  github: "https://github.com/developabduvors",
  telegram: "https://t.me/abduvo",
  linkedin: "https://www.linkedin.com/in/abduvoris-gayratoc-0aa797410/",
  email: "muhammadmaqsudov54@gmail.com",
};
