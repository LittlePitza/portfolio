import { site } from "@/content/site";

const en = {
  meta: {
    title: "Luis Hernández, full-stack developer in Querétaro, Mexico",
    description:
      "I build web applications with Next.js, TypeScript and PostgreSQL, with hands-on IT infrastructure and support experience. Projects, background and contact.",
    imageAlt: `Luis Hernández, full-stack developer. ${site.claim.en}`,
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
  tab: ["Luis Hernández", "Full-stack developer"] as [string, string],
  update: { message: "A new version of this site is live", action: "Refresh" },
  home: {
    role: "Full-stack developer",
    who: "Luis Hernández, full-stack developer in Querétaro, Mexico",
    /** Read out when a name is chosen by touch; the second touch opens it. */
    chosen: "{name}: {tagline}. Tap it again to open the project.",
    title: site.claim.en as string,
    offer: "Web applications and internal tools for companies and teams, from the database to the screen.",
    write: "Tell me about your project",
    screens: "See them at work",
    sample: "Real screens, made-up data. The apps are in Spanish.",
    services: "What you can ask me for",
    shownBy: "Projects where I did it",
    hello: "Hi, I'm Luis.",
    text: "I'm a full-stack developer based in Querétaro, Mexico. I used to run servers, networks and support, so I also plan for what happens after launch.",
    about: "More about me",
  },
  work: {
    title: "Projects",
    description: "Six web and desktop systems: what they solve, my role and the decisions behind each one.",
    lead: "Six systems I built: what each one solves and what I decided along the way.",
    open: "See project",
    role: "Role",
    stack: "Built with",
    launch: "Date",
    numbers: "Numbers",
    status: "Status",
    links: "Links",
    about: "About the project",
    problem: "The problem",
    did: "What I did",
    changes: "What changes",
    screens: "What it looks like",
    sample: "Real screens, made-up data. The app is in Spanish.",
    apart: "How it works",
    next: "Next project",
  },
  about: {
    title: "About me",
    intro:
      "I'm a full-stack developer at Ciudad Maderas, based in Querétaro, Mexico. Before that I ran IT at a plastics recycling plant, where I restructured the department and built its help desk, time clock and online store. I have also managed servers and networks, and supported more than 200 users at a construction company.",
    description:
      "Full-stack developer in Querétaro, Mexico, with experience in servers, networks and support. Background, technologies and how I work.",
    statement: "I started in IT supporting the systems other people used. Now I build systems.",
    /** Ids, not copy: shared links point at them. */
    anchors: { capabilities: "capabilities", journey: "journey", process: "process" },
    tastes: "What I like",
    headAlt:
      "Luis drawn in ink: black hair combed up, a beard, glasses, headphones, a black T-shirt and an orange overshirt.",
    capabilities: "What I work with",
    journey: "Experience",
    process: "How I work",
    present: "now",
    responsibilities: "Responsibilities",
    achievements: "Achievements",
    education: "Education and certifications",
    languages: "Languages",
  },
  contact: {
    title: "Contact",
    description: "Contact {name}, a full-stack developer in Querétaro, Mexico. Email, LinkedIn, GitHub and résumé.",
    question: "Tell me what you need.",
    lead: "Write to me about a project, a collaboration or something you saw here. If it's a project, tell me what problem you want to solve, who would use it and by when.",
    next: "What happens next",
    steps: [
      { title: "I read your message", text: "I reply by email with the questions I need answered." },
      {
        title: "I write the problem down",
        text: "You get in writing what I understood, what I would do first and what I would leave out.",
      },
      { title: "You decide", text: "If it convinces you, we agree on the scope before any code." },
    ],
    copy: "Copy email",
    copied: "Copied",
    copyFailed: "Select it and copy",
    links: "Elsewhere",
    cv: "Résumé in English (PDF)",
    cvOther: "Résumé in Spanish (PDF)",
  },
  notFound: {
    title: "This page isn't here",
    text: "It may have moved, or the address has a typo.",
    home: "Back to home",
    projects: "See the projects",
  },
  footer: {
    made: "Made in Querétaro, Mexico",
    build: "Updated {date}",
    buildLocal: "Local version",
    source: "Source on GitHub",
  },
};

export default en;
