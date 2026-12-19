// Builds the diner-check pages and the nav popups from the real copy in content.ts.
// Edit words in content.ts; edit the order, labels and grouping here.
import { nowBrewing, playlists, profile, projects, roles, skills } from "./content";

export type CheckPage = {
  heading: string;
  subheading: string;
  lines: string[];
  tag: string;
  rows?: { label: string; text: string }[];
  links?: { label: string; href: string }[];
};

export type CheckSection = {
  key: string;
  label: string;
  icon?: "resume" | "cafe" | "store" | "mail" | "spark";
  col: string; // short code in the middle column of the guest check
  orderCode: string;
  footerNote: string;
  pages: CheckPage[];
};

const about = [
  `Hi, I'm Andy. I graduated from UC San Diego in 2026 with a B.S. in Cognitive Science (Machine Learning) and a minor in Business Analytics, and I'm based in ${profile.location}.`,
  "I love data and building products that genuinely help people. These days I build AI agents and automation at RPA and run noj cafe with my small team.",
  "Off the clock: music festivals and concerts (I'm learning to DJ), basketball, baking, matcha, and picking up a camera.",
];

const contactLinks = [
  { label: "Email me", href: `mailto:${profile.email}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

const noj = roles.find((r) => r.org === "noj cafe");

export const sections: CheckSection[] = [
  {
    key: "resume",
    label: "RESUME",
    icon: "resume",
    col: "PDF",
    orderCode: "#01",
    footerNote: "Kitchen Copy • Quick Snapshot",
    pages: [
      {
        heading: "RESUME",
        subheading: "Product, data & AI automation",
        lines: [
          "B.S. Cognitive Science (Machine Learning), minor in Business Analytics, UC San Diego, 2026.",
          `${roles[0].title} at ${roles[0].org}, ${roles[0].dates}.`,
          noj ? `${noj.title} at noj cafe, ${noj.dates}.` : "",
          "Earlier: Wells Fargo Auto Lending, UC San Diego Career Center and AiCella.",
        ].filter(Boolean),
        tag: "Full PDF below",
        links: [{ label: "Open resume (PDF)", href: profile.resume }],
      },
    ],
  },
  {
    key: "about",
    label: "ABOUT",
    icon: "cafe",
    col: "BIO",
    orderCode: "#02",
    footerNote: "Kitchen Copy • About Andy",
    pages: [
      {
        heading: "ABOUT",
        subheading: profile.tagline,
        lines: about,
        tag: "OC • Matcha & data",
      },
    ],
  },
  {
    key: "experiences",
    label: "EXPERIENCES",
    col: "WORK",
    orderCode: "#03",
    footerNote: `Flip for all ${roles.length} roles`,
    pages: roles.map((r, i) => ({
      heading: `EXPERIENCE ${i + 1} / ${roles.length}`,
      subheading: `${r.title} • ${r.org}`,
      lines: [r.dates, ...r.points],
      tag: r.org.replace(/\s*\(.*\)/, ""),
    })),
  },
  {
    key: "noj-cafe",
    label: "NOJ CAFE",
    icon: "store",
    col: "OC",
    orderCode: "#04",
    footerNote: "Flip for the noj cafe story",
    pages: [
      {
        heading: "NOJ CAFE",
        subheading: noj ? `${noj.title} • ${noj.dates}` : "Co-founder",
        lines: [...nowBrewing.body],
        tag: "Pop-up matcha cafe",
        links: [{ label: "Visit noj cafe", href: projects[0].links[0]?.href ?? "#" }],
      },
      {
        heading: "NOJ CAFE: BY THE NUMBERS",
        subheading: nowBrewing.stats.map((s) => `${s.value} ${s.label}`).join(" • "),
        lines: noj ? noj.points : [],
        tag: "Growth",
      },
      {
        heading: "NOJ CAFE: PULL UP A STOOL",
        subheading: "Who I'd love to meet",
        lines: [nowBrewing.lookingFor],
        tag: "Community",
      },
    ],
  },
  {
    key: "projects",
    label: "PROJECTS",
    col: "BUILD",
    orderCode: "#05",
    footerNote: `Flip for all ${projects.length} projects`,
    pages: projects.map((p, i) => ({
      heading: `PROJECT ${i + 1} / ${projects.length}`,
      subheading: `${p.name} • ${p.kind}, ${p.year}`,
      lines: [p.blurb, p.tags.join(" • ")],
      tag: p.kind.split(" · ")[0],
      links: p.links,
    })),
  },
  {
    key: "skills",
    label: "SKILLS",
    icon: "spark",
    col: "SQL",
    orderCode: "#06",
    footerNote: "Kitchen Copy • Single Page",
    pages: [
      {
        heading: "SKILLS",
        subheading: "",
        lines: [],
        rows: skills.map((g) => ({ label: g.group, text: g.items.join(" • ") })),
        tag: "Full menu",
      },
    ],
  },
  {
    key: "contact",
    label: "CONTACT",
    icon: "mail",
    col: "SAY HI",
    orderCode: "#07",
    footerNote: "Kitchen Copy • Always open",
    pages: [
      {
        heading: "CONTACT",
        subheading: "Pull up a stool and say hi",
        lines: [`Email: ${profile.email}`, `Based in ${profile.location}`, "Building something, hiring, or just want to talk product and drinks? My inbox is open."],
        tag: "Inbox open",
        links: contactLinks,
      },
    ],
  },
];

export type ModalCard = { badge: string; title: string; body: string; links?: { label: string; href: string }[] };
export type Modal = { title: string; desc: string; cards: ModalCard[] };

export const modals: Record<string, Modal> = {
  "now-brewing": {
    title: "NOW BREWING",
    desc: "What Andy is building and pouring right now.",
    cards: [
      {
        badge: noj?.dates ?? "Now",
        title: nowBrewing.title,
        body: nowBrewing.body.join(" "),
        links: [{ label: "Visit noj cafe", href: projects[0].links[0]?.href ?? "#" }],
      },
      { badge: roles[0].dates, title: `${roles[0].title} • RPA`, body: roles[0].points.join(" ") },
      { badge: "I'd love to meet", title: "Pull up a stool", body: nowBrewing.lookingFor },
    ],
  },
  projects: {
    title: "ALL PROJECTS",
    desc: "Things I've built, from a pop-up cafe to AI products.",
    cards: projects.map((p) => ({ badge: `${p.kind} • ${p.year}`, title: p.name, body: p.blurb, links: p.links })),
  },
  experience: {
    title: "FULL EXPERIENCE",
    desc: "Every role, newest first.",
    cards: roles.map((r) => ({ badge: r.dates, title: `${r.title} • ${r.org}`, body: r.points.join(" ") })),
  },
  about: {
    title: "ABOUT ANDY NGUYEN",
    desc: `${profile.location} • Product, data & AI automation • noj cafe`,
    cards: [
      { badge: "The short story", title: "Data, products and matcha", body: about.slice(0, 2).join(" ") },
      { badge: "Off the clock", title: "Music, hoops and a camera", body: about[2] },
      {
        badge: "On the speakers",
        title: "Playlists",
        body: "What's playing at the counter.",
        links: playlists.map((p) => ({ label: p.name, href: `https://open.spotify.com/playlist/${p.id}` })),
      },
    ],
  },
  "say-hi": {
    title: "SAY HI TO ANDY",
    desc: "Talk product, data, or drinks.",
    cards: [
      { badge: "Email", title: profile.email, body: "The best way to reach me.", links: [contactLinks[0]] },
      { badge: "LinkedIn & GitHub", title: "Connect online", body: "Work history on LinkedIn, code on GitHub.", links: contactLinks.slice(1) },
      { badge: "Resume", title: "The full PDF", body: "Everything on one page.", links: [{ label: "Open resume", href: profile.resume }] },
    ],
  },
};

export const navItems: [string, string][] = [
  ["now-brewing", "NOW BREWING"],
  ["projects", "PROJECTS"],
  ["experience", "EXPERIENCE"],
  ["about", "ABOUT"],
];
