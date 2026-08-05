// ============================================================
// ALL SITE CONTENT LIVES HERE.
// ============================================================

export const identity = {
  name: "Bridget Valdez",
  handle: "bvaldez",
  role: "Software Engineer",
  location: "Santa Fe, New Mexico",
  email: "bridgetvaldez10@gmail.com",
  github: "https://github.com/bridgetv10",
  linkedin: "https://www.linkedin.com/in/bridget-valdez-nm/",
  resumeUrl: "/BValdezResume.pdf",
  // The typewriter in the hero cycles through these:
  roles: [
    "software engineer",
    "puzzle solver",
    "algorithm enjoyer",
    "v6? climber",
    "professional album reviewer",
    "dirt bike pro",
    "hiking buddy" 
  ],
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  year: string;
  meta: string;
  description: string;
  tags: string[];
  links: { label: string; url: string }[];
  status?: "in-progress";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "tunefinder",
    name: "TuneFinder",
    tagline: "Pop your filter bubble.",
    year: "2026",
    meta: "senior project",
    description:
      "A music recommender built to push you out of your comfort zone, not deeper into it. Neural collaborative filtering in PyTorch (matrix factorization + a multi-layer perceptron) learns listening patterns from Last.fm data across 17K+ artists, while a TF-IDF pipeline over 11K+ user tags handles the content side. The fun part: an exploration dial that trades safe picks for genuine discovery.",
    tags: ["python", "pytorch", "machine-learning", "neural-networks", "recommendation-systems"],
    links: [{ label: "code", url: "https://github.com/bridgetv10/Hybrid-Recommendation-System" }],
    featured: true,
  },
  {
    slug: "astro-compass",
    name: "Astrological Compass",
    tagline: "A handheld device that points you to the stars.",
    year: "2025",
    meta: "team of 3",
    description:
      "An Arduino gadget, written in C++, that computes a celestial object's azimuth and altitude in real time and tells you how far off your aim is. GPS, real-time clock, IMU, and LCD all talking over I\u00B2C. Best debugging story I have: our compass readings drifted constantly because the IMU had no magnetometer \u2014 diagnosing that and implementing hard/soft iron calibration taught me more than any textbook.",
    tags: ["cpp", "embedded", "hardware"],
    links: [{ label: "code", url: "[COMPASS REPO URL]" }],
    featured: true,
  },
  {
    slug: "crs-newsfetch",
    name: "CRS-Newsfetch",
    tagline: "Automating a job nobody wanted to do by hand.",
    year: "2025",
    meta: "real client",
    description:
      "A professor was manually googling hundreds of faculty members to track their publications and press mentions. Our team built a Python tool that does it automatically \u2014 pulling from the Google Custom Search and CrossRef APIs, storing everything in SQLite, and wrapping it in a GUI simple enough for a completely non-technical user. Shipping for a real client meant caring about documentation and error handling, not just code.",
    tags: ["python", "sqlite", "apis"],
    links: [{ label: "code", url: "https://github.com/CRS-Newsfetch/crs-newsfetch" }],
  },
  {
    slug: "plantaid",
    name: "PlantAid",
    tagline: "A plant-care app for people who forget to water things.",
    year: "2024",
    meta: "team of 4",
    description:
      "An Android app for keeping houseplants alive. I led the data layer: a CSV import pipeline parsed into Java objects and persisted as JSON, a formal data dictionary documenting every field, and unit tests that reject nulls, empty strings, and malformed entries before they ever touch the app. Unglamorous work, done carefully \u2014 my favorite kind.",
    tags: ["java", "android", "data"],
    links: [{ label: "code", url: "https://github.com/LavenderPerry/plantaid" }],
  },
  {
    slug: "album-review-bot",
    name: "Album Review Bot",
    tagline: "A tiny music critic that never sleeps.",
    year: "2026",
    meta: "in progress",
    status: "in-progress",
    description:
      "A bot that posts short, original album reviews to X on a schedule. It pulls the current top-albums chart, generates a fresh review in a consistent critic voice via an LLM API, and posts through Tweepy \u2014 all automated with GitHub Actions. Deliberately built on a style-profile approach rather than real review text, so everything it writes is original.",
    tags: ["python", "llm", "automation"],
    links: [
      { label: "code", url: "https://github.com/bridgetv10/Bart-the-Music-Review-Bot" },
      { label: "live bot", url: "[BOT ACCOUNT URL]" },
    ],
    featured: true,
  },
];

export const allTags = [
  "all",
  ...Array.from(new Set(projects.flatMap((p) => p.tags))),
];

// Animated stats on the homepage — pulled from real project numbers.
export const stats = [
  { value: 17000, suffix: "+", label: "artists modeled in TuneFinder" },
  { value: 4, suffix: "", label: "sensors on one I\u00B2C bus" },
  { value: 400, suffix: "+", label: "faculty searches automated" },
  { value: 1, suffix: "", label: "bot currently under construction" },
];

// The /now page. Update whenever the mood rotates.
export const currently = {
  updated: "July 7 2026",
  items: [
    {
      label: "album on repeat",
      title: "you seem pretty sad for a girl so in love",
      note: "Olivia Rodrigo \nHoneslty how could you not love this one?",
      icon: "\u266B",
    },
    {
      label: "last watched & loved",
      title: "The Odyssey",
      note: "Longgg but worth it.",
      icon: "\u25B6",
    },
    {
      label: "reading",
      title: "Attention Is All You Need",
      note: "The original transformer paper. I read it for fun, and it was fun.",
      icon: "\u270E",
    },
    {
      label: "building",
      title: "Album Review Bot",
      note: "Teaching a bot to have music opinions.",
      icon: "\u2699",
    },
    {
      label: "last trail",
      title: "Tesuque Peak Trail",
      note: "Definitely for mountain bikes but the views were still gorgeous!",
      icon: "\u25B2",
    },
    {
      label: "puzzling over",
      title: "Octahedron Rubiks Cube",
      note: "Fun but confusing. I'll get it soon... maybe...",
      icon: "\u25A6",
    },
  ],
};

export const interests = [
  { icon: "\u25B2", title: "Climbing", note: "Climbing some V6's lately huge accomplishment for me. Beginning to get in to some ropes. Hopefully moving outdoors soon." },
  { icon: "\u2197", title: "Hiking & Camping", note: "New Mexico spoils you for both. Getting up into the Sangre de Cristos and loving it." },
  { icon: "\u266B", title: "Music", note: "Mostly a listener, occasionally strumming a few notes. See /now for the rotation." },
  { icon: "\u2731", title: "Learning things", note: "Curiosity is the whole engine. Some tab's open right now are Kalshi research papers, Neymar wikipedia, best albums of the 70s, and machine learning for fire prevention." },
  { icon: "\u2699", title: "Coffee", note: "Been brewing my own americanos. Favorite spot right now is Betterday in Santa Fe, NM." },
];

