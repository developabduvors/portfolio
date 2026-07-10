export type Project = {
  /* Also the key for the localized description in messages/*.json */
  slug: "aidevix" | "econur" | "odontohub";
  name: string;
  url: string;
  displayUrl: string;
  tags: string[];
  /* Screenshot under public/, refresh with: node scripts/screenshots.mjs */
  image: string;
};

export const projects: Project[] = [
  {
    slug: "aidevix",
    name: "Aidevix",
    url: "https://aidevix.uz/",
    displayUrl: "aidevix.uz",
    tags: ["Next.js", "React", "TypeScript"],
    image: "/projects/aidevix.png",
  },
  {
    slug: "econur",
    name: "Eco Nur",
    url: "https://www.econur.uz/",
    displayUrl: "econur.uz",
    tags: ["React", "JavaScript", "CSS"],
    image: "/projects/econur.png",
  },
  {
    slug: "odontohub",
    name: "OdontoHub",
    url: "https://odontohub2.netlify.app/ru/menu",
    displayUrl: "odontohub2.netlify.app",
    tags: ["React", "TypeScript", "i18n"],
    image: "/projects/odontohub.png",
  },
];

export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Supabase",
  "Railway",
  "Git",
  "GitHub",
];

/* Grouped view for the About page; `key` maps to about.group* messages */
export const skillGroups = [
  {
    key: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  { key: "Backend", items: ["Node.js", "Supabase", "Railway"] },
  { key: "Tools", items: ["Git", "GitHub"] },
] as const;

export const contacts = {
  github: "https://github.com/developabduvors",
  telegram: "https://t.me/abduvo",
  linkedin: "https://www.linkedin.com/in/abduvoris-gayratoc-0aa797410/",
  email: "muhammadmaqsudov54@gmail.com",
};
