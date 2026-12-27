/**
 * Centralized portfolio data for Muskan Web Studio (by Muskan Gond).
 * Edit copy, contact info, skills, experience, services, and projects here.
 *
 * HOW TO ADD A NEW PROJECT LATER:
 * 1. Add screenshots inside `public/images/<your-project-slug>/`.
 * 2. Copy the commented template at the bottom of `projects` below.
 * 3. It automatically appears in Selected Work AND builds `/projects/<slug>`.
 */

export const siteConfig = {
  brandName: "Muskan Web Studio",
  creatorName: "Muskan Gond",
  monogram: "Muskan",
  positioning: "Website Design & Development",
  brandStatement: "Websites for Businesses, Brands & Special Moments.",
  heroGreeting: "Welcome to my corner of the web",
  heroHeadline: "Muskan Gond",
  heroRoles: [
    "Web Designer",
    "Frontend Developer",
    "AI-Assisted Builder",
  ],
  heroStatus: "Open to Client Projects",
  heroIntro:
    "I design and build modern, responsive websites for businesses, brands, and special occasions — bringing ideas to life through thoughtful design and frontend development.",
  footerTagline: "Designed with care. Built with purpose.",
  contactEmail: "hello.muskanwebstudio@gmail.com",
  whatsappNumber: "918799864838",
  whatsappDisplay: "+91 87998 64838",
  whatsappUrl:
    "https://wa.me/918799864838?text=Hi%20Muskan%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20website.",
  instagramProfileUrl: "https://www.instagram.com/muskan__web_studio/",
  githubProfileUrl: "https://github.com/muskangond025-bot",
  linkedinProfileUrl: "https://www.linkedin.com/in/muskan-gond-27701b3a0/",
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
};

export const marqueeItems = [
  "WEBSITE DESIGN",
  "RESPONSIVE LAYOUTS",
  "NEXT.JS",
  "WEDDING & EVENT WEBSITES",
  "LANDING PAGES",
  "AI-ASSISTED WORKFLOW",
  "PERSONAL PORTFOLIOS",
  "FRONTEND DEVELOPMENT",
];

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  description: string;
  isCurrent?: boolean;
  icon: "sparkles" | "briefcase" | "graduation";
};

/**
 * 100% honest timeline using only verified details (no invented dates or fake clients).
 * You can optionally add your exact college name or internship dates here anytime.
 */
export const experienceItems: ExperienceItem[] = [
  {
    id: "freelance",
    role: "Independent Web Designer & Developer",
    organization: "Muskan Web Studio",
    period: "Present",
    location: "Remote · India",
    description:
      "Designing and launching clean, responsive websites for small businesses, brands, and special occasions using modern web tools and AI-assisted workflows.",
    isCurrent: true,
    icon: "sparkles",
  },
  {
    id: "internship",
    role: "Website Design & AI-Assisted Development Intern",
    organization: "Avhad Enterprises",
    period: "Internship",
    description:
      "Contributed to website design, responsive UI layouts, and AI-assisted frontend project development including work with Next.js.",
    icon: "briefcase",
  },
  {
    id: "graduation",
    role: "Graduation",
    organization: "Undergraduate Studies",
    period: "Pursuing",
    location: "India",
    description:
      "Currently pursuing graduation while building hands-on web design and frontend projects alongside academics.",
    icon: "graduation",
  },
];

export type SkillCategory = {
  number: string;
  category: string;
  description: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    number: "01",
    category: "Frontend Development",
    description:
      "Core web fundamentals practiced across static and interactive frontend projects.",
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    number: "02",
    category: "Frameworks & Technologies",
    description:
      "Modern stack used to build fast, structured, and responsive websites.",
    items: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "03",
    category: "Development Tools",
    description:
      "Version control and everyday workflow tools. AI-assisted development is used to support exploration and speed — never as a substitute for fundamentals.",
    items: ["Git", "GitHub", "VS Code", "AI-assisted workflow"],
  },
  {
    number: "04",
    category: "Design & Responsive Skills",
    description:
      "Focused on calm editorial hierarchy, readable typography, and consistent screen adaptation.",
    items: ["Responsive Web Design", "Layout & Typography", "UI Implementation"],
  },
];

/** Flat skill nodes for the interactive orbital ring diagram on desktop. */
export const orbitalSkills = [
  { name: "HTML", ring: 1 },
  { name: "CSS", ring: 1 },
  { name: "JavaScript", ring: 1 },
  { name: "Next.js", ring: 2 },
  { name: "TypeScript", ring: 2 },
  { name: "Tailwind CSS", ring: 2 },
  { name: "Git", ring: 2 },
  { name: "GitHub", ring: 3 },
  { name: "VS Code", ring: 3 },
  { name: "Responsive Web Design", ring: 3 },
  { name: "Layout & Typography", ring: 3 },
  { name: "UI Implementation", ring: 3 },
  { name: "AI-assisted workflow", ring: 3 },
];

export type ProjectScreenshot = {
  id: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type ProjectFeature = {
  title: string;
  detail: string;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  projectType: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  liveDisplayUrl: string;
  previewVideoUrl?: string;
  note?: string;
  featuredImage: ProjectScreenshot;
  supportingImages: ProjectScreenshot[];
  features: ProjectFeature[];
};

export const projects: Project[] = [
  {
    slug: "forever-together",
    name: "Forever Together",
    category: "Wedding & Event Website",
    projectType: "Personal Portfolio Project",
    shortDescription:
      "A romantic digital wedding invitation website bringing the couple's story, events, gallery memories, venue directions, and RSVP together in one responsive experience.",
    description:
      "Forever Together is a romantic digital wedding invitation website designed to bring wedding details together in one elegant experience. It presents the couple's story, wedding events, gallery, venue information, and RSVP experience through a thoughtful and responsive design.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://forever-together-wedding-website.vercel.app/",
    liveDisplayUrl: "forever-together-wedding-website.vercel.app",
    previewVideoUrl: "/videos/forever-together-preview.mp4",
    note: "This is my featured completed project. Rather than adding invented projects, it is presented in full detail using real screenshots from the live website.",
    featuredImage: {
      id: "journey",
      label: "Journey",
      title: "Illustrated Wedding Journey",
      caption:
        "Scroll-driven horizontal scene introducing the couple and guiding guests across every celebration milestone.",
      src: "/images/forever-together/journey.png",
      alt: "Forever Together horizontal wedding journey section featuring an illustrated couple riding a bicycle along a forest road",
      width: 1420,
      height: 894,
    },
    supportingImages: [
      {
        id: "hero",
        label: "Hero",
        title: "Palace Entrance Hero",
        caption:
          "Ornate ivory-and-gold double doors framed with crimson roses welcoming guests into the invitation.",
        src: "/images/forever-together/hero.png",
        alt: "Forever Together website hero section showing ornate palace double doors framed by crimson roses",
        width: 1420,
        height: 900,
      },
      {
        id: "events",
        label: "Events",
        title: "Wedding Day Schedule",
        caption:
          "Three illustrated scroll cards organizing ceremony, cocktail hour, and reception times with Google Maps links.",
        src: "/images/forever-together/events.png",
        alt: "Forever Together events section displaying three blue floral scroll cards for Ceremony, Cocktail Hour, and Dinner and Dancing",
        width: 1420,
        height: 900,
      },
      {
        id: "gallery",
        label: "Gallery",
        title: "Countdown & Pre-Wedding Memories",
        caption:
          "Rose-framed live countdown paired with the Pre-Wedding Memories frame reveal via the View Frames control.",
        src: "/images/forever-together/gallery.png",
        alt: "Forever Together countdown and gallery banner with blush roses, flip clock, and View Frames button",
        width: 1420,
        height: 900,
      },
      {
        id: "rsvp",
        label: "RSVP",
        title: "Reserve Your Seat Form",
        caption:
          "Warm silk-and-pearl RSVP layout with attendance toggle buttons, guest selector, dietary notes, and couple wishes.",
        src: "/images/forever-together/rsvp.png",
        alt: "Forever Together RSVP section showing the Reserve Your Seat form with silk and rose background",
        width: 1416,
        height: 900,
      },
    ],
    features: [
      {
        title: "Wedding Invitation Homepage",
        detail:
          "Grand palace double-doors opening hero framed by crimson roses, brass lanterns, and a chandelier to set the tone immediately.",
      },
      {
        title: "Couple Introduction & Scroll Journey",
        detail:
          "Illustrated horizontal wedding journey introducing Clara & Julian across Haldi, Mehendi, Sangeet, Wedding, and Reception with an Add to Calendar link.",
      },
      {
        title: "Wedding Events & Schedule",
        detail:
          "Three illustrated scroll cards detailing Ceremony, Cocktail Hour, and Dinner & Dancing with timings and venue context.",
      },
      {
        title: "Gallery & Countdown Reveal",
        detail:
          "Rose-framed live countdown clock paired with a Pre-Wedding Memories frame reveal and replay control.",
      },
      {
        title: "Venue Information & Dress Code",
        detail:
          "Direct Google Maps links for every event location plus a Garden Formal attire and color palette guide.",
      },
      {
        title: "Interactive RSVP Section",
        detail:
          "Clean guest response form featuring attendance toggle buttons, guest count selector, dietary notes, and a message box for wishes.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const featuredProject = projects[0];

export const services = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Modern websites for small businesses, entrepreneurs, furniture brands, and service providers to build their online presence.",
    idealFor: "Small & local businesses",
    icon: "globe" as const,
  },
  {
    number: "02",
    title: "Wedding & Event Websites",
    description:
      "Beautiful digital invitations and event websites that bring important moments and wedding details together.",
    idealFor: "Couples & event planners",
    icon: "heart" as const,
  },
  {
    number: "03",
    title: "Landing Pages & Portfolio Websites",
    description:
      "Clean, engaging landing pages and personal portfolio websites designed to present brands, services, and ideas.",
    idealFor: "Entrepreneurs & personal brands",
    icon: "layout" as const,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the client's goals, requirements, audience, and website needs.",
  },
  {
    number: "02",
    title: "Design & Develop",
    description:
      "Create a thoughtful website design and build a responsive frontend experience.",
  },
  {
    number: "03",
    title: "Review & Deliver",
    description:
      "Review the website, test its functionality, make agreed improvements, and deliver the final work.",
  },
];

export type ContactLink = {
  label: string;
  value: string;
  note: string;
  href?: string;
  external?: boolean;
  isPrimary?: boolean;
  isPlaceholder?: boolean;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  {
    id: "timeline",
    question: "How long does it take to build a website?",
    answer:
      "Most one-page business websites, landing pages, or digital wedding invitations are completed within 5 to 10 days once all text, photos, and references are shared. Larger websites take a little longer depending on sections.",
  },
  {
    id: "details",
    question: "What details do I need to share to get started?",
    answer:
      "Just send your brand or event name, a short note about what you want to showcase, any photos or logo you have, and contact details (or event schedule & venue for wedding invitations). We can plan the layout together.",
  },
  {
    id: "mobile",
    question: "Will my website look good on mobile phones?",
    answer:
      "Yes — every website is designed and tested for mobile phones, tablets, and desktop screens so visitors get a clean, smooth experience no matter what device they use.",
  },
  {
    id: "revisions",
    question: "Can I request changes or edits after seeing the design?",
    answer:
      "Of course. We review the draft website together before final delivery, and you can request adjustments to text, images, colors, or spacing so the final result feels right for you.",
  },
  {
    id: "backend",
    question:
      "Do you also build backend features like login, database, or payments?",
    answer:
      "I specialize in website design and frontend development. If your project also needs backend features such as login systems, databases, or payment gateways, I can collaborate with a backend developer for a smooth handoff.",
  },
];

/**
 * Primary contact options: WhatsApp, Email, and Instagram.
 * LinkedIn is also included for professional enquiries.
 */
export const contactLinks: ContactLink[] = [
  {
    label: "WhatsApp",
    value: "+91 87998 64838",
    note: "Fastest reply for website enquiries and project chats.",
    href: "https://wa.me/918799864838?text=Hi%20Muskan%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20website.",
    external: true,
    isPrimary: true,
  },
  {
    label: "Email",
    value: "hello.muskanwebstudio@gmail.com",
    note: "Best for detailed briefs and project discussions.",
    href: "mailto:hello.muskanwebstudio@gmail.com",
    isPrimary: true,
  },
  {
    label: "Instagram",
    value: "@muskan__web_studio",
    note: "DM for quick questions and studio updates.",
    href: "https://www.instagram.com/muskan__web_studio/",
    external: true,
    isPrimary: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/muskan-gond-27701b3a0",
    note: "Connect professionally and follow my journey.",
    href: "https://www.linkedin.com/in/muskan-gond-27701b3a0/",
    external: true,
  },
];
