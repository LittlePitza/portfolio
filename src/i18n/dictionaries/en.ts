const en = {
  meta: {
    title: "Luis Hernández — I build the systems I operate",
    description:
      "Full-stack developer in Querétaro, Mexico. I design, build and maintain web systems with Next.js, TypeScript and PostgreSQL.",
    imageAlt: "Luis Hernández. I build the systems I operate.",
  },
  nav: {
    label: "Main",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    language: "Ver en español",
    skip: "Skip to content",
  },
  curtain: { label: "Loading {page}" },
  tab: ["Come back →", "The systems are still running."] as [string, string],
  update: { message: "A new version of this site is live", action: "Refresh" },
  home: {
    role: "Full-stack developer",
    who: "Luis Hernández, full-stack developer in Querétaro, Mexico",
    /** Read out when a name is chosen by touch; the second touch opens it. */
    chosen: "{name}: {tagline}. Activate it again to open the project.",
    title: "I build the systems I operate.",
    text: "I design, build and maintain the tools people work with, from the database to the last animation.",
    about: "Get to know me",
  },
  work: {
    title: "Projects",
    description: "Six systems in depth: the role, the stack, the numbers and the decisions behind each one.",
    lead: "Six systems, from the database to the screen.",
    open: "See project",
    role: "Role",
    stack: "Stack",
    launch: "Launch",
    numbers: "Numbers",
    status: "Status",
    links: "Links",
    about: "About the project",
    apart: "What is inside",
    next: "Next project",
  },
  about: {
    title: "About me",
    intro:
      "I build software and work across the data, infrastructure and operations it needs to run. My experience includes building an IT department and managing technology innovation projects, from planning through launch.",
    statement: "I write tools for the people who use them every day, and answer for keeping them running.",
    /** Ids, not copy: shared links point at them. */
    anchors: { capabilities: "capabilities", journey: "journey", process: "process" },
    tastes: "What I like",
    headAlt: "Luis drawn in simple shapes: a round head, a quiff that points, a beard ridged like a dial, a black T-shirt and an orange overshirt.",
    capabilities: "What I work with",
    journey: "Journey",
    process: "How I build",
    present: "now",
    responsibilities: "Responsibilities",
    achievements: "Achievements",
    education: "Education and certifications",
    languages: "Languages",
    facts: "Off the clock",
  },
  contact: {
    title: "Contact",
    description:
      "Get in touch with {name}, a software developer in Querétaro, Mexico. Projects, collaborations, code, and résumé.",
    question: "Shall we build something?",
    lead: "Write to me about a project, a collaboration or anything you saw here.",
    copy: "Copy email",
    copied: "Copied",
    copyFailed: "Select it and copy",
    links: "Elsewhere",
    cv: "Résumé (EN)",
    cvOther: "Résumé (ES)",
  },
  notFound: {
    title: "This page isn't here",
    text: "It may have moved, or the address has a typo.",
    home: "Back to home",
    projects: "See the projects",
  },
  footer: {
    made: "Made in Querétaro, Mexico",
    build: "build {sha} · {date}",
    buildLocal: "local build",
    source: "Source on GitHub",
  },
};

export default en;
