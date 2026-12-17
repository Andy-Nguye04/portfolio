// All the words on the site live here. Edit freely.

export const profile = {
  name: "Andy Nguyen",
  greeting: "Hi, I'm Andy.",
  tagline: "I run noj cafe, a specialty matcha cafe pop-up by day and build AI products by night.",
  location: "Orange County, CA",
  email: "andynguyen.prof04@gmail.com",
  github: "https://github.com/Andy-Nguye04",
  linkedin: "https://www.linkedin.com/in/andy-nguyen-a514492a3/",
  resume: "/resume.pdf",
  headshot: "/images/andy-hero.JPG",
};

export const nowBrewing = {
  title: "noj cafe",
  body: [
    "noj cafe was built on bringing back human connection and sharing moments over a good beverage. My small team and I have bootstrapped it, serving over 3,000 cups and sparking over 1,000 new human connections.",
    "I lead product design, product management, business operations, marketing strategy, and client and brand relations.",
  ],
  stats: [
    { value: "3,000+", label: "cups served" },
    { value: "1,000+", label: "new connections" },
    { value: "20", label: "pop-ups" },
  ],
  lookingFor:
    "Like-minded product people who love a good beverage, or anyone who wants to chat and get better together.",
};

export type Project = {
  name: string;
  kind: string;
  year: number;
  blurb: string;
  image: string;
  tags: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "noj cafe",
    kind: "Venture",
    year: 2026,
    blurb: "A pop-up cafe built for human connection and creative flow.",
    image: "/images/no-j.png",
    tags: ["Product", "Operations", "Brand"],
    links: [{ label: "Visit", href: "https://andy-nguye04.github.io/no_j_website" }],
  },
  {
    name: "Crave",
    kind: "Hackathon · AI",
    year: 2026,
    blurb:
      "There's no sous chef in a personal kitchen, so I built one. Crave gives live, voice-activated help through any recipe, covering every sous chef (and head chef) need.",
    image: "/images/crave.png",
    tags: ["Gemini Live", "Next.js", "Python", "Supabase"],
    links: [
      { label: "GitHub", href: "https://github.com/Andy-Nguye04/Crave" },
      {
        label: "Demo post",
        href: "https://www.linkedin.com/posts/andy-nguyen-a514492a3_ai-innovation-glitchucla-ugcPost-7444562695397277696-WFTq",
      },
    ],
  },
  {
    name: "VividAI",
    kind: "AI product",
    year: 2024,
    blurb:
      "Group trips are always a pain to plan, so we made Vivian: one AI planner the whole group can talk to at once, so everyone else can relax.",
    image: "/images/vividai.png",
    tags: ["OpenAI", "Next.js", "TypeScript", "Supabase"],
    links: [{ label: "Visit", href: "https://vividai.app" }],
  },
  {
    name: "Wells Fargo Internship Project",
    kind: "Internship",
    year: 2025,
    blurb:
      "Led a team of 6 to ship an ML pricing tool (valuation R² 0.45 → 0.82) and redesigned the repossession KPIs with Carfax, cutting processing costs 20% and raising recovery revenue 25%.",
    image: "/images/wf-project.jpg",
    tags: ["Python", "ML", "Carfax data"],
    links: [],
  },
  {
    name: "Predicting NBA Defensive Player of the Year",
    kind: "Data science",
    year: 2026,
    blurb: "Kalshi before Kalshi. Built for fun for a class, with a 98% confidence interval.",
    image: "/images/dpoy.png",
    tags: ["Python", "Web scraping", "SVM", "Regression"],
    links: [
      {
        label: "Slides",
        href: "https://docs.google.com/presentation/d/1FbRwu-NQ4xbT5oddGemBxK8DXgDYFbpCRZmLYHd7TrU/edit?usp=sharing",
      },
    ],
  },
];

export type Role = {
  org: string;
  title: string;
  dates: string;
  logo?: string;
  points: string[];
};

export const roles: Role[] = [
  {
    org: "Rubin Postaer and Associates (RPA)",
    title: "Data Analyst, Creative Reporting, AI & Automation",
    dates: "Aug 2026 – Present",
    points: [
      "Designed and built 2 AI agents that cut campaign goal-setting from 5 hours to 10 minutes, now used by 6 analysts and 4 media buy teams.",
      "Automated monthly and quarterly campaign reporting across 100K+ data points, cutting reporting time by 95% (25 hours saved per cycle).",
    ],
  },
  {
    org: "noj cafe",
    title: "Co-Founder, Product & Operations",
    dates: "Apr 2026 – Present",
    logo: "/logos/no-j.png",
    points: [
      "Launched 20 pop-ups serving 1,000+ customers and reached profitability within 4 months.",
      "Built a drink R&D loop (taste tests, recipe iteration, sales-mix tracking) behind 3 launches; our signature Jasmine Matcha drove 54% of sales.",
      "Used Claude and Gemini to streamline ads and logistics, cutting cost per drink 28% and lifting margin from 50% to 75%.",
    ],
  },
  {
    org: "Wells Fargo Auto Lending",
    title: "Product Analyst Intern",
    dates: "Jun 2025 – Aug 2025",
    logo: "/logos/wells-fargo.png",
    points: [
      "Led a cross-functional team of 6 to ship an ML-driven pricing tool, improving valuation accuracy (R² 0.45 → 0.82) and supporting a $1.3M+ partnership.",
      "Redesigned the repossession KPI framework with Carfax, cutting processing costs 20% and raising recovery revenue 25%.",
    ],
  },
  {
    org: "UC San Diego Career Center",
    title: "Product Management Intern",
    dates: "Sep 2024 – Jun 2025",
    logo: "/logos/ucsd.png",
    points: [
      "Built and launched dashboards used by 20+ counselors and thousands of students to track career outcomes.",
    ],
  },
  {
    org: "AiCella",
    title: "Data Science Intern",
    dates: "Jan 2024 – Mar 2024",
    logo: "/logos/aicella.png",
    points: [
      "Built dashboards translating 7 AI models into actionable insights for 10 oncology physicians.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Product",
    items: ["Roadmapping", "MVP design", "Rapid prototyping", "User research", "Growth experiments", "Metrics definition", "GTM"],
  },
  {
    group: "Technical",
    items: ["Python", "SQL", "Tableau", "AI agents", "OpenAI SDK", "Claude Code", "Gemini", "Next.js"],
  },
  {
    group: "Analytics",
    items: ["Predictive modeling", "A/B testing", "Forecasting", "Experiment design", "Product metrics"],
  },
  {
    group: "Communication",
    items: ["Storytelling with data", "Executive presentations", "Cross-functional alignment", "Leadership"],
  },
];

export const playlists = [
  { id: "1zkURkAEx18TWngQ0XYvIh", name: "Sun's Down Windows Down" },
  { id: "7e8zBIXAEYHtiQxIroSmDy", name: "hifidelity" },
  { id: "44WcgtI6OVDHXh0oHRaQJK", name: "Duffy" },
  { id: "7aAjANT7bzHESXCogxavRj", name: "Wired earbuds" },
];

// Add photos to public/photos/ and list them here, e.g.
// { src: "/photos/concert-1.jpg", alt: "Crowd at a night show", caption: "Night show, 2026" }
export const photos: { src: string; alt: string; caption?: string }[] = [];
