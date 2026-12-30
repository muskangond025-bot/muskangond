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
    slug: "driphunter-web",
    name: "DripHunter",
    category: "E-commerce Website",
    projectType: "Responsive Web Storefront",
    shortDescription:
      "A modern streetwear e-commerce storefront featuring a bold 3D hero carousel, deals countdown, catalog filters, product detail pages, wishlist, bag, and full mobile responsiveness.",
    description:
      "DripHunter is a curated streetwear e-commerce frontend designed to showcase sneakers, apparel, and accessories in a high-contrast editorial layout. It includes a multi-slide promotional hero, rotating search bar, category marquee, daily deals countdown, brand spotlights, filterable catalog, detailed product pages, and a responsive mobile shopping experience.",
    technologies: ["Next.js", "Responsive Design", "E-commerce UI"],
    liveUrl: "https://driphunter-frontend.vercel.app/",
    liveDisplayUrl: "driphunter-frontend.vercel.app",
    featuredImage: {
      id: "hero",
      label: "Hero",
      title: "Drip Vault Sale Hero & Header",
      caption:
        "High-contrast editorial storefront header with search bar, wishlist, bag counter, category nav, and 3-slide promotional hero banner.",
      src: "/images/driphunter-web/hero.jpg",
      alt: "DripHunter e-commerce website hero banner showing the Drip Vault Sale 3D streetwear showcase and top navigation bar",
      width: 1440,
      height: 900,
    },
    supportingImages: [
      {
        id: "deals",
        label: "Deals",
        title: "New Arrivals & Deals of the Day",
        caption:
          "Horizontal product carousel with size & color selectors paired with a live countdown deals section and promo offers.",
        src: "/images/driphunter-web/deals.jpg",
        alt: "DripHunter deals of the day section showing countdown timer and three editorial discount offer cards",
        width: 1440,
        height: 900,
      },
      {
        id: "product",
        label: "Product",
        title: "Product Detail & Checkout Controls",
        caption:
          "Multi-thumbnail product gallery with color swatches, stock-aware size picker, quantity stepper, Add to Bag, and Express Checkout actions.",
        src: "/images/driphunter-web/product.jpg",
        alt: "DripHunter product detail page showing thumbnails, color swatches, size selector, pricing, and purchase controls",
        width: 1440,
        height: 900,
      },
      {
        id: "mobile",
        label: "Mobile",
        title: "Mobile Responsive Storefront",
        caption:
          "Clean phone layout with hamburger menu, bag badge, location picker, search bar, and persistent bottom navigation bar.",
        src: "/images/driphunter-web/mobile.jpg",
        alt: "DripHunter e-commerce website framed in a mobile phone showing responsive layout and bottom navigation bar",
        width: 1440,
        height: 900,
      },
      {
        id: "footer",
        label: "Footer",
        title: "Newsletter & Animated Truck Footer",
        caption:
          "Structured 4-column footer with newsletter signup, payment icons, and an express delivery truck driving across the brand wordmark.",
        src: "/images/driphunter-web/footer.jpg",
        alt: "DripHunter footer with newsletter input, four link columns, payment badges, and animated delivery truck",
        width: 1440,
        height: 900,
      },
    ],
    features: [
      {
        title: "Editorial Storefront & Hero Carousel",
        detail:
          "Full-width 3-slide promotional hero banner paired with a structured top bar featuring location selector, wishlist, notifications, and live bag summary.",
      },
      {
        title: "Smart Search & Category Navigation",
        detail:
          "Animated placeholder search bar with voice/image search icons plus category dropdowns and an infinite horizontal category marquee.",
      },
      {
        title: "Deals Countdown & Merchandising Sections",
        detail:
          "Live countdown timer for Deals of the Day, featured label spotlights, runway pre-order events, and curated shop-the-look sections.",
      },
      {
        title: "Filterable Catalog & Sorting",
        detail:
          "Dedicated /shop catalog with category pills, collapsible sidebar filters (stock toggle, brands, price range, sizes, colors), sorting, and pagination.",
      },
      {
        title: "Detailed Product Pages",
        detail:
          "Multi-image product gallery, color swatches, out-of-stock size badges, quantity selector, size guide link, Add to Bag, and Express Checkout CTA.",
      },
      {
        title: "Mobile Responsive Experience",
        detail:
          "Adapts seamlessly to phone screens with compact header controls, swipeable sections, and a thumb-friendly bottom navigation bar.",
      },
    ],
  },
  {
    slug: "driphunter-app",
    name: "DripHunter App",
    category: "E-commerce Mobile App",
    projectType: "Mobile-First Web App",
    shortDescription:
      "A mobile-first streetwear shopping app UI with splash & onboarding screens, curated category directory, trending search, swipeable product pages, cart, and account hub.",
    description:
      "DripHunter App is a luxury mobile-first e-commerce web application crafted for thumb-friendly shopping on phones. It brings together onboarding, a 5-tab bottom navigation shell, editorial category directory, trending search chips, swipeable product galleries with sticky purchase bars, and a complete account & settings hub.",
    technologies: ["Next.js", "Mobile-First UI", "Responsive Design"],
    liveUrl: "https://driphunter-app.vercel.app/mobile",
    liveDisplayUrl: "driphunter-app.vercel.app/mobile",
    featuredImage: {
      id: "showcase",
      label: "Overview",
      title: "Mobile App Screen Showcase",
      caption:
        "Three core screens framed side-by-side: Onboarding, Editorial Category Directory, and Swipeable Product Detail with sticky checkout bar.",
      src: "/images/driphunter-app/showcase.jpg",
      alt: "Three DripHunter mobile app screens framed in phone mockups showing Onboarding, Categories Directory, and Product Detail",
      width: 1440,
      height: 900,
    },
    supportingImages: [
      {
        id: "onboarding",
        label: "Onboarding",
        title: "Editorial Welcome & Onboarding",
        caption:
          "Full-bleed dark streetwear visual introducing the app with clear typography, Get Started CTA, and quick Skip option.",
        src: "/images/driphunter-app/onboarding.jpg",
        alt: "DripHunter mobile app onboarding screen showing Your Style Your Drop headline and Get Started button",
        width: 1440,
        height: 900,
      },
      {
        id: "categories",
        label: "Categories",
        title: "Glassmorphic Category Directory",
        caption:
          "Numbered editorial cards for Sneakers, Apparel, and Accessories with quick brand filter chips and persistent 5-tab bottom navigation.",
        src: "/images/driphunter-app/categories.jpg",
        alt: "DripHunter mobile app categories screen displaying Sneakers, Apparel, and Accessories cards with brand filter chips",
        width: 1440,
        height: 900,
      },
      {
        id: "product",
        label: "Product",
        title: "Swipeable Product Detail & Sticky Bar",
        caption:
          "Multi-photo gallery with wishlist/share buttons, ratings, discount badge, and a fixed bottom bar with qty stepper, Add to Cart, and Buy Now.",
        src: "/images/driphunter-app/product.jpg",
        alt: "DripHunter mobile app product detail screen with swipeable image gallery, pricing, and sticky Add to Cart and Buy Now bar",
        width: 1440,
        height: 900,
      },
      {
        id: "account",
        label: "Account",
        title: "Account, Orders & Profile Hub",
        caption:
          "Guest-friendly account screen with Sign In / Create Account prompts, quick Orders/Wishlist/Alerts icons, and clean settings list.",
        src: "/images/driphunter-app/account.jpg",
        alt: "DripHunter mobile app account screen showing sign in options, quick order and wishlist icons, and profile settings",
        width: 1440,
        height: 900,
      },
    ],
    features: [
      {
        title: "Splash & Onboarding Flow",
        detail:
          "Smooth app-like entry flow featuring full-bleed editorial imagery, 'Your Style. Your Drop.' intro, Get Started CTA, and instant Skip access.",
      },
      {
        title: "5-Tab Bottom App Navigation",
        detail:
          "Persistent mobile navigation bar linking Home, Categories, Search, Cart, and Account for fast one-handed browsing.",
      },
      {
        title: "Editorial Category Directory",
        detail:
          "Numbered luxury cards for Sneakers, Apparel, and Accessories with glassmorphic brand chips (Air Jordan, Nike, Adidas, Yeezy, Samba).",
      },
      {
        title: "Search & Trending Discovery",
        detail:
          "Dedicated search screen with voice/camera icons and one-tap trending streetwear keyword chips for faster browsing.",
      },
      {
        title: "App-Style Product Detail View",
        detail:
          "Swipeable photo carousel, wishlist/share controls, rating & discount badges, and a sticky bottom bar with Add to Cart and Buy Now.",
      },
      {
        title: "Account & Settings Hub",
        detail:
          "Clean guest-friendly account layout with Orders, Wishlist, Alerts badge, Address shortcuts, reviews banner, and profile settings rows.",
      },
    ],
  },
  {
    slug: "sarvadnya-generator",
    name: "Sarvadnya Generator",
    category: "Business Website",
    projectType: "Industrial & Rental Website",
    shortDescription:
      "A high-impact silent generator rental website (5–250 kVA) with a 4-scene hero story, multi-language switcher, fleet catalog filters, quote cart, service coverage, FAQ, and mobile view.",
    description:
      "Sarvadnya Generator is a bold business website built for a silent diesel and portable generator rental service across Nashik and Maharashtra. It presents real power solutions for weddings, festivals, hospitals, and industrial sites through a 4-scene hero story, sticky solution cards, capacity-filtered fleet catalog with comparison table, quote cart, WhatsApp CTAs, FAQ accordion, and animated delivery truck footer.",
    technologies: ["Next.js", "Three.js", "Responsive Design"],
    liveUrl: "https://sarvadnya-generator-frontend.vercel.app/",
    liveDisplayUrl: "sarvadnya-generator-frontend.vercel.app",
    featuredImage: {
      id: "hero",
      label: "Hero",
      title: "Rapid Power Restoration Hero",
      caption:
        "Dramatic night-venue silent generator hero with floating pill navbar, language switcher, Request Quote button, and quick WhatsApp CTA.",
      src: "/images/sarvadnya-generator/hero.jpg",
      alt: "Sarvadnya Generator hero section showing orange silent generator truck at a wedding venue with Book Now and Call Now buttons",
      width: 1440,
      height: 900,
    },
    supportingImages: [
      {
        id: "fleet",
        label: "Fleet",
        title: "Industrial Generator Fleet Page",
        caption:
          "Dedicated /generators showcase featuring orange/slate industrial hero, capacity filters (5–250 kVA), quote cards, and side-by-side comparison table.",
        src: "/images/sarvadnya-generator/fleet.jpg",
        alt: "Sarvadnya Generator fleet page showing orange and dark grey industrial silent DG set and Browse Generators CTA",
        width: 1440,
        height: 900,
      },
      {
        id: "solutions",
        label: "Solutions",
        title: "Event & Industrial Power Solutions",
        caption:
          "Scroll-driven showcase highlighting generator sizing and specs tailored for weddings, grand festivals, and industrial projects.",
        src: "/images/sarvadnya-generator/solutions.jpg",
        alt: "Sarvadnya Generator power solutions section with event and industrial spec cards",
        width: 1440,
        height: 900,
      },
      {
        id: "mobile",
        label: "Mobile",
        title: "Mobile Responsive Hero",
        caption:
          "Clean phone layout preserving the floating logo pill, language dropdown, cart button, Book Now / Call Now CTAs, and WhatsApp action.",
        src: "/images/sarvadnya-generator/mobile.jpg",
        alt: "Sarvadnya Generator mobile responsive screen framed in a phone mockup showing Book Now and Call Now buttons",
        width: 1440,
        height: 900,
      },
      {
        id: "footer",
        label: "Footer",
        title: "String Lights & Delivery Truck Footer",
        caption:
          "Warm footer with quick links, Nashik contact info, newsletter signup, and an animated Tata 1109 generator truck rolling along the bottom strip.",
        src: "/images/sarvadnya-generator/footer.jpg",
        alt: "Sarvadnya Generator footer with links, contact details, and animated delivery truck",
        width: 1440,
        height: 900,
      },
    ],
    features: [
      {
        title: "4-Scene Hero Story & Floating Nav",
        detail:
          "Interactive 4-scene storytelling banner paired with a floating pill navbar, language selector, quote cart, and direct Call / WhatsApp actions.",
      },
      {
        title: "Solutions Showcase & Trust Cards",
        detail:
          "Scroll-driven power solution switcher for weddings, festivals, and industry plus transparent assurance cards and dark accordion features.",
      },
      {
        title: "Filterable Generator Fleet Catalog",
        detail:
          "Dedicated /generators page with kVA capacity filters (5–250 kVA), Add to Quote buttons, WhatsApp enquiry links, and unit comparison table.",
      },
      {
        title: "3-Step Enquiry Process & FAQ",
        detail:
          "Clear step switcher explaining how sizing and quotation work, supported by an expandable 4-question FAQ section.",
      },
      {
        title: "Regional Coverage & Service Map",
        detail:
          "Three-region selector covering Nashik/MIDC, North Maharashtra, and statewide coverage paired with a 3D pin graphic.",
      },
      {
        title: "Animated Delivery Truck Footer",
        detail:
          "Branded footer combining quick links, newsletter signup, contact details, and a rolling silent generator delivery truck animation.",
      },
    ],
  },
  {
    slug: "make-my-vid",
    name: "Make My Vid",
    category: "Creative Agency Website",
    projectType: "Interactive 3D Portfolio",
    shortDescription:
      "A bold 3D creative video studio website featuring an interactive Sony α7 III camera model, 3D Rubik's cube gallery, 10-service universe, eye-tracking FAQ, and 3D footer mascot.",
    description:
      "Make My Vid is an expressive creative studio website designed for a video production and editing agency. It blends jet-black and warm stone sections with neon lime highlights, an interactive rotatable 3D Sony α7 III camera, a 3D Rubik's cube showcase, a 10-service interactive selector, sector deck, client testimonials, a pupil-tracking eye FAQ panel, and an animated 3D dog mascot in the footer.",
    technologies: ["Next.js", "Three.js / WebGL", "Interactive 3D"],
    liveUrl: "https://make-my-video.vercel.app/",
    liveDisplayUrl: "make-my-video.vercel.app",
    featuredImage: {
      id: "hero",
      label: "3D Camera",
      title: "Interactive 3D Sony α7 III Hero",
      caption:
        "Real-time WebGL 3D camera model users can drag to rotate, with live headline text displayed right on the camera's LCD screen.",
      src: "/images/make-my-vid/hero.jpg",
      alt: "Make My Vid interactive 3D Sony alpha 7 III camera hero showing Escalate Your text on the camera LCD screen",
      width: 1440,
      height: 900,
    },
    supportingImages: [
      {
        id: "cube",
        label: "3D Cube",
        title: "3D Rubik's Cube Frame Gallery",
        caption:
          "Warm stone showcase combining a floating 3D Rubik's cube photo gallery with numbered featured video case studies.",
      src: "/images/make-my-vid/cube.jpg",
        alt: "Make My Vid 3D Rubik's cube gallery next to featured case study list",
        width: 1440,
        height: 900,
      },
      {
        id: "services",
        label: "Services",
        title: "Creative Universe Service Switcher",
        caption:
          "Interactive 10-service list spanning corporate AVs, remote editing, live telecasts, brand campaigns, and creative direction.",
        src: "/images/make-my-vid/services.jpg",
        alt: "Make My Vid Creative Universe interactive 10-service selector and preview card",
        width: 1440,
        height: 900,
      },
      {
        id: "faq",
        label: "FAQ",
        title: "Pupil-Tracking Eye FAQ Panel",
        caption:
          "High-contrast split FAQ layout pairing a geometric yellow eye graphic with expandable production and workflow questions.",
        src: "/images/make-my-vid/faq.jpg",
        alt: "Make My Vid dark split FAQ panel featuring a geometric yellow eye illustration and expandable accordion",
        width: 1440,
        height: 900,
      },
      {
        id: "footer",
        label: "3D Footer",
        title: "Animated 3D Mascot Footer",
        caption:
          "Clean studio footer featuring a real-time 3D Golden Retriever standing on a studio floor beside crisp navigation links.",
        src: "/images/make-my-vid/footer.jpg",
        alt: "Make My Vid footer displaying a 3D Golden Retriever mascot standing in the center",
        width: 1440,
        height: 900,
      },
    ],
    features: [
      {
        title: "Interactive 3D Sony α7 III Camera",
        detail:
          "Drag-to-rotate WebGL GLB camera model in the hero section with dynamic display text rendered on the camera LCD.",
      },
      {
        title: "3D Rubik's Cube & Case Study Archive",
        detail:
          "Playful 3D tiled photo cube paired with featured client stories and a dedicated /projects archive with video showcase cards.",
      },
      {
        title: "10-Service Creative Universe",
        detail:
          "Interactive service selector covering Corporate AV, Remote Editing, Live Telecast, Brand Campaigns, Scripting, and Creative Direction.",
      },
      {
        title: "Sectors Deck & Client Testimonials",
        detail:
          "Multi-column industry showcase deck and client feedback slider highlighting corporate, healthcare, D2C, and CSR productions.",
      },
      {
        title: "Pupil-Tracking Eye FAQ Split Panel",
        detail:
          "Memorable editorial accordion paired with an interactive yellow eye illustration covering services, clients, process, and tech.",
      },
      {
        title: "Animated 3D Footer Mascot",
        detail:
          "Signature studio closing featuring a real-time animated 3D Golden Retriever model on a minimal stone-toned floor.",
      },
    ],
  },
  {
    slug: "southern-serenade",
    name: "Southern Serenade",
    category: "Wedding & Event Invitation",
    projectType: "Mobile-First Digital Invitation",
    shortDescription:
      "A luxury South Indian digital wedding & event invitation with a wax-seal envelope opener, peacock video hero, floral timeline, venue QR directions, swan-door RSVP, and live countdown.",
    description:
      "Southern Serenade is a mobile-first digital invitation crafted in deep burgundy, ivory parchment, and antique gold. Guests open an embroidered wax-seal envelope to reveal a full-bleed peacock video hero with floating rose petals, polaroid couple story, floral venue card with a scannable QR code & Google Maps directions, vine timeline, live countdown, and interactive RSVP.",
    technologies: ["Next.js", "Mobile-First UI", "Interactive Animations"],
    liveUrl: "https://engagement-navy-six.vercel.app/",
    liveDisplayUrl: "engagement-navy-six.vercel.app",
    featuredImage: {
      id: "showcase",
      label: "Overview",
      title: "Digital Invitation Showcase",
      caption:
        "Three signature views framed side-by-side: wax-seal envelope gate, peacock video hero, and venue card with scannable QR code.",
      src: "/images/southern-serenade/showcase.jpg",
      alt: "Three Southern Serenade digital invitation screens showing the wax-seal envelope, peacock hero, and venue QR card",
      width: 1440,
      height: 900,
    },
    supportingImages: [
      {
        id: "envelope",
        label: "Envelope",
        title: "Wax-Seal Opening Gate",
        caption:
          "Scalloped gold-embroidered envelope flap with crimson lotus wax seal, pearl tassels, and Tap to Open control that starts music.",
        src: "/images/southern-serenade/envelope.jpg",
        alt: "Southern Serenade wax-seal envelope opening screen with Tap to Open button",
        width: 1440,
        height: 900,
      },
      {
        id: "venue",
        label: "Venue",
        title: "Lotus Arch & Scannable QR Card",
        caption:
          "Carved sandstone arch with peacock illustration, live burgundy-on-ivory QR code, and direct Google Maps directions button.",
        src: "/images/southern-serenade/venue.jpg",
        alt: "Southern Serenade venue card displaying lotus arch, peacock illustration, QR code, and Get Directions button",
        width: 1440,
        height: 900,
      },
      {
        id: "schedule",
        label: "Schedule",
        title: "Floral Vine Event Timeline",
        caption:
          "Winding botanical vine guiding guests through Haldi Ceremony, Wedding Ceremony, and Grand Reception timings.",
        src: "/images/southern-serenade/schedule.jpg",
        alt: "Southern Serenade wedding schedule with winding floral vine timeline",
        width: 1440,
        height: 900,
      },
      {
        id: "rsvp",
        label: "RSVP",
        title: "Interactive RSVP & Swan Doors",
        caption:
          "Animated swan gatefold reveal with attendance toggle, guest count stepper, event checkboxes, and couple wishes box.",
        src: "/images/southern-serenade/rsvp.jpg",
        alt: "Southern Serenade RSVP form with attendance toggle, guest stepper, and event selection checkboxes",
        width: 1440,
        height: 900,
      },
    ],
    features: [
      {
        title: "Wax-Seal Envelope Gate & Music Toggle",
        detail:
          "Interactive scalloped gold-embroidered envelope opening screen that unveils the invitation and activates the floating music button.",
      },
      {
        title: "Peacock Video Hero & Rose Petals",
        detail:
          "Full-bleed looping peacock video backdrop with floating crimson petals, classical serif typography, date medallion, and smooth scroll trigger.",
      },
      {
        title: "Moments Collage & Auspicious Invite",
        detail:
          "Tilted polaroid story cards with gold tape accents followed by a floral silk-curtain invitation and brass kalash artwork.",
      },
      {
        title: "Venue Card with Scannable QR & Maps",
        detail:
          "Dynamic burgundy-on-ivory QR code for instant scanning paired with a one-tap Google Maps directions link.",
      },
      {
        title: "Floral Vine Schedule & Live Countdown",
        detail:
          "Alternating botanical timeline for Haldi, Wedding, and Reception paired with a live second-by-second countdown timer.",
      },
      {
        title: "Swan-Door Interactive RSVP",
        detail:
          "Animated gatefold door reveal (with replay button), attendance toggle, guest stepper, event checkboxes, and message box.",
      },
    ],
  },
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
