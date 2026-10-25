export const siteConfig = {
  name: "Edwin Odhiambo",
  email: "eo657034@gmail.com",
  phone: "+254748387963",
  whatsapp: "254748461162",
  location: "Kenya",
  socials: {
    github: "https://github.com/edwin-odhiambo",
    linkedin: "https://linkedin.com/in/edwin-odhiambo",
  },
};

export const featuredVideo = {
  project: "Adhis Beauty Inn",
  src: "/videos/adhis-beauty-inn.mp4",
};

export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  status: "Live" | "Concept";
  theme: "school" | "beauty" | "matatu" | "business";
  slug: string;
  image?: string;
  imageAlt?: string;
  video?: string;
};

export const projects: Project[] = [
  {
    id: "school-system",
    number: "01",
    title: "School Management System",
    category: "Education · Operations",
    description:
      "One workspace for school teams to manage student records, attendance, fee tracking and role-based portals.",
    tech: ["Next.js", "Node.js", "PostgreSQL"],
    status: "Live",
    theme: "school",
    slug: "school-management",
    image: "/images/school-management-system.jpeg",
    imageAlt: "School management dashboard with student records and school operations.",
  },
  {
    id: "wangui-beauty",
    number: "02",
    title: "Wangui Beauty Bar",
    category: "Beauty · Customer experience",
    description:
      "A salon website for exploring services, requesting appointments and reaching the team on WhatsApp.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Live",
    theme: "beauty",
    slug: "salon-booking",
    image: "/images/lovely-visit-starts-here.jpeg",
    imageAlt: "Beauty brand website design displayed across desktop and mobile screens; Shari Designs credit is retained in the image.",
    video: "/videos/wangui-beauty-bar.mp4",
  },
  {
    id: "matatu-os",
    number: "03",
    title: "Matatu OS",
    category: "Mobility · Concept",
    description:
      "A product concept that brings vehicle location, SACCO operations and fleet insights into one practical view.",
    tech: ["React", "Node.js", "PostgreSQL", "Leaflet"],
    status: "Concept",
    theme: "matatu",
    slug: "matatu-monitoring",
    image: "/images/matatu-os.jpeg",
    imageAlt: "Fleet monitoring dashboard with vehicle tracking and route data.",
  },
  {
    id: "business-handler",
    number: "04",
    title: "Business Handler",
    category: "Business · SaaS concept",
    description:
      "A multi-tenant SaaS concept for reviewing performance, managing staff and coordinating day-to-day business operations.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Prisma"],
    status: "Concept",
    theme: "business",
    slug: "business-handler",
    image: "/images/business-handler.jpeg",
    imageAlt: "Business dashboard showing bookings, customer activity, and staff performance.",
  },
  {
    id: "adhis-beauty-inn",
    number: "05",
    title: "Adhis Beauty Inn",
    category: "Beauty · Brand experience",
    description:
      "A refined beauty brand landing experience built to showcase services, visuals and customer trust in a polished digital format.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    status: "Live",
    theme: "beauty",
    slug: "adhis-beauty-inn",
  },
];

export const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "Docker",
];
