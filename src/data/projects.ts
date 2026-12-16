export type Person = {
  name: string;
  linkedin: string;
};

export type CaseStudy = {
  slug: string;
  /** Text for search results and link previews. Falls back to the first paragraph. */
  description?: string;
  /** Link preview image in /public, ideally 1200×630. Falls back to a Mux still. */
  ogImage?: string;
  youtubeId?: string;
  /** Day the film went public on YouTube, as YYYY-MM-DD. */
  published?: string;
  /** Length of the published film. */
  durationSeconds?: number;
  muxPlaybackId?: string;
  location?: string;
  /** What the company does. Text may contain [links](https://…). */
  company: string;
  /** Why this was the right time to film. */
  moment: string;
  whatWeDid: string;
  /** Only for films that have actually been handed over. */
  delivered?: string;
  quote?: { text: string; author: string };
};

export type Project = {
  id: string;
  company: string;
  people: Person[];
  playbackId: string;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    id: "delvo",
    company: "Delvo",
    playbackId: "aUtbIY4w4LcYNBECrcMKWs7OI6cLoagvep5wR79dPgs",
    people: [
      {
        name: "Erik Oberländer",
        linkedin: "https://www.linkedin.com/in/erikoberlaender",
      },
    ],
    caseStudy: {
      slug: "delvo",
      description:
        "Founder documentary with Erik Oberländer, Darius Dresp and Jonas Keutel of Delvo, the Berlin startup building AI for strategic procurement that prepares every supplier negotiation. Filmed in Berlin, with their investor Felix Plapperer of BOOOM.",
      muxPlaybackId: "aUtbIY4w4LcYNBECrcMKWs7OI6cLoagvep5wR79dPgs",
      published: "2026-12-16",
      durationSeconds: 65,
      location: "Berlin",
      company:
        "[Delvo](https://www.delvo.ai/) builds procurement superintelligence: AI that takes strategic procurement teams from category strategy to signed deal. It analyses spend, suppliers and markets, turns the insights into category strategies and prepares every supplier negotiation with the company’s own data. The team decides, Delvo does the groundwork. Founded in Berlin by [Erik Oberländer](https://www.linkedin.com/in/erikoberlaender) (CEO), [Darius Dresp](https://www.linkedin.com/in/dariusdresp) (CPO) and [Jonas Keutel](https://www.linkedin.com/in/jonaskeutel) (CTO), and backed by [BOOOM](https://booom.vc/) among others.",
      moment:
        "Three founders who have lived strategic procurement themselves, now rebuilding how industrial companies negotiate with their suppliers. A young team in a market where every negotiation counts, closing difficult enterprise sales at a pace that surprised even their investor.",
      whatWeDid:
        "Four shoot days in Berlin with the founders and the team: the office, workshops with customers and students, the hiring of new team members and a conversation with their investor [Felix Plapperer](https://www.linkedin.com/in/felixplapperer), General Partner at BOOOM. He sums up why he backed them: “Delvo is the company that started in that point where everybody else wants to be in now.”",
      delivered: "Teaser. The pilot documentary is in post-production.",
    },
  },
  {
    id: "tech-europe-hackathon",
    company: "Tech Europe Hackathon",
    playbackId: "NxtM1yBrfoc01x7n4NdaL00VSZ9i2dnBEGjko4ZU2K2bo",
    people: [
      {
        name: "Vitor Fernandez",
        linkedin: "https://www.linkedin.com/in/vf-castro",
      },
      {
        name: "Elia Hilse",
        linkedin: "https://www.linkedin.com/in/eliahilse",
      },
    ],
    caseStudy: {
      slug: "tech-europe-hackathon",
      muxPlaybackId: "NxtM1yBrfoc01x7n4NdaL00VSZ9i2dnBEGjko4ZU2K2bo",
      company:
        "Vitor and Elia built [SCP](https://scp.dev/) at the Tech Europe Hackathon: a message layer that lets coding agents across tools like Claude Code and Codex talk to each other.",
      moment:
        "One hackathon: an idea, a few hours to build it and a pitch in front of the judges. Whether they won is revealed in the documentary.",
      whatWeDid:
        "I followed Vitor and Elia through the hackathon, from the first idea to the final pitch, to tell their story up close.",
      delivered: "Teaser. The full documentary is in post-production.",
    },
  },
  {
    id: "macher-festival",
    company: "Macher Festival",
    playbackId: "8EqA2g3pcLEtuTBzQALVZTHk2XCSzTwZN2h3OhVzC88",
    people: [
      {
        name: "Daniel Michailidis",
        linkedin: "https://www.linkedin.com/in/daniel-michailidis-9a76a3123",
      },
    ],
    caseStudy: {
      slug: "macher-festival",
      youtubeId: "iFKOEHKQZao",
      published: "2026-10-14",
      durationSeconds: 2423,
      location: "Ferropolis",
      company:
        "[Macher Festival](https://www.macherfestival.io/), a hands-on festival where thousands of young people build vehicles, learn crafts and try out ideas, led by managing director Daniel Michailidis.",
      moment:
        "Festival days, when months of planning have to work in real time.",
      whatWeDid:
        "I followed Daniel for Unicorn Bakery’s “Day with” format: what it really takes behind the scenes to run the festival.",
      delivered: "“Day with” episode for Unicorn Bakery",
    },
  },
  {
    id: "aniva-health",
    company: "Aniva Health",
    playbackId: "Qsxxyows6HHSO00vjx3O5TsKs7RzLkGZHi2vQn01FJ2mc",
    people: [
      {
        name: "Jan Hecker",
        linkedin: "https://www.linkedin.com/in/janhecker",
      },
      {
        name: "Noah Petermann",
        linkedin: "https://www.linkedin.com/in/noahpetermann",
      },
    ],
  },
  {
    id: "pliant",
    company: "Pliant",
    playbackId: "Vejw4AvMFq6TypiWPoKa8YNWKM1Ltf2Wo029fm1ZsKyg",
    people: [
      { name: "Malte Rau", linkedin: "https://www.linkedin.com/in/malterau" },
    ],
  },
  {
    id: "bonn-open",
    company: "Bonn Open",
    playbackId: "mgn00v6tQb2MC6OIuvIWWT7XeATDhXtwVpk00jl5chXk8",
    people: [
      {
        name: "André Christ",
        linkedin: "https://www.linkedin.com/in/andrechrist",
      },
    ],
    caseStudy: {
      slug: "bonn-open",
      youtubeId: "Gn5wdPP4sfo",
      published: "2026-10-07",
      durationSeconds: 1587,
      location: "Bonn",
      company:
        "Bonn Open, a tennis tournament built by André Christ after he sold LeanIX to SAP.",
      moment:
        "Tournament week. Instead of taking time off after the exit, André went straight into the next big project.",
      whatWeDid:
        "A “Day with” for Unicorn Bakery, with interviews with Dominic Thiem, Mona Neubaur and Romy Kölzer, on life after a career, and what entrepreneurship and elite sport have in common.",
      delivered: "“Day with” episode for Unicorn Bakery",
    },
  },
  {
    id: "tech-europe",
    company: "Tech Europe",
    playbackId: "2rgFjSlsR12jsFFh8FLaMhAnSunRnrJbiy578EyOxfU",
    people: [
      {
        name: "Bela Wiertz",
        linkedin: "https://www.linkedin.com/in/bela-wiertz",
      },
    ],
    caseStudy: {
      slug: "tech-europe",
      youtubeId: "Rl6PRkdeKC0",
      published: "2026-07-17",
      durationSeconds: 1902,
      location: "Berlin",
      company:
        "Tech Europe, a conference for the people bringing AI into real-world use. Technical, with the ones working at the cutting edge.",
      moment:
        "The 24 hours before the doors open. Built from zero: speakers, partners, audience, venue and marketing.",
      whatWeDid:
        "I followed Bela and the team before and during the conference: what it really looks like to put on an event of this size.",
      delivered: "Event documentary",
    },
  },
  {
    id: "starlife",
    company: "Starlife",
    playbackId: "H9vNKjUDo00rT02CAL5bRUdX3TCb00IhYNVV8VBBeti01fc",
    people: [
      {
        name: "Leander Maerkisch",
        linkedin: "https://www.linkedin.com/in/leandermaerkisch/",
      },
    ],
    caseStudy: {
      slug: "starlife",
      description:
        "With Leander Maerkisch in New York and Pittsburgh: in the office, in clinics and with investors. A documentary about Starlife and robots that make physical work possible remotely.",
      ogImage: "/og/starlife.jpg",
      muxPlaybackId: "H9vNKjUDo00rT02CAL5bRUdX3TCb00IhYNVV8VBBeti01fc",
      location: "New York",
      company:
        "Starlife builds humanoid robots that make physical work possible remotely.",
      moment:
        "First deployments in clinics, conversations with investors and an event in Pittsburgh.",
      whatWeDid:
        "5 days in New York and Pittsburgh: in the office, in the workshop with co-founder and CTO [Satrajit Chatterjee](https://www.linkedin.com/in/satrajit-chatterjee/), in the clinics where the robots are deployed, and with investors [Mike Mahlkow](https://www.linkedin.com/in/mikemahlkow/) and [Paige Craig](https://www.linkedin.com/in/paigecraig/). It started as a vacation: [Fabian Tausch](https://www.linkedin.com/in/fabian-tausch/) connected me with Mike, who called a few founders the same day. Leander was the first to reply. We started filming the next morning.",
      quote: {
        text: "Holy sh*t! And that's only the teaser? Where's the Oscar?",
        author: "Leander Maerkisch, Co-Founder & CEO, Starlife",
      },
    },
  },
  {
    id: "protocol-health",
    company: "Protocol Health",
    playbackId: "mRq37hzdjogE6JWCdfczgOSbhbh44Q6t02axEtvU4sm4",
    people: [
      {
        name: "Franz Purucker",
        linkedin: "https://www.linkedin.com/in/franz-purucker",
      },
    ],
    caseStudy: {
      slug: "franz-purucker",
      description:
        "Founder documentary with Franz Purucker of Protocol Health, filmed in New York in the early days, months before the launch.",
      muxPlaybackId: "9sl5Da1rsXOI7QiH00nZhCVZtkWGoM5tBHYfxXev8wyY",
      location: "New York",
      company:
        "[Protocol Health](https://www.protocolhealth.com/) coaches founders, investors and executives to build habits they can sustain: a human coach for training, nutrition and recovery, backed by AI, wearables and medical diagnostics. Franz even got certified as a personal trainer to understand his customers better.",
      moment:
        "A research trip to New York in June 2026: the early days, months before Protocol Health came out of stealth.",
      whatWeDid:
        "I followed Franz closely in New York and asked him a lot of questions along the way. I also interviewed investors and people who know him: [Jubin Gorji](https://www.linkedin.com/in/jubingorji/), [Mike Mahlkow](https://www.linkedin.com/in/mikemahlkow/), [Maxime Kantenwein](https://www.linkedin.com/in/maximekantenwein/) and [Greg Pala](https://www.linkedin.com/in/greg-pz/). The goal: capture as many authentic moments of this phase as possible.",
      quote: {
        text: "It was wild days in New York City. Thank you for the content. Let's get this in front of some more eyes.",
        author: "Franz Purucker, Founder, Protocol Health",
      },
    },
  },
  {
    id: "dealspec",
    company: "dealspec",
    playbackId: "P6ff6TU3TPDA8qKi402xF6gMiyq00r00S6QmJBuSqJQl2g",
    people: [
      {
        name: "Christopher Mezler",
        linkedin: "https://www.linkedin.com/in/christophermezler",
      },
      {
        name: "Vincent Favro",
        linkedin: "https://www.linkedin.com/in/vincentfavro",
      },
    ],
    caseStudy: {
      slug: "dealspec",
      description:
        "Founder documentary with Christopher Mezler and Vincent Favro of dealspec, the Berlin startup building an AI operating system for M&A advisors, private equity and search funds. Filmed in Berlin and Hamburg.",
      muxPlaybackId: "u8EmV01jDV12Vv01AH6fbQyIHSUDtZmy00qrn5YVEELoF8",
      published: "2026-12-08",
      durationSeconds: 58,
      location: "Berlin & Hamburg",
      company:
        "[dealspec](https://www.dealspec.de/) is building an operating system for M&A advisors, private equity and search funds: software and service in one, from deal sourcing to the data room. Founded in Berlin in 2025 by Christopher Mezler and Vincent Favro, both former M&A advisors.",
      moment:
        "Two young founders bringing AI into one of the most traditional, relationship-driven industries there is. Client kick-offs, the hunt for a new office and a trip to Hamburg that almost didn’t happen.",
      whatWeDid:
        "Three shoot days in Berlin and Hamburg, from Christopher’s morning routine to client calls, walks through Mitte and late-night conversations about the M&A industry. Vincent summed up why the two of them are the right founders for it: “You can look up online how a deal process works. But you have to know what goes on in an office tower at 3 a.m. when the deadline is at 7.”",
      delivered: "Teaser. The pilot episode is in post-production.",
      quote: {
        text: "Of course I could buy a camera and film all of it myself. But I have other things to do. What a real entrepreneur has to learn is delegation.",
        author: "Christopher Mezler, Co-Founder, dealspec",
      },
    },
  },
  {
    id: "cortea",
    company: "Cortea",
    playbackId: "eA5yK02AUpelEXBa9ZIQt58qahaa01j5cDl6UqvFX93a8",
    people: [
      {
        name: "Valentin Neumann",
        linkedin: "https://www.linkedin.com/in/valentinneumann",
      },
      {
        name: "Philipp Hövelmann",
        linkedin: "https://www.linkedin.com/in/philipp-hoevelmann",
      },
    ],
    caseStudy: {
      slug: "cortea",
      youtubeId: "qiBnmScpjHY",
      published: "2026-09-30",
      durationSeconds: 1279,
      company:
        "[Cortea](https://www.cortea.ai/) builds AI agents for audits, used by firms like Forvis Mazars and KPMG.",
      moment:
        "The day-to-day of building an AI startup. The film stays with the two founders.",
      whatWeDid:
        "A “Day with” for Unicorn Bakery: a look behind the scenes at how this AI startup actually gets built.",
      delivered: "“Day with” episode for Unicorn Bakery",
    },
  },
  {
    id: "tokura",
    company: "Tokura",
    playbackId: "Yi02oLnIHgLso2z5bHVsX0037gLkAFGkOpfaci23Hpxus",
    people: [
      {
        name: "Dr. Daniel Kreter",
        linkedin: "https://www.linkedin.com/in/danielkreter",
      },
    ],
  },
  {
    id: "mitte",
    company: "Mitte",
    playbackId: "yqy97ClB9L700RaJyawTKWkx700ZOvh9BGsBTplWqq007U",
    people: [
      {
        name: "Bastian Krautwald",
        linkedin: "https://www.linkedin.com/in/bastian-krautwald",
      },
    ],
  },
  {
    id: "plancraft",
    company: "Plancraft",
    playbackId: "jU73EbFmxPRdW01UixB5L4idE92c00D4YcyVeFXlqtmu8",
    people: [
      {
        name: "Julian Wiedenhaus",
        linkedin: "https://www.linkedin.com/in/julianwiedenhaus",
      },
    ],
  },
  {
    id: "remi-health",
    company: "Remi Health",
    playbackId: "wM3PqHepLNsnEqC8Evc1Hw02Mra0265j7oyYjdgj024DI00",
    people: [
      {
        name: "Anthony Bielenstein",
        linkedin: "https://www.linkedin.com/in/anthony-bielenstein",
      },
    ],
  },
];
