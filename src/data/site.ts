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
 * listening: ListeningItem[]  (each: title, artist, album, art, artAlt, href)
 * ate:       AteItem[]        (each: title, place, photo, alt)
 * Add more items to either array and the card becomes a slide-down list.
 * photo:     { src, alt, caption }
 */
export type ListeningItem = {
  title: string;
  artist: string;
  album?: string;
  art: string;
  artAlt: string;
  href: string;
};

export type AteItem = {
  title: string;
  place: string;
  photo: string;
  alt: string;
};

export const personal = {
  listening: [
    {
      title: "Two Months Off",
      artist: "Underworld",
      album: "A Hundred Days Off, 2002",
      art: "/media/two-months-off.webp",
      artAlt: "Cover of Underworld’s album A Hundred Days Off",
      href: "https://music.apple.com/us/album/two-months-off/1444033772?i=1444034223",
    },
    {
      title: "Miel",
      artist: "Zoé",
      album: "Zoé, 2001",
      art: "/media/miel.webp",
      artAlt: "Cover of Zoé’s 2001 album Zoé",
      href: "https://open.spotify.com/track/37FUV1O6v2RSvw9wUrDaqh",
    },
    {
      title: "505",
      artist: "Arctic Monkeys",
      album: "Favourite Worst Nightmare, 2007",
      art: "/media/505.webp",
      artAlt: "Cover of Arctic Monkeys’ album Favourite Worst Nightmare",
      href: "https://music.apple.com/us/album/505/251499221?i=251499791",
    },
    {
      title: "Azul",
      artist: "Zoé",
      album: "Aztlán, 2018",
      art: "/media/azul.webp",
      artAlt: "Cover of Zoé’s album Aztlán",
      href: "https://music.apple.com/us/album/azul/1368730769?i=1368730777",
    },
    {
      title: "Dark And Long - Dark Train",
      artist: "Underworld",
      album: "1992 - 2012",
      art: "/media/dark-and-long.webp",
      artAlt: "Cover of Underworld’s compilation 1992 - 2012",
      href: "https://music.apple.com/us/album/dark-and-long-dark-train/1445883589?i=1445884055",
    },
    {
      title: "Black",
      artist: "Pearl Jam",
      album: "Ten, 1991",
      art: "/media/black.webp",
      artAlt: "Cover of Pearl Jam’s album Ten",
      href: "https://music.apple.com/us/album/black/425465247?i=425465351",
    },
    {
      title: "Everlong",
      artist: "Foo Fighters",
      album: "The Colour And The Shape, 1997",
      art: "/media/everlong.webp",
      artAlt: "Cover of Foo Fighters’ album The Colour And The Shape",
      href: "https://music.apple.com/us/album/everlong/362133451?i=362133505",
    },
    {
      title: "Labios Rotos (En Vivo)",
      artist: "Zoé",
      album: "MTV Unplugged Música De Fondo, 2011",
      art: "/media/labios-rotos.webp",
      artAlt: "Cover of Zoé’s album MTV Unplugged Música De Fondo",
      href: "https://music.apple.com/us/album/labios-rotos/713647550?i=713647605",
    },
    {
      title: "Pearls Girl (Tin There)",
      artist: "Underworld",
      album: "Second Toughest In The Infants, 1996",
      art: "/media/pearls-girl.webp",
      artAlt: "Cover of Underworld’s album Second Toughest In The Infants",
      href: "https://music.apple.com/us/album/pearls-girl-remastered/1443227490?i=1443227597",
    },
    {
      title: "Plush",
      artist: "Stone Temple Pilots",
      album: "Core, 1992",
      art: "/media/plush.webp",
      artAlt: "Cover of Stone Temple Pilots’ album Core",
      href: "https://music.apple.com/us/album/plush/1285806791?i=1285806817",
    },
  ] as ListeningItem[],
  ate: [
    {
      title: "Beef noodle soup",
      place: "Li's Knife Cut Noodles, Berkeley",
      photo: "/media/recent-food.webp",
      alt: "A bowl of beef noodle soup.",
    },
    {
      title: "Homemade Chinese food",
      place: "Sane's",
      photo: "/media/sanes-homemade-chinese.webp",
      alt: "A table spread with homemade Chinese dishes, rice, and drinks.",
    },
    {
      title: "Homemade chilaquiles",
      place: "Made by Isaac",
      photo: "/media/homemade-chilaquiles.webp",
      alt: "A plate of homemade chilaquiles topped with avocado and cheese.",
    },
    {
      title: "Oysters",
      place: "Little Italy",
      photo: "/media/little-italy-oysters.webp",
      alt: "Oysters on the half shell over ice, with cocktail sauce and lemon.",
    },
    {
      title: "Homemade quesabirria and agua de jamaica",
      place: "Homemade",
      photo: "/media/homemade-quesabirria.webp",
      alt: "A plate of quesabirria tacos with rice, cilantro, and a container of agua de jamaica.",
    },
    {
      title: "Crickets",
      place: "Chapultepec",
      photo: "/media/chapultepec-crickets.webp",
      alt: "A small cup of seasoned crickets held in two hands.",
    },
    {
      title: "Elote",
      place: "Mexico City",
      photo: "/media/mexico-city-elote.webp",
      alt: "A hand holding up an elote on a stick, coated and seasoned.",
    },
  ] as AteItem[],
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
