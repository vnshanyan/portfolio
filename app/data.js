// ---------------------------------------------------------------------------
// EDIT ALL YOUR CONTENT HERE.
// This is the single source of truth for the site copy. Replace the placeholder
// text with your real details. Nothing else needs to change.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Varduhi Nshanyan",
  brand: "Tech with Varduhi",
  // TODO: your one-line headline.
  tagline: "Data & AI/ML enthusiast building intelligent, human-centered solutions.",
  location: "Remote", // e.g. "Yerevan, Armenia" or "Remote"
  email: "vardouhy.nshanyan@gmail.com",

  // Social links — leave a value empty ("") to hide that link.
  // IMPORTANT: set githubUsername to enable the live Projects feed.
  githubUsername: "varduhi-nshanyan", // TODO: replace with your real GitHub username
  linkedin: "https://www.linkedin.com/in/", // TODO
  twitter: "", // optional

  // Files placed in /public. Replace these placeholder files with your own.
  photo: "/photo.svg", // TODO: replace with /photo.jpg (a real headshot)
  resume: "/resume.pdf", // TODO: drop your real resume.pdf into /public

  // A short bio. Keep it to 2–4 sentences.
  bio: [
    "I'm Varduhi — a data and AI/ML-focused technologist who loves turning messy data into clear, useful products.",
    "I enjoy the full journey: exploring data, training models, and shipping clean interfaces that make the results easy to use. I'm always learning and excited to bring curiosity and rigor to a team.",
  ],
};

// ---------------------------------------------------------------------------
// Work experience — most recent first.
// ---------------------------------------------------------------------------
export const experience = [
  {
    role: "Data / ML — Your Title",
    company: "Company Name",
    period: "2024 — Present",
    points: [
      "TODO: A concrete thing you built or improved, with impact if you have numbers.",
      "TODO: A tool, model, or pipeline you worked on.",
      "TODO: A collaboration or ownership highlight.",
    ],
  },
  {
    role: "Previous Role",
    company: "Company Name",
    period: "2022 — 2024",
    points: [
      "TODO: What you did here.",
      "TODO: A result or skill you demonstrated.",
    ],
  },
];

// ---------------------------------------------------------------------------
// Skills — grouped. Add/remove groups freely.
// ---------------------------------------------------------------------------
export const skills = [
  { group: "Languages", items: ["Python", "SQL", "JavaScript"] },
  { group: "Data & ML", items: ["pandas", "NumPy", "scikit-learn", "TensorFlow / PyTorch"] },
  { group: "Tools", items: ["Git", "Jupyter", "Docker", "Power BI / Tableau"] },
  { group: "Web", items: ["React", "Next.js", "Tailwind CSS"] },
];

// Short personal strengths / characteristics.
export const strengths = [
  { title: "Fast learner", desc: "Pick up new tools and domains quickly and enjoy the challenge." },
  { title: "Detail-oriented", desc: "Care about data quality, correctness, and clean, readable work." },
  { title: "Clear communicator", desc: "Translate technical work into plain language for any audience." },
  { title: "Ownership", desc: "Take initiative and follow problems through to a shipped result." },
];

// A few bullet reasons an employer should hire you.
export const whyHire = [
  "I combine ML/data skills with the ability to ship a polished end product.",
  "I'm curious and self-directed — I close knowledge gaps without hand-holding.",
  "I care about impact, not just models — clarity, usefulness, and follow-through.",
];

// ---------------------------------------------------------------------------
// Optional: repo names to feature at the top of the Projects grid.
// These must match your repository names exactly. Others still load below them.
// ---------------------------------------------------------------------------
export const featuredRepos = [
  // "my-cool-ml-project",
];
