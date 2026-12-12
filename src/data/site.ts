/**
 * Profile, placeholder personal cards, and other site-wide copy.
 * Project entries live in ./projects.ts.
 */

export const site = {
  name: "Isaac Oliva-Moreno",
  initials: "IO",
  domain: "isaacoliva.io",
  url: "https://isaacoliva.io",
  github: "https://github.com/isaacolivamoreno",
  githubHandle: "isaacolivamoreno",
  linkedin: "https://www.linkedin.com/in/isaacoliva-moreno",
  linkedinLabel: "linkedin.com/in/isaacoliva-moreno",
  program: "Master of Analytics",
  school: "UC Berkeley",
  location: "San Francisco Bay Area",
  availability: "Open to opportunities",
  title: "Isaac Oliva-Moreno",
  description:
    "Isaac Oliva-Moreno is a UC Berkeley Master of Analytics student in the San Francisco Bay Area. Analytics and data projects, from transit connections to databases and applied prototypes.",
  bio: "Analytics and data projects from the UC Berkeley Master of Analytics program, with room on this page for personal work too.",
};

export const studies: {
  mark: string;
  title: string;
  detail: string;
  courses?: { term: string; names: string[] };
}[] = [
  {
    mark: "Now",
    title: "Master of Analytics, UC Berkeley",
    detail: "Industrial Engineering & Operations Research",
    courses: {
      term: "Fall 2026",
      names: ["Machine Learning", "Database Design", "Optimization Analytics", "Risk Modeling & Simulation"],
    },
  },
  { mark: "2023", title: "B.A. Business Management Economics", detail: "UC Santa Cruz · Honors" },
];

/**
 * Personal cards. Leave a field as null to keep the labeled placeholder.
 * To fill one in, replace null with an object and put the image in public/.
 *
 * listening: { title, artist, album, art, artAlt, href }
 * ate:       { title, photo, alt }
 * photo:     { src, alt, caption }
 */
export const personal = {
  listening: {
    title: "Miel",
    artist: "Zoé",
    album: "Zoé, 2001",
    art: "/media/miel.webp",
    artAlt: "Cover of Zoé’s 2001 album Zoé",
    href: "https://open.spotify.com/track/37FUV1O6v2RSvw9wUrDaqh",
  } as null | {
    title: string;
    artist: string;
    album?: string;
    art: string;
    artAlt: string;
    href: string;
  },
  ate: {
    title: "Beef noodle soup",
    place: "Li's Knife Cut Noodles, Berkeley",
    photo: "/media/recent-food.webp",
    alt: "A bowl of beef noodle soup.",
  },
  photo: {
    src: "/media/first-day-berkeley.webp",
    alt: "Isaac on the lawn in front of the Campanile at UC Berkeley.",
    caption: "First day at UC Berkeley 🤓",
  } as null | {
    src: string;
    alt: string;
    caption: string;
  },
};

export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).href;
}
