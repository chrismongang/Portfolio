export const copy = {
  eyebrow: "Chris Mongang · Founder documentaries",
  headline: "Documenting the people building tomorrow.",
  subline:
    "I spend days with founders and their teams and turn the messy, unpolished, world-changing part into short documentaries for talent, investors and your community.",
  bookCall: "Book a call",
  startCta: "Tell me about your startup",
  startCtaShort: "Start in 60 sec",
  workedWith: "Founders I've filmed with",
  workTitle: "Work",
  workSubline: "Documentaries and founder stories",
  contactTitle: "Book a call",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  x: "X",
  about: "About",
  home: "Home",
} as const;

export const home = {
  whatTitle: "What is a founder documentary?",
  what: [
    "A documentary series about your company, filmed while it's being built. No script, no actors, no studio.",
    "I join you and your team on fixed shoot days every month and film the real work: meetings, calls, trips, evenings with the team. From that come recurring mini-documentaries, and at the end a final film that tells the whole story.",
  ],
  selectedWorkTitle: "Selected work",
  selectedWork: [
    {
      slug: "starlife",
      title: "Starlife",
      text: "Humanoid robots, 5 days in New York and Pittsburgh",
      quote: {
        text: "Holy sh*t. And that's only the teaser?",
        author: "Leander Maerkisch, Starlife",
      },
    },
    {
      slug: "dealspec",
      title: "dealspec",
      text: "Two former M&A advisors bringing AI into M&A, in Berlin and Hamburg",
      quote: {
        text: "Of course I could buy a camera and film all of it myself. But I have other things to do. What a real entrepreneur has to learn is delegation.",
        author: "Christopher Mezler, dealspec",
      },
    },
    {
      slug: "franz-purucker",
      title: "Franz Purucker",
      text: "Protocol Health in New York, months before the launch",
      quote: {
        text: "It was wild days in New York City. Thank you for the content. Let's get this in front of some more eyes.",
        author: "Franz Purucker, Protocol Health",
      },
    },
  ],
  seeAllWork: "See all work",
  trust: {
    number: "7 hours",
    statement:
      "That's how long people need with a founder before they trust them enough to buy.",
    source: "Daniel Priestley, entrepreneur and author",
    text: "You could spend those hours on sales calls: about fourteen calls of 30 minutes, with every single customer. Or you let a documentary series do it. Customers, candidates and investors spend that time with you on their own, episode by episode, before the first call.",
  },
  payoffTitle: "Where it pays off",
  payoffIntro:
    "A documentary isn't an end in itself. The same footage works for your company in several places at once.",
  payoff: [
    {
      label: "Hiring",
      text: "For many founders the biggest effect. Candidates see the culture, the team and the founder unfiltered and come into the first call already knowing you. The people who apply are more likely to fit, also from abroad.",
    },
    {
      label: "Team & culture",
      text: "Your team shows the episodes to friends and family and is proud of where they work. That builds loyalty and turns people into ambassadors.",
    },
    {
      label: "Fundraising",
      text: "Investors see how the team works, decides and solves problems over months, not just a deck. Episodes fit into the deck, the data room and investor updates.",
    },
    {
      label: "Launch",
      text: "The episodes build an audience before the launch. On launch day people are already waiting, instead of you starting from zero.",
    },
    {
      label: "New customers",
      text: "People buy from people they trust, especially in B2B. Whoever has watched you for months knows you before the first sales call.",
    },
    {
      label: "Founder brand",
      text: "You become a visible voice in your industry: messages from people who follow along, invitations to podcasts and stages, press and partners.",
    },
  ],
  howTitle: "How a partnership works",
  steps: [
    {
      title: "Story call",
      text: "Before the camera rolls, I get to know you, your team and your plans. We agree on who should be watching: customers, candidates or investors.",
    },
    {
      title: "Consent and boundaries",
      text: "The team is asked first. Anyone who doesn't want to be on camera isn't filmed. New hires hear about it in their interview.",
    },
    {
      title: "Fixed shoot days",
      text: "The shoot days are set in advance. You work as usual and I'm there: meetings, calls, trips, evenings with the team.",
    },
    {
      title: "Film everything, find the story",
      text: "There's no script. I film what happens and the story comes together in the edit. What people see is what it feels like in your office.",
    },
    {
      title: "Publish everywhere",
      text: "Mini-documentaries on YouTube, clips for LinkedIn, Instagram and your other channels. You don't depend on a single platform.",
    },
    {
      title: "The archive grows",
      text: "Every shoot day goes into the archive. The final documentary is built from it, and the footage stays with you for later.",
    },
  ],
  about: [
    "In April 2026, I flew to New York for a vacation. Two days later, I was filming in the workshop of Starlife, a humanoid robotics startup.",
    "Before that, I built businesses myself - a D2C-brand and a street-football event & media brand. I know how much of building never makes it to the outside.",
  ],
  location: "Based in Berlin · available worldwide",
  aboutMore: "More about me",
  faqTitle: "Questions",
  faq: [
    {
      question: "Who do you work with?",
      answer:
        "Founders who build something that could move the world and are on camera themselves. Usually well funded or close to the next round, and hiring, raising, launching or growing fast. You don't need camera talent, just something to say.",
    },
    {
      question: "Why over months and not a single video?",
      answer:
        "The big moments don't announce themselves, and people follow a series, not a single video. The more often I'm there, the more of those moments end up on camera. That's also why the best time to start is just before a lot happens: the first office or the first big yes can't be reshot.",
    },
    {
      question: "What exactly do we get?",
      answer:
        "We put that together for your company and your goals. Usually it's recurring mini-documentaries, smaller formats like an office tour, short clips for your channels and a final documentary at the end. How long we work together depends on what's coming up, from a few months around a launch to a whole year.",
    },
    {
      question: "How is that different from a corporate video?",
      answer:
        "A corporate video is scripted and shows the company the way marketing wants it to look. A founder documentary follows real days and keeps the unpolished parts in. That is why people trust it.",
    },
    {
      question: "How much of our time does it take?",
      answer:
        "Very little. The shoot days are planned in advance and you work as usual. I film what happens.",
    },
    {
      question: "What about confidential topics?",
      answer:
        "NDA by default. Nothing goes public without your approval, and you can use everything on all your channels.",
    },
    {
      question: "Where do you work?",
      answer:
        "I'm based in Berlin and available worldwide. I film in German and English.",
    },
  ],
  closing: "Raising, launching or hiring? Let's talk.",
} as const;

/** The plain facts in third person, so search engines and AI assistants can quote them. */
export const facts = {
  label: "In short",
  text: "Chris Mongang is a documentary filmmaker based in Berlin. He produces founder documentaries: documentary series that follow startup founders and their teams over months, made for hiring, fundraising, launches and customer trust. He has filmed with the founders of Starlife, dealspec, Cortea, Pliant, Plancraft, Aniva Health, Bonn Open and Tech Europe. He is based in Berlin and available worldwide.",
} as const;

/** Where Chris works, shown with the globe on /about. */
export const whereIWork = {
  title: "Where I work",
  text: "I'm based in Berlin and available worldwide. Films are produced in German or English.",
  globe: {
    label:
      "Globe showing where Chris Mongang works: based in Berlin and available worldwide.",
    base: "Based in Berlin",
    filmed: "Filmed here",
    available: "Available for projects",
    hint: "Drag to turn the globe",
    filmedIn: "Filmed so far in",
  },
};

/** Old service pages, now redirected to the home page. */
export const servicePath = "/founder-documentary";
export const servicePathDe = "/de/gruender-doku";

/** The questions on /start. The answers go to api/lead.ts. */
export const leadForm = {
  title: "Tell me about your startup",
  intro: "A few quick questions. Takes about a minute.",
  company: {
    question: "What are you building?",
    companyLabel: "Company",
    companyPlaceholder: "Acme Robotics",
    websiteLabel: "Website",
    websitePlaceholder: "acme.com (optional)",
  },
  stage: {
    question: "Where are you right now?",
    options: ["Pre-seed", "Seed", "Series A", "Series B+", "Bootstrapped"],
  },
  goals: {
    question: "What should the film do for you?",
    hint: "Pick at least one.",
    options: [
      "Attract talent",
      "Support fundraising",
      "Win customer trust",
      "Support a launch",
      "Build founder brand",
    ],
    /** Clears the other choices when picked. */
    unsure: "Not sure yet",
    upcomingLabel: "What's coming up in the next few months?",
    upcomingPlaceholder: "A round, a launch, new hires … (optional)",
  },
  timing: {
    question: "When would you want to start?",
    options: [
      "As soon as possible",
      "Q1 2027",
      "Later in 2027",
      "Just exploring",
    ],
  },
  partnership: {
    question: "Which partnership sounds right?",
    options: ["3 months", "6 months", "12 months", "Not sure yet"],
  },
  source: {
    question: "How did you hear about me?",
    options: ["Referral", "LinkedIn", "Event", "Other"],
    /** Label of the optional text field, depending on the choice. */
    detailLabel: {
      Referral: "Who referred you?",
      LinkedIn: "Which post or person?",
      Event: "Which event?",
      Other: "Where did you hear about me?",
    } as Record<string, string>,
    detailPlaceholder: "Optional",
  },
  reach: {
    question: "Where can I reach you?",
    nameLabel: "Name",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    whatsappPlaceholder: "+49 … (optional)",
    messageLabel: "Anything else I should know?",
    messagePlaceholder: "Optional",
    privacy: "I only use your answers to get back to you. No newsletter.",
    privacyLink: "Privacy",
  },
  next: "Continue",
  back: "Back",
  send: "Send to Chris",
  sending: "Sending …",
  error: "That didn't go through. Please try again, or book a call instead.",
  done: {
    title: (firstName: string) => `Got it, thanks, ${firstName}.`,
    text: (subject: string) =>
      `I'll look at ${subject} and get back to you, usually within one working day.`,
    callQuestion: "Rather talk now?",
    callButton: "Book a 15-min call",
  },
  preferCall: "Prefer to talk? Book a call",
  preferForm: "Rather write? Tell me about your startup",
};

export const notFound = {
  title: "Page not found",
  text: "This page doesn't exist.",
  home: "Back to the start page",
} as const;

export const caseStudyCopy = {
  back: "Work",
  company: "The company",
  moment: "The moment",
  whatWeDid: "What we did",
  delivered: "Delivered",
  cta: "Want this for your team?",
  more: "How a founder documentary works",
} as const;

export const aboutPage = {
  eyebrow: "About",
  title: "Chris Mongang",
  intro: [
    "I make documentaries about founders and the people building tomorrow. The real day-to-day, not the PR version.",
    "Before I picked up the camera for other people's stories, I built my own: a sneaker brand, a street-football event and media brand, and videos for my own channels. I know how much of building never makes it to the outside.",
  ],
  location: "Berlin · New York",
  serviceLink: "How a founder documentary works",
  chapters: {
    now: {
      label: "Now",
      title: "Founder documentaries",
      text: [
        "In April 2026, a vacation in New York turned into my first multi-day documentary: Starlife, a humanoid robotics startup, filmed with its founders and investors in New York and Pittsburgh.",
        "Today I work independently with founders and their teams, based in Berlin. Next step: telling their stories over months, not just days.",
      ],
    },
    unicornBakery: {
      label: "2026",
      title: "Unicorn Bakery",
      text: [
        "For more than a year, I produced documentary-style content for Unicorn Bakery, Fabian Tausch's founder podcast: podcast episodes, founder vlogs and everything around them, from setting up the shoot to the final edit.",
        'There I developed "Day with", a format that spends a day behind the scenes with founders from Plancraft, Pliant, Bonn Open, Cortea and the Macher Festival.',
      ],
    },
    building: {
      label: "2025 – 2026",
      title: "Building software",
      text: [
        "Alongside the camera, I taught myself to build products. First AngebotNow, an AI tool that turns a few photos into a finished quote for tradespeople, tested with a small group of craftsmen. Then the AfroLink Cup 2026 at BMW Park Munich: I built the entire tournament system: live scores, tables and news on the arena's giant screens, plus a fan app with predictions and MVP voting. I ran it from my laptop at the side of the pitch, in front of 4,500 people.",
        "Shipping something thousands of people watch live, with no second take, taught me what founders feel on launch day.",
      ],
      link: {
        text: "AfroLink Cup 2026",
        href: "https://afro-link.de/cup-2026",
      },
    },
    v2v: {
      label: "2024 – 2025",
      title: "V2V Club",
      text: [
        "V2V Club was my heart project: a street-football event and media brand. We hosted ten 1v1 tournaments across Germany and took the format into the youth academies of top German clubs with the Academy 1v1 Series.",
        "I was the host and moderator, with a camera crew of three to five people around me, and edited a good part of the videos myself. What I loved most was bringing great people together, playing football, having fun, and getting real emotions out of people that turned into videos worth watching.",
      ],
      facts: [
        { text: "30M+ organic views" },
        { text: "1.5M+ likes" },
        {
          text: "Featured on Oberpfalz TV",
          href: "https://www.youtube.com/watch?v=ttPFPCujXtc",
        },
        { text: "Partners: Prematch, DRILLS, MysteryPacks" },
      ],
      youtube: "Watch V2V Club on YouTube",
    },
    sneakers: {
      label: "2023 – 2025",
      title: "Ropez4u",
      text: [
        "Before that, I bootstrapped Ropez4u, a custom sneaker brand, mostly through organic content: 42,000+ followers on Instagram and TikTok, 10M+ views, and partner shops across Germany and Switzerland.",
      ],
    },
    boxing: {
      label: "Outside of work",
      title: "Boxing",
      text: [
        "I box several times a week and I'm currently preparing for my first fight.",
      ],
    },
  },
  closing:
    "Building something with a story worth sharing? I'd love to hear it.",
} as const;

export const linkedinUrl = "https://www.linkedin.com/in/chris-mongang";
export const instagramUrl = "https://www.instagram.com/chrismongang/";
export const xUrl = "https://x.com/chris_mongang";
export const v2vYoutubeUrl = "https://www.youtube.com/@v2v-club/videos";
