export const siteConfig = {
  name: "Edwin Odhiambo",
  role: "Full Stack Developer",
  url: "https://edwin-odhiambo.onrender.com",
  email: "eo657034@gmail.com",
  phone: "+254748461162",
  phoneDisplay: "+254 748 461 162",
  whatsapp: "254748387963",
  whatsappDisplay: "+254 748 387 963",
  location: "Nairobi, Kenya",
  availability: "Available for select projects",
  socials: {
    github: "https://github.com/edwin-odhiambo",
    linkedin: "https://linkedin.com/in/edwin-odhiambo-7091013a9",
  },
};

export const featuredVideo = {
  project: "Adhis Beauty Inn",
  src: "/videos/adhis-beauty-inn-portrait.mp4",
  poster: "/images/posters/adhis-beauty-inn-portrait.jpg",
};

export type ProjectStatus = "Live" | "Concept";
export type ProjectTheme =
  | "flevies"
  | "school"
  | "beauty"
  | "matatu"
  | "business"
  | "adhis"
  | "painting";

export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
  width?: number;
  height?: number;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectHighlight = {
  title: string;
  text: string;
};

export type ProjectArchitecture = {
  label: string;
  layers: string[];
  note: string;
};

export type ProjectVideo = {
  title: string;
  meta: string;
  src: string;
  poster?: string;
  caption: string;
  aspect?: string;
  portrait?: boolean;
  silent?: boolean;
};

export type Project = {
  id: string;
  number: string;
  slug: string;
  title: string;
  indexTitle: string;
  category: string;
  discipline: string;
  status?: ProjectStatus;
  summary: string;
  description: string;
  brief?: string;
  approach?: string;
  role?: string;
  services?: string[];
  tech?: string[];
  theme: ProjectTheme;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  images?: ProjectImage[];
  videos?: ProjectVideo[];
  video?: string;
  poster?: string;
  videoPortrait?: boolean;
  videoAspect?: string;
  liveUrl?: string;
  featured?: boolean;
  metrics?: ProjectMetric[];
  highlights?: ProjectHighlight[];
  architecture?: ProjectArchitecture;
};

export const projects: Project[] = [
  {
    id: "flevies-beauty",
    number: "01",
    slug: "flevies-beauty",
    title: "Flevie's Beauty",
    indexTitle: "Flevie's Beauty",
    category: "Beauty · Booking platform",
    discipline: "Product & platform",
    status: "Live",
    summary:
      "A complete appointment platform for a Nairobi hair, wig and lash atelier — catalogue, server-validated availability, owner console and WhatsApp handoff.",
    description:
      "Flevie's Beauty needed more than a beautiful landing page. The studio needed a catalogue that stays current, a booking flow that respects the diary, and an owner console that does not require a developer to update. I designed and built the full platform: a media-rich public site, a unified appointment flow, a PostgreSQL ledger and a password-protected staff console.",
    brief:
      "Hair, wigs and lashes under one roof — but every enquiry still moved through DMs and screenshots. The studio wanted one considered destination that could take a request, hold it against real availability, and hand the conversation to WhatsApp only when it mattered.",
    approach:
      "I started with the constraint that made the product trustworthy: the browser never decides what is available. Availability, buffers and booking rules live on the server, in PostgreSQL, and are exposed through a small set of use cases. The interface stays quiet so the work — the hair, the finish, the atmosphere — leads.",
    role: "Design, engineering, database & deployment",
    services: ["Product design", "Design engineering", "Full-stack build", "Owner console"],
    tech: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Zod"],
    theme: "flevies",
    image: "/images/flevies/flevies-live-desktop.png",
    imageAlt:
      "Flevie's Beauty homepage with an editorial headline and an arch-cropped portrait of a client.",
    imageWidth: 1440,
    imageHeight: 1000,
    images: [
      {
        src: "/images/flevies/flevies-live-services.png",
        alt: "Flevie's Beauty services page listing hair, wig and lash services with durations.",
        caption: "The catalogue — disciplines, durations and quote-on-consultation pricing.",
        wide: true,
        width: 1440,
        height: 1400,
      },
      {
        src: "/images/flevies/flevies-live-booking.png",
        alt: "Flevie's Beauty three-step appointment request page with service and date fields.",
        caption: "One request flow: service, preferred time, then the studio confirms on WhatsApp.",
        width: 1440,
        height: 1200,
      },
      {
        src: "/images/flevies/flevies-live-gallery.png",
        alt: "Flevie's Beauty gallery of stills and films filtered by discipline.",
        caption: "The portfolio — stills and film, filtered by discipline.",
        width: 1440,
        height: 1500,
      },
      {
        src: "/images/flevies/blonde-curl-portrait.jpg",
        alt: "Portrait of a client wearing a soft blonde curly wig styled by Flevie's Beauty.",
        caption: "Owner-supplied brand photography, carried through the platform.",
        width: 899,
        height: 1599,
      },
      {
        src: "/images/flevies/boho-braid-crown.jpg",
        alt: "Detail of a boho braid crown finished at the Flevie's Beauty studio.",
        caption: "The detail is the product.",
        width: 960,
        height: 1280,
      },
    ],
    videos: [
      {
        title: "Flevie's Beauty walkthrough",
        meta: "PUBLIC SITE",
        src: "/videos/flevies-beauty-walkthrough.mp4",
        poster: "/images/posters/flevies-beauty-walkthrough.jpg",
        caption: "A screen-recorded tour of the Flevie's Beauty website.",
        aspect: "1600 / 780",
      },
    ],
    liveUrl: "https://flevies-beauty.onrender.com",
    featured: true,
    metrics: [
      { value: "13", label: "Services in the live catalogue" },
      { value: "03", label: "Disciplines, one destination" },
      { value: "01", label: "Unified request flow" },
    ],
    highlights: [
      {
        title: "Availability that can be trusted",
        text: "Server-side rules check the diary, service duration and buffer time before a request is saved. The interface can only ask; PostgreSQL answers.",
      },
      {
        title: "A quiet, editorial front end",
        text: "Cormorant Garamond and Jost, a warm bone palette and owner-supplied photography. The design gives the work room instead of competing with it.",
      },
      {
        title: "An owner console, not a developer ticket",
        text: "A password-protected console for the catalogue, settings, blocked dates and appointment requests — signed sessions, Zod validation and no direct database access from the browser.",
      },
    ],
    architecture: {
      label: "Portfolio-described architecture",
      layers: [
        "Visitors and studio staff",
        "Next.js public site and protected owner console",
        "Server-side booking and availability rules",
        "PostgreSQL appointment data",
      ],
      note:
        "This high-level view reflects the existing portfolio description and linked live project. Its application source is not part of this repository, so internal APIs and deployment details are not independently verified here.",
    },
  },
  {
    id: "school-system",
    number: "02",
    slug: "school-management",
    title: "School Management System",
    indexTitle: "School Management",
    category: "Education · Operations",
    discipline: "Product & platform",
    status: "Live",
    summary:
      "One workspace for school teams to manage student records, attendance, fee tracking and role-based portals.",
    description:
      "A school operations platform that brings student records, attendance and fee tracking into one calm workspace. Different roles see different things, so the daily work stays clear instead of drowning in tables.",
    brief:
      "School teams were moving between spreadsheets, paper registers and messages to answer one question: what is happening with this student today?",
    approach:
      "I mapped the daily jobs first — enrolment, attendance, fees, communication — then designed a workspace around those jobs. Role-based portals keep sensitive information with the people responsible for it.",
    role: "Design & engineering",
    services: ["Product design", "Interface design", "Full-stack build"],
    tech: ["Next.js", "Node.js", "PostgreSQL"],
    theme: "school",
    image: "/images/school-management-system.jpeg",
    imageAlt:
      "School management dashboard with student records and school operations.",
    imageWidth: 800,
    imageHeight: 1340,
    highlights: [
      {
        title: "One source of truth",
        text: "Student records, attendance and fee status live together, so the team stops reconciling versions of the same answer.",
      },
      {
        title: "Role-aware by default",
        text: "Staff, administrators and finance see the parts of the system they actually need to act on.",
      },
      {
        title: "Built for a school day",
        text: "Clear hierarchy, quick scanning and no unnecessary ceremony in the flows used every morning.",
      },
    ],
    architecture: {
      label: "Proposed application domains · implementation unverified",
      layers: [
        "Student and class administration",
        "Attendance, fees and payment tracking",
        "Teacher, parent and student access",
        "Administrative reporting",
      ],
      note:
        "These are the intended domains in the supplied project specification. No school application source or public demo is linked in this repository, so deployed modules and infrastructure cannot be verified here.",
    },
  },
  {
    id: "wangui-beauty",
    number: "03",
    slug: "salon-booking",
    title: "Wangui Beauty Bar",
    indexTitle: "Wangui Beauty Bar",
    category: "Beauty · Customer experience",
    discipline: "Website & brand",
    status: "Live",
    summary:
      "A salon website for exploring services, requesting appointments and reaching the team on WhatsApp.",
    description:
      "A warm, editorial website for a beauty brand — services, atmosphere and a short path to a real conversation. Built to feel like the salon rather than a generic booking template.",
    brief:
      "The salon needed a digital front door that carried the same care as the room: calm, warm and personal.",
    approach:
      "Photography leads. The interface stays out of the way, and every service ends in a direct WhatsApp conversation instead of an unmonitored form.",
    role: "Design & engineering",
    services: ["Art direction", "Website design", "Front-end build"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    theme: "beauty",
    image: "/images/wangui/wangui-site-hero.jpg",
    imageAlt:
      "Wangui Beauty Bar homepage with the headline 'Wear it like it was made for you' over a portrait of a braided client.",
    imageWidth: 616,
    imageHeight: 960,
    video: "/videos/wangui-beauty-bar-portrait.mp4",
    poster: "/images/posters/wangui-beauty-bar-portrait.jpg",
    videoPortrait: true,
    videoAspect: "616 / 960",
    highlights: [
      {
        title: "Atmosphere first",
        text: "Owner-supplied imagery and a restrained layout set the tone before a single service is listed.",
      },
      {
        title: "A short path to a person",
        text: "Discovery, services and contact sit close together, ending in WhatsApp rather than a dead-end form.",
      },
      {
        title: "Small-site discipline",
        text: "A tight page set, fast images and no feature the team would not maintain.",
      },
    ],
  },
  {
    id: "matatu-os",
    number: "04",
    slug: "matatu-os",
    title: "Matatu OS",
    indexTitle: "Matatu OS",
    category: "Mobility · Product concept",
    discipline: "Product concept",
    status: "Concept",
    summary:
      "A product concept that brings vehicle location, SACCO operations and fleet insights into one practical view.",
    description:
      "A concept for Kenyan matatu operators: vehicle location, SACCO operations and fleet insight in one practical view. Designed around the people on the ground rather than a dashboard demo.",
    brief:
      "Operators juggle routes, crews and vehicles across channels that were never designed to work together.",
    approach:
      "The concept separates what a driver needs in motion from what an operator needs across a fleet, then shares one operational picture between them.",
    role: "Concept, product design & prototype",
    services: ["Product strategy", "UX design", "Interface design"],
    tech: ["React", "Node.js", "PostgreSQL", "Leaflet"],
    theme: "matatu",
    image: "/images/matatu-os.jpeg",
    imageAlt:
      "Fleet monitoring dashboard with vehicle tracking and route data.",
    imageWidth: 800,
    imageHeight: 1340,
    videos: [
      {
        title: "Passenger app",
        meta: "PASSENGER",
        src: "/videos/matatu-os-passenger.mp4",
        poster: "/images/posters/matatu-os-passenger.jpg",
        caption: "A walkthrough of the passenger-facing Matatu OS concept.",
        aspect: "16 / 9",
      },
      {
        title: "Driver app",
        meta: "DRIVER",
        src: "/videos/matatu-os-driver.mp4",
        poster: "/images/posters/matatu-os-driver.jpg",
        caption: "The driver experience, shown in the supplied screen recording.",
        aspect: "1600 / 820",
      },
      {
        title: "SACCO Admin",
        meta: "OPERATIONS",
        src: "/videos/matatu-os-admin.mp4",
        poster: "/images/posters/matatu-os-admin.jpg",
        caption: "The SACCO administration experience, shown in the supplied screen recording.",
        aspect: "810 / 640",
      },
    ],
    highlights: [
      {
        title: "Vehicle and route visibility",
        text: "The concept explores putting vehicle location and route context in one view. Live GPS tracking is not claimed as an implemented feature.",
      },
      {
        title: "SACCO operations",
        text: "The product brief describes shared operations across office and driver workflows. A production workflow or role-based access system is not verified here.",
      },
      {
        title: "Trip and fleet insight",
        text: "Trip and fleet signals are part of the proposed product direction; no operating backend or live data integration is linked.",
      },
    ],
    architecture: {
      label: "Proposed product structure · concept only",
      layers: [
        "Creator, admin, driver and passenger experiences",
        "Proposed vehicle, fleet and trip workflows",
        "Shared service and identity boundaries · not verified",
        "Database and GPS integrations · not verified",
      ],
      note:
        "These domains come from the supplied project brief. Matatu OS is listed as a concept; this repository contains no application source, API, database or live GPS integration to confirm them as shipped.",
    },
  },
  {
    id: "business-handler",
    number: "05",
    slug: "business-handler",
    title: "Business Handler",
    indexTitle: "Business Handler",
    category: "Business · SaaS concept",
    discipline: "Product concept",
    status: "Concept",
    summary:
      "A multi-tenant SaaS concept for reviewing performance, managing staff and coordinating day-to-day business operations.",
    description:
      "A multi-tenant SaaS concept for small businesses: performance, staff and daily operations in one place. The design work focused on making the first screen useful on a busy morning.",
    brief:
      "Small teams need operational clarity without the setup cost of an enterprise suite.",
    approach:
      "I designed around the daily review: what changed, what needs attention and who owns it. Everything else lives one level deeper.",
    role: "Concept, product design & interface system",
    services: ["Product strategy", "UX design", "Design system"],
    tech: ["Next.js", "Node.js", "PostgreSQL", "Prisma"],
    theme: "business",
    image: "/images/business-handler.jpeg",
    imageAlt:
      "Business dashboard showing bookings, customer activity, and staff performance.",
    imageWidth: 800,
    imageHeight: 1340,
    highlights: [
      {
        title: "The whole business, together",
        text: "Bookings, customers and staff performance share one operational home.",
      },
      {
        title: "Tenant-aware by design",
        text: "The multi-tenant model is visible in the information architecture, not bolted on later.",
      },
      {
        title: "Reports people read",
        text: "A small set of recurring questions answered clearly, instead of a wall of charts.",
      },
    ],
  },
  {
    id: "adhis-beauty-inn",
    number: "06",
    slug: "adhis-beauty-inn",
    title: "Adhis Beauty Inn",
    indexTitle: "Adhis Beauty Inn",
    category: "Beauty · Brand & booking",
    discipline: "Website & film",
    status: "Live",
    summary:
      "A brand-led salon experience — editorial imagery, clear service discovery and a real appointment journey, from first visit to deposit.",
    description:
      "A brand-led site for Adhis Beauty Inn. Large imagery and deliberate pacing carry the atmosphere; the appointment flow then turns interest into a real booking. The walkthrough film shows the finished experience in motion.",
    brief:
      "The brand had strong work and weak digital presence: beautiful images scattered across social channels with nowhere to send a serious client.",
    approach:
      "A confident page set with deliberate pacing: large imagery, short copy and a clear route to an appointment. The finished site was recorded end to end as a walkthrough the owner can show to clients.",
    role: "Design & engineering",
    services: ["Brand-led web design", "Appointment flow", "Front-end build"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    theme: "adhis",
    image: "/images/posters/adhis-beauty-inn-portrait.jpg",
    imageAlt:
      "Adhis Beauty Inn homepage with the headline 'Made to feel like you' over a portrait of a braided client.",
    imageWidth: 352,
    imageHeight: 650,
    video: "/videos/adhis-beauty-inn-portrait.mp4",
    poster: "/images/posters/adhis-beauty-inn-portrait.jpg",
    videoPortrait: true,
    videoAspect: "352 / 650",
    highlights: [
      {
        title: "A polished first impression",
        text: "Large imagery, considered type and generous pacing make the brand feel established from the first screen.",
      },
      {
        title: "Services without friction",
        text: "The offer is easy to scan and the path to a conversation stays visible.",
      },
      {
        title: "A walkthrough the owner can use",
        text: "The finished site was recorded end to end, giving the team a simple way to show the experience to clients.",
      },
    ],
  },
  {
    id: "allan-paints",
    number: "07",
    slug: "allan-paints",
    title: "Allan Paints",
    indexTitle: "Allan Paints",
    category: "Painting · Website",
    discipline: "Website walkthrough",
    summary:
      "A website for Allan Paints, presenting interior, exterior and commercial painting services alongside project photography and enquiry options.",
    description:
      "The recording presents the Allan Paints website, from its “Thoughtful colour. Beautifully finished spaces.” introduction through painting services, finished-space imagery and contact options.",
    theme: "painting",
    image: "/images/posters/allan-paints.jpg",
    imageAlt:
      "Allan Paints website hero with the headline “Thoughtful colour. Beautifully finished spaces.” beside a finished interior.",
    imageWidth: 1280,
    imageHeight: 720,
    videos: [
      {
        title: "Allan Paints website walkthrough",
        meta: "WEBSITE",
        src: "/videos/allan-paints-walkthrough.mp4",
        poster: "/images/posters/allan-paints-walkthrough.jpg",
        caption: "A screen-recorded tour of the Allan Paints website.",
        aspect: "1600 / 780",
      },
    ],
    highlights: [
      {
        title: "Painting and finishing services",
        text: "The service cards cover interior, exterior, residential and commercial painting, along with decorative finishes and ceiling painting.",
      },
      {
        title: "Finished-space imagery",
        text: "A project gallery and featured work sections show photographs of painted interiors and finishes.",
      },
      {
        title: "Clear enquiry options",
        text: "A quotation button and WhatsApp contact remain visible through the site.",
      },
    ],
  },
];

export const featuredProject = projects.find((project) => project.featured)!;

export const skillGroups = [
  {
    label: "Craft",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Systems",
    items: ["Node.js", "PostgreSQL", "Prisma", "Zod"],
  },
  {
    label: "Delivery",
    items: ["Git", "GitHub", "Render", "Environment configuration"],
  },
];

export const skills = skillGroups.flatMap((group) => group.items);

export const capabilities = [
  {
    number: "01",
    title: "Frontend engineering",
    description:
      "Responsive, component-driven interfaces built with typed React and Next.js, with accessible interaction patterns.",
    items: ["TypeScript", "React & Next.js", "Responsive UI", "Accessibility"],
  },
  {
    number: "02",
    title: "Backend engineering",
    description:
      "Server-side application logic, validated requests, clear error responses and integrations that fail visibly.",
    items: ["Node.js", "API routes", "Validation", "Error handling"],
  },
  {
    number: "03",
    title: "Data & application systems",
    description:
      "Relational data and business rules described in the linked project work, with careful boundaries around access and application state.",
    items: ["PostgreSQL", "Prisma", "Business logic", "Auth & permissions"],
  },
  {
    number: "04",
    title: "Delivery & operations",
    description:
      "Version-controlled work, production builds and environment-based configuration for deployment.",
    items: ["Git & GitHub", "Render", "Environment config", "Performance"],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Listen & define",
    text: "Understand the people, the workflow and the constraint. Write the problem down before choosing a framework.",
  },
  {
    number: "02",
    title: "Design the system",
    text: "Information architecture, flows and interface together. Decisions are made in the browser where they can be tested.",
  },
  {
    number: "03",
    title: "Build in the open",
    text: "Small, reviewable increments. Typed end to end, validated at the server and checked against the real brief.",
  },
  {
    number: "04",
    title: "Ship & refine",
    text: "Deploy, measure, watch the edge cases and keep the product honest after launch.",
  },
];

export const marqueeItems = [
  "Product design",
  "Design engineering",
  "Booking platforms",
  "Internal systems",
  "Brand experiences",
  "Performance",
  "Nairobi · Worldwide",
];
