export type Language = "en" | "hi" | "mr";

export type ProjectTranslation = {
  category: string;
  projectType: string;
  shortDescription: string;
  description: string;
  note?: string;
  features: { title: string; detail: string }[];
  screenshots: Record<string, { label: string; title: string; caption: string }>;
};

export type TranslationDict = {
  skipToContent: string;
  swipeHint: string;
  nav: {
    about: string;
    services: string;
    work: string;
    experience: string;
    skills: string;
    contact: string;
    letsTalk: string;
    languageLabel: string;
    toggleThemeDark: string;
    toggleThemeLight: string;
  };
  hero: {
    greeting: string;
    iam: string;
    roles: string[];
    status: string;
    positioning: string;
    intro: string;
    exploreWork: string;
    getInTouch: string;
    marqueeItems: string[];
  };
  about: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    studioBadge: string;
    leadPrefix: string;
    leadMiddle: string;
    p1: string;
    p2: string;
    p3: string;
    roleLabel: string;
    roleValue: string;
    designedForLabel: string;
    designedForValue: string;
    backgroundLabel: string;
    backgroundValue: string;
    highlights: { title: string; detail: string }[];
  };
  services: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    idealForLabel: string;
    items: { title: string; description: string; idealFor: string }[];
  };
  work: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitleSingle: string;
    subtitleMulti: string;
    featuredBadge: string;
    viewLive: string;
    viewCaseStudy: string;
    overviewLabel: string;
    categoryLabel: string;
    projectTypeLabel: string;
    technologyLabel: string;
    openLiveDemo: string;
    requestSimilar: string;
    featuresLabel: string;
    expandLabel: string;
    prevLabel: string;
    nextLabel: string;
    backToWork: string;
    detail: {
      techStackLabel: string;
      keyFeaturesLabel: string;
      ctaEyebrow: string;
      ctaTitlePrefix: string;
      ctaTitleSuffix: string;
      ctaText: string;
      sendEmailBtn: string;
      contactOptionsBtn: string;
      moreWorkLabel: string;
      viewLabel: string;
    };
  };
  projects: Record<string, ProjectTranslation>;
  experience: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    items: {
      role: string;
      organization: string;
      period: string;
      location?: string;
      description: string;
    }[];
  };
  skills: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    centerTitle: string;
    centerSubtitle: string;
    selectedTool: string;
    clickNodeHint: string;
    itemLabels: Record<string, string>;
    categories: { category: string; description: string }[];
  };
  process: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    stepPrefix: string;
    steps: { title: string; description: string }[];
  };
  faq: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    availableBadge: string;
    panelHeading: string;
    panelText: string;
    startProjectBtn: string;
    whatsappBtn: string;
    instagramBtn: string;
    formEyebrow: string;
    formHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    formHelper: string;
    quickSuccessTitle: string;
    quickSuccessText: string;
    quickSendAnother: string;
    quickFullFormHint: string;
    quickNotConfigured: string;
    quickErrorGeneric: string;
    quickErrorNetwork: string;
    emailWord: string;
    rowNotes: {
      whatsapp: string;
      email: string;
      instagram: string;
      linkedin: string;
    };
  };
  footer: {
    badge: string;
    ctaStart: string;
    ctaAccent: string;
    description: string;
    navHeading: string;
    connectHeading: string;
    tagline: string;
    positioning: string;
    backToTop: string;
  };
  notFound: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    backHomeBtn: string;
    viewCaseStudyBtn: string;
    jumpLabel: string;
  };
};

export const translations: Record<Language, TranslationDict> = {
  en: {
    skipToContent: "Skip to content",
    swipeHint: "Swipe →",
    nav: {
      about: "About",
      services: "Services",
      work: "Work",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
      letsTalk: "Let's Talk",
      languageLabel: "Language",
      toggleThemeDark: "Switch to dark mode",
      toggleThemeLight: "Switch to light mode",
    },
    hero: {
      greeting: "Welcome to my corner of the web",
      iam: "I'm",
      roles: ["Web Designer", "Frontend Developer", "AI-Assisted Builder"],
      status: "Open to Client Projects",
      positioning: "Website Design & Frontend Development",
      intro:
        "I design and build modern, responsive websites for businesses, brands, and special occasions — bringing ideas to life through thoughtful design and frontend development.",
      exploreWork: "Explore My Work",
      getInTouch: "Get in Touch",
      marqueeItems: [
        "WEBSITE DESIGN",
        "RESPONSIVE LAYOUTS",
        "NEXT.JS",
        "WEDDING & EVENT WEBSITES",
        "LANDING PAGES",
        "AI-ASSISTED WORKFLOW",
        "PERSONAL PORTFOLIOS",
        "FRONTEND DEVELOPMENT",
      ],
    },
    about: {
      eyebrow: "About Me",
      titleStart: "Who I Am &",
      titleAccent: "How I Work",
      studioBadge: "Muskan Web Studio · By Muskan Gond",
      leadPrefix: "Hi, I'm Muskan — the creator behind",
      leadMiddle: "",
      p1: "I'm passionate about website design and frontend development. I enjoy turning ideas into clean, modern, and responsive digital experiences.",
      p2: "I work on websites for businesses, brands, and special occasions, with a focus on thoughtful layouts, user-friendly experiences, and attention to detail.",
      p3: "My approach combines creativity, continuous learning, and modern web technologies to bring ideas to life.",
      roleLabel: "Role",
      roleValue: "Web Designer & Developer",
      designedForLabel: "Designed For",
      designedForValue: "Businesses, Brands & Events",
      backgroundLabel: "Background",
      backgroundValue:
        "Pursuing Graduation · Web Design & AI-Assisted Development Internship at Avhad Enterprises",
      highlights: [
        {
          title: "Clarity First",
          detail:
            "Calm, uncluttered layouts where every section serves a clear purpose.",
        },
        {
          title: "Every Screen",
          detail:
            "Careful balance and typography across mobile, tablet, and desktop.",
        },
        {
          title: "Built Honestly",
          detail:
            "Thoughtful frontend craft grounded in continuous learning.",
        },
      ],
    },
    services: {
      eyebrow: "What I Offer",
      titleStart: "Websites I Can",
      titleAccent: "Build for You",
      subtitle:
        "Focused, honest website design and frontend development services for businesses, brands, and special moments.",
      idealForLabel: "Ideal for",
      items: [
        {
          title: "Business Websites",
          description:
            "Modern websites for small businesses, entrepreneurs, furniture brands, and service providers to build their online presence.",
          idealFor: "Small & local businesses",
        },
        {
          title: "Wedding & Event Websites",
          description:
            "Beautiful digital invitations and event websites that bring important moments and wedding details together.",
          idealFor: "Couples & event planners",
        },
        {
          title: "Landing Pages & Portfolio Websites",
          description:
            "Clean, engaging landing pages and personal portfolio websites designed to present brands, services, and ideas.",
          idealFor: "Entrepreneurs & personal brands",
        },
      ],
    },
    work: {
      eyebrow: "Featured Work",
      titleStart: "Live Website",
      titleAccent: "Showcase",
      subtitleSingle:
        "My completed featured website — real screenshots, thoughtful layout, and a live preview link.",
      subtitleMulti:
        "A curated collection of websites designed and developed for businesses, brands, and special moments.",
      featuredBadge: "Featured Project",
      viewLive: "View Live Website",
      viewCaseStudy: "View Case Study",
      overviewLabel: "Project Overview",
      categoryLabel: "Category",
      projectTypeLabel: "Project Type",
      technologyLabel: "Technology",
      openLiveDemo: "Open Live Demo",
      requestSimilar: "Request a Similar Website",
      featuresLabel: "Features Implemented",
      expandLabel: "Expand",
      prevLabel: "Previous",
      nextLabel: "Next",
      backToWork: "Back to Selected Work",
      detail: {
        techStackLabel: "Technology Stack",
        keyFeaturesLabel: "Key Features",
        ctaEyebrow: "Start a Project",
        ctaTitlePrefix: "Interested in a website like",
        ctaTitleSuffix: "?",
        ctaText:
          "Tell me about your business, brand, or upcoming occasion and let's bring your idea to life.",
        sendEmailBtn: "Send an Email",
        contactOptionsBtn: "Contact Options",
        moreWorkLabel: "More Work",
        viewLabel: "View",
      },
    },
    projects: {
      "driphunter-web": {
        category: "E-commerce Website",
        projectType: "Responsive Web Storefront",
        shortDescription:
          "A modern streetwear e-commerce storefront featuring a bold 3D hero carousel, deals countdown, catalog filters, product detail pages, wishlist, bag, and full mobile responsiveness.",
        description:
          "DripHunter is a curated streetwear e-commerce frontend designed to showcase sneakers, apparel, and accessories in a high-contrast editorial layout. It includes a multi-slide promotional hero, rotating search bar, category marquee, daily deals countdown, brand spotlights, filterable catalog, detailed product pages, and a responsive mobile shopping experience.",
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
        screenshots: {
          hero: {
            label: "Hero",
            title: "Drip Vault Sale Hero & Header",
            caption:
              "High-contrast editorial storefront header with search bar, wishlist, bag counter, category nav, and 3-slide promotional hero banner.",
          },
          deals: {
            label: "Deals",
            title: "New Arrivals & Deals of the Day",
            caption:
              "Horizontal product carousel with size & color selectors paired with a live countdown deals section and promo offers.",
          },
          product: {
            label: "Product",
            title: "Product Detail & Checkout Controls",
            caption:
              "Multi-thumbnail product gallery with color swatches, stock-aware size picker, quantity stepper, Add to Bag, and Express Checkout actions.",
          },
          mobile: {
            label: "Mobile",
            title: "Mobile Responsive Storefront",
            caption:
              "Clean phone layout with hamburger menu, bag badge, location picker, search bar, and persistent bottom navigation bar.",
          },
          footer: {
            label: "Footer",
            title: "Newsletter & Animated Truck Footer",
            caption:
              "Structured 4-column footer with newsletter signup, payment icons, and an express delivery truck driving across the brand wordmark.",
          },
        },
      },
      "driphunter-app": {
        category: "E-commerce Mobile App",
        projectType: "Mobile-First Web App",
        shortDescription:
          "A mobile-first streetwear shopping app UI with splash & onboarding screens, curated category directory, trending search, swipeable product pages, cart, and account hub.",
        description:
          "DripHunter App is a luxury mobile-first e-commerce web application crafted for thumb-friendly shopping on phones. It brings together onboarding, a 5-tab bottom navigation shell, editorial category directory, trending search chips, swipeable product galleries with sticky purchase bars, and a complete account & settings hub.",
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
        screenshots: {
          showcase: {
            label: "Overview",
            title: "Mobile App Screen Showcase",
            caption:
              "Three core screens framed side-by-side: Onboarding, Editorial Category Directory, and Swipeable Product Detail with sticky checkout bar.",
          },
          onboarding: {
            label: "Onboarding",
            title: "Editorial Welcome & Onboarding",
            caption:
              "Full-bleed dark streetwear visual introducing the app with clear typography, Get Started CTA, and quick Skip option.",
          },
          categories: {
            label: "Categories",
            title: "Glassmorphic Category Directory",
            caption:
              "Numbered editorial cards for Sneakers, Apparel, and Accessories with quick brand filter chips and persistent 5-tab bottom navigation.",
          },
          product: {
            label: "Product",
            title: "Swipeable Product Detail & Sticky Bar",
            caption:
              "Multi-photo gallery with wishlist/share buttons, ratings, discount badge, and a fixed bottom bar with qty stepper, Add to Cart, and Buy Now.",
          },
          account: {
            label: "Account",
            title: "Account, Orders & Profile Hub",
            caption:
              "Guest-friendly account screen with Sign In / Create Account prompts, quick Orders/Wishlist/Alerts icons, and clean settings list.",
          },
        },
      },
      "sarvadnya-generator": {
        category: "Business Website",
        projectType: "Industrial & Rental Website",
        shortDescription:
          "A high-impact silent generator rental website (5–250 kVA) with a 4-scene hero story, multi-language switcher, fleet catalog filters, quote cart, service coverage, FAQ, and mobile view.",
        description:
          "Sarvadnya Generator is a bold business website built for a silent diesel and portable generator rental service across Nashik and Maharashtra. It presents real power solutions for weddings, festivals, hospitals, and industrial sites through a 4-scene hero story, sticky solution cards, capacity-filtered fleet catalog with comparison table, quote cart, WhatsApp CTAs, FAQ accordion, and animated delivery truck footer.",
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
        screenshots: {
          hero: {
            label: "Hero",
            title: "Rapid Power Restoration Hero",
            caption:
              "Dramatic night-venue silent generator hero with floating pill navbar, language switcher, Request Quote button, and quick WhatsApp CTA.",
          },
          fleet: {
            label: "Fleet",
            title: "Industrial Generator Fleet Page",
            caption:
              "Dedicated /generators showcase featuring orange/slate industrial hero, capacity filters (5–250 kVA), quote cards, and side-by-side comparison table.",
          },
          solutions: {
            label: "Solutions",
            title: "Event & Industrial Power Solutions",
            caption:
              "Scroll-driven showcase highlighting generator sizing and specs tailored for weddings, grand festivals, and industrial projects.",
          },
          mobile: {
            label: "Mobile",
            title: "Mobile Responsive Hero",
            caption:
              "Clean phone layout preserving the floating logo pill, language dropdown, cart button, Book Now / Call Now CTAs, and WhatsApp action.",
          },
          footer: {
            label: "Footer",
            title: "String Lights & Delivery Truck Footer",
            caption:
              "Warm footer with quick links, Nashik contact info, newsletter signup, and an animated Tata 1109 generator truck rolling along the bottom strip.",
          },
        },
      },
      "make-my-vid": {
        category: "Creative Agency Website",
        projectType: "Interactive 3D Portfolio",
        shortDescription:
          "A bold 3D creative video studio website featuring an interactive Sony α7 III camera model, 3D Rubik's cube gallery, 10-service universe, eye-tracking FAQ, and 3D footer mascot.",
        description:
          "Make My Vid is an expressive creative studio website designed for a video production and editing agency. It blends jet-black and warm stone sections with neon lime highlights, an interactive rotatable 3D Sony α7 III camera, a 3D Rubik's cube showcase, a 10-service interactive selector, sector deck, client testimonials, a pupil-tracking eye FAQ panel, and an animated 3D dog mascot in the footer.",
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
        screenshots: {
          hero: {
            label: "3D Camera",
            title: "Interactive 3D Sony α7 III Hero",
            caption:
              "Real-time WebGL 3D camera model users can drag to rotate, with live headline text displayed right on the camera's LCD screen.",
          },
          cube: {
            label: "3D Cube",
            title: "3D Rubik's Cube Frame Gallery",
            caption:
              "Warm stone showcase combining a floating 3D Rubik's cube photo gallery with numbered featured video case studies.",
          },
          services: {
            label: "Services",
            title: "Creative Universe Service Switcher",
            caption:
              "Interactive 10-service list spanning corporate AVs, remote editing, live telecasts, brand campaigns, and creative direction.",
          },
          faq: {
            label: "FAQ",
            title: "Pupil-Tracking Eye FAQ Panel",
            caption:
              "High-contrast split FAQ layout pairing a geometric yellow eye graphic with expandable production and workflow questions.",
          },
          footer: {
            label: "3D Footer",
            title: "Animated 3D Mascot Footer",
            caption:
              "Clean studio footer featuring a real-time 3D Golden Retriever standing on a studio floor beside crisp navigation links.",
          },
        },
      },
      "southern-serenade": {
        category: "Wedding & Event Invitation",
        projectType: "Mobile-First Digital Invitation",
        shortDescription:
          "A luxury South Indian digital wedding & event invitation with a wax-seal envelope opener, peacock video hero, floral timeline, venue QR directions, swan-door RSVP, and live countdown.",
        description:
          "Southern Serenade is a mobile-first digital invitation crafted in deep burgundy, ivory parchment, and antique gold. Guests open an embroidered wax-seal envelope to reveal a full-bleed peacock video hero with floating rose petals, polaroid couple story, floral venue card with a scannable QR code & Google Maps directions, vine timeline, live countdown, and interactive RSVP.",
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
        screenshots: {
          showcase: {
            label: "Overview",
            title: "Digital Invitation Showcase",
            caption:
              "Three signature views framed side-by-side: wax-seal envelope gate, peacock video hero, and venue card with scannable QR code.",
          },
          envelope: {
            label: "Envelope",
            title: "Wax-Seal Opening Gate",
            caption:
              "Scalloped gold-embroidered envelope flap with crimson lotus wax seal, pearl tassels, and Tap to Open control that starts music.",
          },
          venue: {
            label: "Venue",
            title: "Lotus Arch & Scannable QR Card",
            caption:
              "Carved sandstone arch with peacock illustration, live burgundy-on-ivory QR code, and direct Google Maps directions button.",
          },
          schedule: {
            label: "Schedule",
            title: "Floral Vine Event Timeline",
            caption:
              "Winding botanical vine guiding guests through Haldi Ceremony, Wedding Ceremony, and Grand Reception timings.",
          },
          rsvp: {
            label: "RSVP",
            title: "Interactive RSVP & Swan Doors",
            caption:
              "Animated swan gatefold reveal with attendance toggle, guest count stepper, event checkboxes, and couple wishes box.",
          },
        },
      },
      "forever-together": {
        category: "Wedding & Event Website",
        projectType: "Personal Portfolio Project",
        shortDescription:
          "A romantic digital wedding invitation website bringing the couple's story, events, gallery memories, venue directions, and RSVP together in one responsive experience.",
        description:
          "Forever Together is a romantic digital wedding invitation website designed to bring wedding details together in one elegant experience. It presents the couple's story, wedding events, gallery, venue information, and RSVP experience through a thoughtful and responsive design.",
        note: "This is my featured completed project. Rather than adding invented projects, it is presented in full detail using real screenshots from the live website.",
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
        screenshots: {
          journey: {
            label: "Journey",
            title: "Illustrated Wedding Journey",
            caption:
              "Scroll-driven horizontal scene introducing the couple and guiding guests across every celebration milestone.",
          },
          hero: {
            label: "Hero",
            title: "Palace Entrance Hero",
            caption:
              "Ornate ivory-and-gold double doors framed with crimson roses welcoming guests into the invitation.",
          },
          events: {
            label: "Events",
            title: "Wedding Day Schedule",
            caption:
              "Three illustrated scroll cards organizing ceremony, cocktail hour, and reception times with Google Maps links.",
          },
          gallery: {
            label: "Gallery",
            title: "Countdown & Pre-Wedding Memories",
            caption:
              "Rose-framed live countdown paired with the Pre-Wedding Memories frame reveal via the View Frames control.",
          },
          rsvp: {
            label: "RSVP",
            title: "Reserve Your Seat Form",
            caption:
              "Warm silk-and-pearl RSVP layout with attendance toggle buttons, guest selector, dietary notes, and couple wishes.",
          },
        },
      },
    },
    experience: {
      eyebrow: "My Journey",
      titleStart: "Background &",
      titleAccent: "Experience",
      subtitle:
        "A transparent look at my academic foundation, internship learning, and freelance launch.",
      items: [
        {
          role: "Independent Web Designer & Developer",
          organization: "Muskan Web Studio",
          period: "Present",
          location: "Remote · India",
          description:
            "Designing and launching clean, responsive websites for small businesses, brands, and special occasions using modern web tools and AI-assisted workflows.",
        },
        {
          role: "Website Design & AI-Assisted Development Intern",
          organization: "Avhad Enterprises",
          period: "Internship",
          description:
            "Contributed to website design, responsive UI layouts, and AI-assisted frontend project development including work with Next.js.",
        },
        {
          role: "Graduation",
          organization: "Undergraduate Studies",
          period: "Pursuing",
          location: "India",
          description:
            "Currently pursuing graduation while building hands-on web design and frontend projects alongside academics.",
        },
      ],
    },
    skills: {
      eyebrow: "Skills & Tools",
      titleStart: "Tools I Use to",
      titleAccent: "Build Websites",
      subtitle:
        "Verified web fundamentals, frameworks, and workflow tools — presented honestly without fake percentages.",
      centerTitle: "Muskan",
      centerSubtitle: "Web Studio",
      selectedTool: "Selected tool",
      clickNodeHint: "Click any node above to highlight",
      itemLabels: {},
      categories: [
        {
          category: "Frontend Development",
          description:
            "Core web fundamentals practiced across static and interactive frontend projects.",
        },
        {
          category: "Frameworks & Technologies",
          description:
            "Modern stack used to build fast, structured, and responsive websites.",
        },
        {
          category: "Development Tools",
          description:
            "Version control and everyday workflow tools. AI-assisted development is used to support exploration and speed — never as a substitute for fundamentals.",
        },
        {
          category: "Design & Responsive Skills",
          description:
            "Focused on calm editorial hierarchy, readable typography, and consistent screen adaptation.",
        },
      ],
    },
    process: {
      eyebrow: "How We Work",
      titleStart: "Three Simple",
      titleAccent: "Steps",
      stepPrefix: "STEP",
      steps: [
        {
          title: "Understand",
          description:
            "Understand the client's goals, requirements, audience, and website needs.",
        },
        {
          title: "Design & Develop",
          description:
            "Create a thoughtful website design and build a responsive frontend experience.",
        },
        {
          title: "Review & Deliver",
          description:
            "Review the website, test its functionality, make agreed improvements, and deliver the final work.",
        },
      ],
    },
    faq: {
      eyebrow: "Common Questions",
      titleStart: "Frequently Asked",
      titleAccent: "Questions",
      subtitle:
        "Clear, straightforward answers so you know exactly how we work together before reaching out.",
      items: [
        {
          question: "How long does it take to build a website?",
          answer:
            "Most one-page business websites, landing pages, or digital wedding invitations are completed within 5 to 10 days once all text, photos, and references are shared. Larger websites take a little longer depending on sections.",
        },
        {
          question: "What details do I need to share to get started?",
          answer:
            "Just send your brand or event name, a short note about what you want to showcase, any photos or logo you have, and contact details (or event schedule & venue for wedding invitations). We can plan the layout together.",
        },
        {
          question: "Will my website look good on mobile phones?",
          answer:
            "Yes — every website is designed and tested for mobile phones, tablets, and desktop screens so visitors get a clean, smooth experience no matter what device they use.",
        },
        {
          question: "Can I request changes or edits after seeing the design?",
          answer:
            "Of course. We review the draft website together before final delivery, and you can request adjustments to text, images, colors, or spacing so the final result feels right for you.",
        },
        {
          question:
            "Do you also build backend features like login, database, or payments?",
          answer:
            "I specialize in website design and frontend development. If your project also needs backend features such as login systems, databases, or payment gateways, I can collaborate with a backend developer for a smooth handoff.",
        },
      ],
    },
    contact: {
      eyebrow: "Get In Touch",
      titleStart: "Start Your",
      titleAccent: "Website Project",
      subtitle:
        "Have a website idea or project in mind? Reach out on WhatsApp, Instagram DM, or email and let's bring it to life.",
      availableBadge: "Available for new projects",
      panelHeading: "Ready to bring your idea online?",
      panelText:
        "Reach out directly on WhatsApp, Instagram DM, or email. No spam, no obligation — just a friendly conversation about your website.",
      startProjectBtn: "Start Your Project",
      whatsappBtn: "WhatsApp Chat",
      instagramBtn: "Instagram DM",
      formEyebrow: "Quick Enquiry",
      formHeading: "Send a Quick Message",
      nameLabel: "Your Name",
      namePlaceholder: "e.g. Priya Sharma",
      emailLabel: "Email Address",
      emailPlaceholder: "you@example.com",
      messageLabel: "Project Details",
      messagePlaceholder:
        "What kind of website do you need? (business, wedding invitation, landing page, portfolio...)",
      submitBtn: "Send Enquiry",
      submittingBtn: "Sending...",
      formHelper: "Sent privately straight to",
      quickSuccessTitle: "Message sent!",
      quickSuccessText:
        "Thank you for reaching out. I'll review your message and reply personally within 24 hours.",
      quickSendAnother: "Send another message",
      quickFullFormHint: "Need to share detailed requirements?",
      quickNotConfigured:
        "Direct email sending is almost ready — please message me on WhatsApp or email hello.muskanwebstudio@gmail.com for now.",
      quickErrorGeneric:
        "Couldn't send your message right now. Please try again or reach out on WhatsApp.",
      quickErrorNetwork:
        "Network error — please check your internet connection and try again.",
      emailWord: "Email",
      rowNotes: {
        whatsapp: "Fastest reply for website enquiries and project chats.",
        email: "Best for detailed briefs and project discussions.",
        instagram: "DM for quick questions and studio updates.",
        linkedin: "Connect professionally and follow my journey.",
      },
    },
    footer: {
      badge: "Open for Freelance Projects",
      ctaStart: "Let's craft something",
      ctaAccent: "memorable.",
      description:
        "Websites for Businesses, Brands & Special Moments. Designing modern, responsive websites with calm structure and thoughtful frontend craft.",
      navHeading: "Navigation",
      connectHeading: "Connect",
      tagline: "Designed with care. Built with purpose.",
      positioning: "Website Design & Frontend Development",
      backToTop: "Back to top",
    },
    notFound: {
      badge: "Error 404 · Page Not Found",
      titleStart: "Looks like this page took a",
      titleAccent: "detour.",
      description:
        "The link you followed may be mistyped or no longer exists. Let's take you back to the portfolio.",
      backHomeBtn: "Back to Home",
      viewCaseStudyBtn: "View Live Case Study",
      jumpLabel: "Or jump straight to",
    },
  },

  hi: {
    skipToContent: "मुख्य हिस्से पर जाएं",
    swipeHint: "आगे स्लाइड करें →",
    nav: {
      about: "मेरे बारे में",
      services: "सेवाएं",
      work: "मेरा काम",
      experience: "अनुभव",
      skills: "स्किल्स",
      contact: "संपर्क",
      letsTalk: "बात करें",
      languageLabel: "भाषा",
      toggleThemeDark: "डार्क मोड चालू करें",
      toggleThemeLight: "लाइट मोड चालू करें",
    },
    hero: {
      greeting: "मेरी वेबसाइट पर आपका स्वागत है",
      iam: "मैं हूँ",
      roles: ["वेब डिज़ाइनर", "फ्रंटएंड डेवलपर", "एआई-असिस्टेड बिल्डर"],
      status: "नए प्रोजेक्ट्स के लिए उपलब्ध",
      positioning: "वेबसाइट डिज़ाइन और फ्रंटएंड डेवलपमेंट",
      intro:
        "मैं छोटे बिज़नेस, ब्रांड्स और खास मौकों (जैसे शादी) के लिए साफ, मॉडर्न और मोबाइल-फ्रेंडली वेबसाइट बनाती हूँ — ताकि आपका आइडिया ऑनलाइन अच्छे से दिखे।",
      exploreWork: "मेरा काम देखें",
      getInTouch: "संपर्क करें",
      marqueeItems: [
        "वेबसाइट डिज़ाइन",
        "मोबाइल-फ्रेंडली लेआउट्स",
        "नेक्स्ट.जेएस",
        "वेडिंग और इवेंट वेबसाइट्स",
        "लैंडिंग पेजेस",
        "एआई-असिस्टेड वर्कफ्लो",
        "पर्सनल पोर्टफोलियो",
        "फ्रंटएंड डेवलपमेंट",
      ],
    },
    about: {
      eyebrow: "मेरे बारे में",
      titleStart: "मैं कौन हूँ और",
      titleAccent: "कैसे काम करती हूँ",
      studioBadge: "Muskan Web Studio · मुस्कान गोंड द्वारा",
      leadPrefix: "नमस्ते, मैं मुस्कान हूँ —",
      leadMiddle: "की क्रिएटर।",
      p1: "मुझे वेबसाइट डिज़ाइन और फ्रंटएंड डेवलपमेंट बहुत पसंद है। मैं आपके आइडिया को साफ, सुंदर और हर स्क्रीन पर सही दिखने वाली वेबसाइट में बदलती हूँ।",
      p2: "मैं बिज़नेस, पर्सनल ब्रांड और शादी जैसे खास मौकों के लिए वेबसाइट बनाती हूँ — जहाँ आसान लेआउट और छोटी-छोटी बारीकियों पर पूरा ध्यान होता है।",
      p3: "मेरा तरीका सिंपल है: क्रिएटिविटी, लगातार सीखना और आज की मॉडर्न वेब टेक्नोलॉजी का सही इस्तेमाल।",
      roleLabel: "भूमिका",
      roleValue: "वेब डिज़ाइनर और डेवलपर",
      designedForLabel: "किसके लिए",
      designedForValue: "बिज़नेस, ब्रांड्स और इवेंट्स",
      backgroundLabel: "पृष्ठभूमि",
      backgroundValue:
        "ग्रेजुएशन जारी · Avhad Enterprises में वेबसाइट डिज़ाइन और एआई-असिस्टेड डेवलपमेंट इंटर्नशिप",
      highlights: [
        {
          title: "साफ और सिंपल डिज़ाइन",
          detail: "बिना भीड़भाड़ के ऐसा लेआउट जो हर विज़िटर को तुरंत समझ आए।",
        },
        {
          title: "हर स्क्रीन पर परफेक्ट",
          detail: "मोबाइल, टैबलेट और लैपटॉप — तीनों पर बैलेंस और साफ रीडिंग।",
        },
        {
          title: "ईमानदार काम",
          detail: "लगातार सीखते हुए साफ और भरोसेमंद वेबसाइट बनाने पर फोकस।",
        },
      ],
    },
    services: {
      eyebrow: "मेरी सेवाएं",
      titleStart: "मैं आपके लिए कौन-सी",
      titleAccent: "वेबसाइट बना सकती हूँ",
      subtitle:
        "बिज़नेस, ब्रांड्स और खास मौकों के लिए साफ और भरोसेमंद वेबसाइट डिज़ाइन सेवाएं।",
      idealForLabel: "किसके लिए सही",
      items: [
        {
          title: "बिज़नेस वेबसाइट्स",
          description:
            "छोटे बिज़नेस, दुकान, फर्नीचर ब्रांड और सर्विस देने वालों के लिए मॉडर्न वेबसाइट — ताकि लोग आप पर आसानी से भरोसा करें।",
          idealFor: "छोटे और लोकल बिज़नेस",
        },
        {
          title: "वेडिंग और इवेंट वेबसाइट्स",
          description:
            "शादी और खास कार्यक्रमों के लिए सुंदर डिजिटल इनविटेशन वेबसाइट — जहाँ तारीख, वेन्यू, फोटो और RSVP सब एक लिंक में मिलें।",
          idealFor: "कपल्स और इवेंट प्लानर्स",
        },
        {
          title: "लैंडिंग पेज और पोर्टफोलियो",
          description:
            "अपनी सर्विस, लॉन्च या पर्सनल ब्रांड को साफ और असरदार तरीके से दिखाने के लिए वन-पेज वेबसाइट और पोर्टफोलियो।",
          idealFor: "क्रिएटर्स और पर्सनल ब्रांड्स",
        },
      ],
    },
    work: {
      eyebrow: "मेरा प्रोजेक्ट",
      titleStart: "लाइव वेबसाइट",
      titleAccent: "शोकेस",
      subtitleSingle:
        "मेरा पूरा किया हुआ मुख्य प्रोजेक्ट — असली स्क्रीनशॉट्स, साफ लेआउट और लाइव वेबसाइट लिंक के साथ।",
      subtitleMulti:
        "बिज़नेस, ब्रांड्स और खास मौकों के लिए बनाई गई वेबसाइट्स का कलेक्शन।",
      featuredBadge: "मुख्य प्रोजेक्ट",
      viewLive: "लाइव वेबसाइट देखें",
      viewCaseStudy: "पूरी जानकारी देखें",
      overviewLabel: "प्रोजेक्ट के बारे में",
      categoryLabel: "कैटेगरी",
      projectTypeLabel: "प्रोजेक्ट टाइप",
      technologyLabel: "टेक्नोलॉजी",
      openLiveDemo: "लाइव डेमो खोलें",
      requestSimilar: "ऐसी वेबसाइट बनवाएं",
      featuresLabel: "खास फीचर्स",
      expandLabel: "बड़ा देखें",
      prevLabel: "पिछला",
      nextLabel: "अगला",
      backToWork: "सभी काम पर वापस जाएं",
      detail: {
        techStackLabel: "टेक्नोलॉजी स्टैक",
        keyFeaturesLabel: "खास फीचर्स",
        ctaEyebrow: "नया प्रोजेक्ट शुरू करें",
        ctaTitlePrefix: "क्या आपको",
        ctaTitleSuffix: "जैसी वेबसाइट चाहिए?",
        ctaText:
          "अपने बिज़नेस, ब्रांड या आने वाले कार्यक्रम के बारे में बताएं — आइए इसे ऑनलाइन सुंदर तरीके से बनाते हैं।",
        sendEmailBtn: "ईमेल भेजें",
        contactOptionsBtn: "संपर्क के तरीके",
        moreWorkLabel: "और काम",
        viewLabel: "देखें",
      },
    },
    projects: {
      "driphunter-web": {
        category: "ई-कॉमर्स वेबसाइट",
        projectType: "रिस्पॉन्सिव वेब स्टोरफ्रंट",
        shortDescription:
          "एक मॉडर्न स्ट्रीटवियर ई-कॉमर्स वेबसाइट — 3D हीरो बैनर, डेली डील्स काउंटडाउन, कैटलॉग फ़िल्टर, प्रोडक्ट पेज, विशलिस्ट, बैग और फुल मोबाइल रिस्पॉन्सिव डिज़ाइन के साथ।",
        description:
          "DripHunter एक प्रीमियम स्ट्रीटवियर ई-कॉमर्स फ्रंटएंड वेबसाइट है। इसमें मल्टी-स्लाइड हीरो बैनर, सर्च बार, कैटेगरी मार्की, डेली डील्स काउंटडाउन, ब्रांड स्पॉटलाइट, फ़िल्टर वाला कैटलॉग, प्रोडक्ट डिटेल पेज और स्मूथ मोबाइल शॉपिंग अनुभव दिया गया है।",
        features: [
          {
            title: "मॉडर्न स्टोरफ्रंट और हीरो बैनर",
            detail:
              "3-स्लाइड वाला शानदार हीरो बैनर, लोकेशन सेलेक्टर, विशलिस्ट, नोटिफिकेशन और लाइव बैग काउंटर के साथ।",
          },
          {
            title: "स्मार्ट सर्च और कैटेगरी नेविगेशन",
            detail:
              "वॉइस/इमेज सर्च आइकन वाला सर्च बार, ड्रॉपडाउन मेन्यू और चलती हुई कैटेगरी पट्टी।",
          },
          {
            title: "डेली डील्स और काउंटडाउन टाइमर",
            detail:
              "Deals of the Day लाइव काउंटडाउन, ब्रांड स्पॉटलाइट और क्यूरेटेड शॉप-द-लुक सेक्शन।",
          },
          {
            title: "फ़िल्टर वाला कैटलॉग और सॉर्टिंग",
            detail:
              "ब्रांड, प्राइस रेंज, साइज़, कलर और स्टॉक फ़िल्टर वाला /shop कैटलॉग पेज।",
          },
          {
            title: "डिटेल्ड प्रोडक्ट पेज",
            detail:
              "मल्टी-इमेज गैलरी, कलर स्विच, आउट-ऑफ-स्टॉक बैज, क्वांटिटी सेलेक्टर, Add to Bag और Express Checkout बटन।",
          },
          {
            title: "फुल मोबाइल रिस्पॉन्सिव डिज़ाइन",
            detail:
              "मोबाइल पर कॉम्पैक्ट हेडर, आसान स्वाइप और नीचे 4-टैब नेविगेशन बार के साथ बढ़िया अनुभव।",
          },
        ],
        screenshots: {
          hero: {
            label: "हीरो",
            title: "Drip Vault Sale हीरो और हेडर",
            caption:
              "सर्च बार, विशलिस्ट, बैग काउंटर और 3-स्लाइड हीरो बैनर के साथ शानदार होमपेज।",
          },
          deals: {
            label: "डील्स",
            title: "न्यू अराइवल्स और डेली डील्स",
            caption:
              "साइज़ व कलर ऑप्शन वाले प्रोडक्ट कार्ड्स और लाइव काउंटडाउन डील्स सेक्शन।",
          },
          product: {
            label: "प्रोडक्ट",
            title: "प्रोडक्ट डिटेल और चेकआउट",
            caption:
              "मल्टी-थंबनेल गैलरी, कलर स्विच, साइज़ पिकर, Add to Bag और Express Checkout बटन।",
          },
          mobile: {
            label: "मोबाइल",
            title: "मोबाइल रिस्पॉन्सिव व्यू",
            caption:
              "फ़ोन पर हैमबर्गर मेन्यू, बैग बैज, सर्च बार और नीचे नेविगेशन बार के साथ साफ लेआउट।",
          },
          footer: {
            label: "फ़ुटर",
            title: "न्यूज़लेटर और एनिमेटेड ट्रक फ़ुटर",
            caption:
              "4-कॉलम फ़ुटर, न्यूज़लेटर फॉर्म, पेमेंट आइकन और चलते हुए डिलीवरी ट्रक एनिमेशन के साथ।",
          },
        },
      },
      "driphunter-app": {
        category: "ई-कॉमर्स मोबाइल ऐप",
        projectType: "मोबाइल-फर्स्ट वेब ऐप",
        shortDescription:
          "एक मोबाइल-फर्स्ट स्ट्रीटवियर शॉपिंग ऐप UI — ऑनबोर्डिंग, कैटेगरी डायरेक्टरी, ट्रेंडिंग सर्च, स्वाइप प्रोडक्ट पेज, कार्ट और अकाउंट हब के साथ।",
        description:
          "DripHunter App एक लक्ज़री मोबाइल-फर्स्ट ई-कॉमर्स वेब ऐप है, जिसे फ़ोन पर एक हाथ से आसानी से शॉपिंग करने के लिए बनाया गया है। इसमें ऑनबोर्डिंग, 5-टैब बॉटम नेविगेशन, कैटेगरी कार्ड्स, ट्रेंडिंग सर्च, स्वाइप गैलरी और अकाउंट सेक्शन शामिल हैं।",
        features: [
          {
            title: "स्प्लैश और ऑनबोर्डिंग फ्लो",
            detail:
              "फुल-स्क्रीन स्ट्रीटवियर विज़ुअल, 'Your Style. Your Drop.' वेलकम, Get Started और Skip ऑप्शन।",
          },
          {
            title: "5-टैब बॉटम ऐप नेविगेशन",
            detail:
              "Home, Categories, Search, Cart और Account के बीच तुरंत जाने के लिए फिक्स नेविगेशन बार।",
          },
          {
            title: "ग्लासमॉर्फिक कैटेगरी डायरेक्टरी",
            detail:
              "Sneakers, Apparel और Accessories के बड़े कार्ड्स और ब्रांड फ़िल्टर चिप्स।",
          },
          {
            title: "सर्च और ट्रेंडिंग डिस्कवरी",
            detail:
              "वॉइस/कैमरा आइकन वाला सर्च पेज और वन-टैप ट्रेंडिंग सर्च कीवर्ड्स।",
          },
          {
            title: "ऐप-स्टाइल प्रोडक्ट डिटेल पेज",
            detail:
              "स्वाइप फोटो गैलरी, विशलिस्ट, रेटिंग, डिस्काउंट बैज और नीचे फिक्स Add to Cart / Buy Now बार।",
          },
          {
            title: "अकाउंट और सेटिंग्स हब",
            detail:
              "Orders, Wishlist, Alerts बैज, Address और प्रोफाइल सेटिंग्स वाला साफ अकाउंट स्क्रीन।",
          },
        ],
        screenshots: {
          showcase: {
            label: "ओवरव्यू",
            title: "मोबाइल ऐप स्क्रीन शोकेस",
            caption:
              "तीन मुख्य स्क्रीन्स एक साथ: ऑनबोर्डिंग, कैटेगरी डायरेक्टरी और प्रोडक्ट डिटेल पेज।",
          },
          onboarding: {
            label: "ऑनबोर्डिंग",
            title: "वेलकम और ऑनबोर्डिंग स्क्रीन",
            caption:
              "साफ टाइपोग्राफी, डार्क एडिटोरियल फोटो, Get Started और Skip बटन के साथ।",
          },
          categories: {
            label: "कैटेगरी",
            title: "कैटेगरी डायरेक्टरी",
            caption:
              "Sneakers, Apparel और Accessories के नंबर वाले कार्ड्स और ब्रांड चिप्स।",
          },
          product: {
            label: "प्रोडक्ट",
            title: "स्वाइप प्रोडक्ट डिटेल और स्टिकी बार",
            caption:
              "मल्टी-फोटो गैलरी, डिस्काउंट बैज और नीचे फिक्स Add to Cart / Buy Now बार।",
          },
          account: {
            label: "अकाउंट",
            title: "अकाउंट और प्रोफाइल हब",
            caption:
              "Sign In / Create Account, Orders, Wishlist, Alerts और प्रोफाइल सेटिंग्स।",
          },
        },
      },
      "sarvadnya-generator": {
        category: "बिज़नेस वेबसाइट",
        projectType: "इंडस्ट्रियल रेंटल वेबसाइट",
        shortDescription:
          "5–250 kVA साइलेंट जनरेटर रेंटल बिज़नेस वेबसाइट — 4-सीन हीरो स्टोरी, भाषा चयन, फ़्लीट कैटलॉग फ़िल्टर, कोट कार्ट, WhatsApp कॉन्टैक्ट और मोबाइल रिस्पॉन्सिव डिज़ाइन के साथ।",
        description:
          "Sarvadnya Generator नासिक और महाराष्ट्र की साइलेंट डीज़ल जनरेटर रेंटल कंपनी के लिए बनाई गई बिज़नेस वेबसाइट है। इसमें शादी, फेस्टिवल, अस्पताल और इंडस्ट्रियल साइट्स के लिए पावर सॉल्यूशन, फ़िल्टर वाला जनरेटर कैटलॉग, तुलना टेबल, FAQ और एनिमेटेड डिलीवरी ट्रक फ़ुटर शामिल है।",
        features: [
          {
            title: "4-सीन हीरो स्टोरी और फ्लोटिंग नैवबार",
            detail:
              "कहानी-स्टाइल हीरो बैनर, भाषा ड्रॉपडाउन, कोट कार्ट और सीधे कॉल व WhatsApp बटन।",
          },
          {
            title: "पावर सॉल्यूशंस और ट्रस्ट कार्ड्स",
            detail:
              "शादी, इवेंट्स और इंडस्ट्री के लिए स्क्रॉल-बेस्ड सॉल्यूशन कार्ड्स और डार्क अकॉर्डियन।",
          },
          {
            title: "फ़िल्टर वाला जनरेटर कैटलॉग",
            detail:
              "5–250 kVA क्षमता फ़िल्टर, Add to Quote बटन और तुलना टेबल के साथ /generators पेज।",
          },
          {
            title: "3-स्टेप प्रक्रिया और FAQ",
            detail:
              "जरूरत से कोटेशन तक की आसान प्रक्रिया और 4 आम सवालों का अकॉर्डियन।",
          },
          {
            title: "रीजनल कवरेज और सर्विस एरिया",
            detail:
              "नासिक/MIDC, नॉर्थ महाराष्ट्र और पूरे राज्य की कवरेज दिखाने वाला सेक्शन।",
          },
          {
            title: "एनिमेटेड ट्रक फ़ुटर",
            detail:
              "लिंक्स, न्यूज़लेटर और चलता हुआ साइलेंट जनरेटर ट्रक एनिमेशन।",
          },
        ],
        screenshots: {
          hero: {
            label: "हीरो",
            title: "पावर रीस्टोरेशन हीरो",
            caption:
              "शादी के लॉन पर नारंगी साइलेंट जनरेटर ट्रक, फ्लोटिंग नैवबार और तुरंत कॉल/WhatsApp बटन।",
          },
          fleet: {
            label: "फ़्लीट",
            title: "इंडस्ट्रियल जनरेटर फ़्लीट पेज",
            caption:
              "5–250 kVA फ़िल्टर, कोट कार्ड्स और तुलना टेबल वाला समर्पित पेज।",
          },
          solutions: {
            label: "सॉल्यूशंस",
            title: "इवेंट और इंडस्ट्रियल सॉल्यूशंस",
            caption:
              "शादियों, त्योहारों और इंडस्ट्री के लिए उपयुक्त पावर साइजिंग कार्ड्स।",
          },
          mobile: {
            label: "मोबाइल",
            title: "मोबाइल रिस्पॉन्सिव व्यू",
            caption:
              "फ़ोन पर साफ फ्लोटिंग हेडर, Book Now / Call Now और WhatsApp बटन।",
          },
          footer: {
            label: "फ़ुटर",
            title: "लाइट्स और एनिमेटेड ट्रक फ़ुटर",
            caption:
              "नासिक कॉन्टैक्ट डिटेल्स, न्यूज़लेटर और चलता हुआ डिलीवरी ट्रक।",
          },
        },
      },
      "make-my-vid": {
        category: "क्रिएटिव एजेंसी वेबसाइट",
        projectType: "इंटरैक्टिव 3D पोर्टफोलियो",
        shortDescription:
          "एक दमदार 3D वीडियो प्रोडक्शन स्टूडियो वेबसाइट — घूमने वाला 3D Sony α7 III कैमरा, 3D रूबिक्स क्यूब गैलरी, 10-सर्विस यूनिवर्स, आई-ट्रैकिंग FAQ और 3D फ़ुटर मैस्कॉट के साथ।",
        description:
          "Make My Vid एक क्रिएटिव वीडियो प्रोडक्शन और एडिटिंग स्टूडियो की वेबसाइट है। इसमें ब्लैक और वॉर्म स्टोन थीम, नियॉन लाइम हाइलाइट्स, ड्रैग करके घुमाने वाला 3D Sony कैमरा, 3D रूबिक्स क्यूब, 10 सेवाओं की सूची, क्लाइंट रिव्यूज़, आई-ट्रैकिंग FAQ और एनिमेटेड 3D डॉग मैस्कॉट शामिल है।",
        features: [
          {
            title: "इंटरैक्टिव 3D Sony α7 III कैमरा",
            detail:
              "हीरो सेक्शन में WebGL 3D कैमरा जिसे यूज़र घुमा सकते हैं, स्क्रीन पर लाइव टेक्स्ट के साथ।",
          },
          {
            title: "3D रूबिक्स क्यूब और प्रोजेक्ट आर्काइव",
            detail:
              "फोटो टाइल्स वाला 3D क्यूब और वीडियो शोकेस कार्ड्स वाला /projects पेज।",
          },
          {
            title: "10-सर्विस क्रिएटिव यूनिवर्स",
            detail:
              "Corporate AV, रिमोट एडिटिंग, लाइव टेलीकास्ट, ब्रांड कैंपेन और डायरेक्शन का इंटरैक्टिव चयन।",
          },
          {
            title: "सेक्टर्स डेक और टेस्टिमोनियल्स",
            detail:
              "कॉर्पोरेट, हेल्थकेयर, D2C और CSR प्रोजेक्ट्स के साथ क्लाइंट रिव्यू स्लाइडर।",
          },
          {
            title: "आई-ट्रैकिंग FAQ पैनल",
            detail:
              "पीले जियोमेट्रिक आंख ग्राफ़िक के साथ खुलने वाला यूनिक FAQ अकॉर्डियन।",
          },
          {
            title: "एनिमेटेड 3D डॉग फ़ुटर",
            detail:
              "मिनिमल स्टोन फ़्लोर पर खड़ा रियल-टाइम 3D गोल्डन रिट्रीवर मैस्कॉट।",
          },
        ],
        screenshots: {
          hero: {
            label: "3D कैमरा",
            title: "इंटरैक्टिव 3D Sony α7 III हीरो",
            caption:
              "ड्रैग करके घुमाने वाला 3D कैमरा और LCD स्क्रीन पर लाइव टेक्स्ट।",
          },
          cube: {
            label: "3D क्यूब",
            title: "3D रूबिक्स क्यूब गैलरी",
            caption:
              "फोटो टाइल्स वाला 3D क्यूब और नंबर वाले मुख्य वीडियो केस स्टडीज़।",
          },
          services: {
            label: "सेवाएं",
            title: "क्रिएटिव यूनिवर्स सर्विस स्विचर",
            caption:
              "10 वीडियो प्रोडक्शन और एडिटिंग सेवाओं की इंटरैक्टिव सूची।",
          },
          faq: {
            label: "FAQ",
            title: "आई-ट्रैकिंग FAQ पैनल",
            caption:
              "आंख ग्राफ़िक और डार्क अकॉर्डियन के साथ सवाल-जवाब सेक्शन।",
          },
          footer: {
            label: "3D फ़ुटर",
            title: "एनिमेटेड 3D मैस्कॉट फ़ुटर",
            caption:
              "स्टूडियो फ़्लोर पर खड़ा 3D गोल्डन रिट्रीवर और साफ नेविगेशन लिंक्स।",
          },
        },
      },
      "southern-serenade": {
        category: "वेडिंग और इवेंट इनविटेशन",
        projectType: "मोबाइल-फर्स्ट डिजिटल कार्ड",
        shortDescription:
          "एक शाही साउथ इंडियन डिजिटल शादी व इवेंट इनविटेशन — वैक्स-सील लिफाफा ओपनिंग, मोर वीडियो हीरो, फूलों की टाइमलाइन, QR वेन्यू लोकेशन, स्वान-डोर RSVP और लाइव काउंटडाउन के साथ।",
        description:
          "Southern Serenade एक मोबाइल-फर्स्ट डिजिटल इनविटेशन है, जिसे बरगंडी, आइवरी और गोल्ड कलर में बनाया गया है। इसमें वैक्स-सील लिफाफा ओपनिंग, मोर वीडियो बैकग्राउंड, कपल पोलरॉइड स्टोरी, QR कोड वाला वेन्यू कार्ड, टाइमलाइन, लाइव काउंटडाउन और इंटरैक्टिव RSVP फॉर्म शामिल हैं।",
        features: [
          {
            title: "वैक्स-सील लिफाफा ओपनिंग और म्यूज़िक",
            detail:
              "सोने की कढ़ाई वाला लिफाफा जिस पर Tap to Open दबाते ही कार्ड खुलता है और बैकग्राउंड म्यूज़िक कंट्रोल चालू हो जाता है।",
          },
          {
            title: "पीकॉक वीडियो हीरो और गुलाब की पंखुड़ियाँ",
            detail:
              "लूपिंग मोर वीडियो बैकग्राउंड, उड़ती गुलाब की पंखुड़ियाँ, तारीख का मेडल और स्मूथ स्क्रॉल बटन।",
          },
          {
            title: "कपल स्टोरी और शुभ आमंत्रण",
            detail:
              "पोलरॉइड फोटो कार्ड्स, फूलों वाला आर्च, सिल्क पर्दे और पारंपरिक कलश के साथ सुंदर इनविटेशन संदेश।",
          },
          {
            title: "वेन्यू कार्ड, QR कोड और Google Maps",
            detail:
              "स्कैन करने लायक बरगंडी QR कोड और एक टैप में Google Maps रास्ता दिखाने वाला बटन।",
          },
          {
            title: "फूलों वाली टाइमलाइन और काउंटडाउन",
            detail:
              "हल्दी, शादी और रिसेप्शन के समय के साथ सेकंड-दर-सेकंड चलने वाला लाइव काउंटडाउन।",
          },
          {
            title: "स्वान-डोर इंटरैक्टिव RSVP",
            detail:
              "रीप्ले बटन वाले एनिमेटेड दरवाज़े, आने-न आने का टॉगल, मेहमान संख्या स्टेपर, इवेंट चेकबॉक्स और शुभकामना संदेश।",
          },
        ],
        screenshots: {
          showcase: {
            label: "ओवरव्यू",
            title: "डिजिटल इनविटेशन शोकेस",
            caption:
              "तीन खास स्क्रीन्स एक साथ: वैक्स-सील लिफाफा, पीकॉक वीडियो हीरो और QR कोड वेन्यू कार्ड।",
          },
          envelope: {
            label: "लिफाफा",
            title: "वैक्स-सील ओपनिंग गेट",
            caption:
              "कमल वैक्स-सील और मोती के लटकन वाला लिफाफा, Tap to Open बटन के साथ।",
          },
          venue: {
            label: "वेन्यू",
            title: "लोटस आर्च और QR लोकेशन कार्ड",
            caption:
              "मोर और कमल के साथ लाइव QR कोड और Google Maps डायरेक्शन बटन।",
          },
          schedule: {
            label: "शेड्यूल",
            title: "फूलों वाली इवेंट टाइमलाइन",
            caption:
              "हल्दी, शादी और रिसेप्शन के समय दिखाने वाली सुंदर टाइमलाइन।",
          },
          rsvp: {
            label: "RSVP",
            title: "इंटरैक्टिव RSVP फॉर्म",
            caption:
              "मेहमानों के आने की पुष्टि, संख्या स्टेपर और इवेंट सेलेक्शन चेकबॉक्स।",
          },
        },
      },
      "forever-together": {
        category: "वेडिंग और इवेंट वेबसाइट",
        projectType: "पर्सनल पोर्टफोलियो प्रोजेक्ट",
        shortDescription:
          "एक सुंदर डिजिटल शादी का इनविटेशन वेबसाइट — जिसमें कपल की कहानी, कार्यक्रम, फोटो गैलरी, वेन्यू का रास्ता और RSVP सब एक जगह मिलता है।",
        description:
          "Forever Together एक रोमांटिक डिजिटल शादी की इनविटेशन वेबसाइट है। इसमें कपल की कहानी, शादी के सभी कार्यक्रम, गैलरी, वेन्यू की जानकारी और RSVP फॉर्म को साफ और मोबाइल-फ्रेंडली डिज़ाइन में एक साथ दिखाया गया है।",
        note: "यह मेरा पूरा किया हुआ मुख्य प्रोजेक्ट है। कोई नकली प्रोजेक्ट जोड़ने की जगह, इसे लाइव वेबसाइट के असली स्क्रीनशॉट्स के साथ पूरी डिटेल में दिखाया गया है।",
        features: [
          {
            title: "वेडिंग इनविटेशन होमपेज",
            detail:
              "लाल गुलाब, झूमर और सुनहरे दरवाज़ों वाला भव्य ओपनिंग हीरो सेक्शन — जो खोलते ही शाही एहसास देता है।",
          },
          {
            title: "कपल परिचय और स्क्रॉल जर्नी",
            detail:
              "हल्दी, मेहंदी, संगीत, शादी और रिसेप्शन — हर रस्म को स्क्रॉल-बेस्ड स्टोरी और Add to Calendar लिंक के साथ दिखाया गया है।",
          },
          {
            title: "शादी के कार्यक्रम और शेड्यूल",
            detail:
              "सेरेमनी, कॉकटेल आवर और डिनर के समय व जगह की जानकारी तीन सुंदर कार्ड्स में दी गई है।",
          },
          {
            title: "गैलरी और काउंटडाउन",
            detail:
              "गुलाब के फ्रेम में लाइव काउंटडाउन घड़ी और प्री-वेडिंग फोटो यादें दिखाने का सुंदर फीचर।",
          },
          {
            title: "वेन्यू की जानकारी और ड्रेस कोड",
            detail:
              "हर इवेंट के लिए सीधे Google Maps लोकेशन लिंक और मेहमानों के लिए कलर पैलेट व ड्रेस कोड गाइड।",
          },
          {
            title: "इंटरैक्टिव RSVP फॉर्म",
            detail:
              "आने-न आने का बटन, मेहमानों की संख्या चुनने का ऑप्शन, खाने से जुड़ी जानकारी और शुभकामना संदेश लिखने की सुविधा।",
          },
        ],
        screenshots: {
          journey: {
            label: "सफर",
            title: "इंटरैक्टिव वेडिंग जर्नी",
            caption:
              "स्क्रॉल करने पर खुलने वाला सीन, जो मेहमानों को कपल की कहानी और हर कार्यक्रम तक ले जाता है।",
          },
          hero: {
            label: "होम",
            title: "पैलेस एंट्रेंस हीरो",
            caption:
              "लाल गुलाब और सुनहरी डिज़ाइन वाले दरवाज़े, जो मेहमानों का शानदार स्वागत करते हैं।",
          },
          events: {
            label: "कार्यक्रम",
            title: "शादी का पूरा शेड्यूल",
            caption:
              "तीन कार्ड्स में सेरेमनी, कॉकटेल और रिसेप्शन का समय और Google Maps लोकेशन लिंक।",
          },
          gallery: {
            label: "गैलरी",
            title: "काउंटडाउन और फोटो यादें",
            caption:
              "लाइव काउंटडाउन घड़ी के साथ प्री-वेडिंग यादें देखने के लिए खास गैलरी सेक्शन।",
          },
          rsvp: {
            label: "RSVP",
            title: "सीट रिज़र्व करें फॉर्म",
            caption:
              "आने की पुष्टि, मेहमानों की संख्या, खाने की पसंद और शुभकामनाओं के लिए साफ RSVP फॉर्म।",
          },
        },
      },
    },
    experience: {
      eyebrow: "मेरा सफर",
      titleStart: "पढ़ाई और",
      titleAccent: "अनुभव",
      subtitle:
        "मेरी पढ़ाई, इंटर्नशिप और फ्रीलांस शुरुआत की साफ और सच्ची जानकारी।",
      items: [
        {
          role: "स्वतंत्र वेब डिज़ाइनर और डेवलपर",
          organization: "Muskan Web Studio",
          period: "अभी जारी",
          location: "रिमोट · भारत",
          description:
            "छोटे बिज़नेस, ब्रांड्स और खास मौकों के लिए मॉडर्न टूल्स और AI-असिस्टेड वर्कफ्लो की मदद से साफ और रिस्पॉन्सिव वेबसाइट बना रही हूँ।",
        },
        {
          role: "वेबसाइट डिज़ाइन और AI-असिस्टेड डेवलपमेंट इंटर्न",
          organization: "Avhad Enterprises",
          period: "इंटर्नशिप",
          description:
            "वेबसाइट डिज़ाइन, मोबाइल-फ्रेंडली लेआउट और Next.js के साथ AI-असिस्टेड फ्रंटएंड प्रोजेक्ट्स पर काम किया।",
        },
        {
          role: "ग्रेजुएशन (पढ़ाई)",
          organization: "अंडरग्रेजुएट पढ़ाई",
          period: "जारी है",
          location: "भारत",
          description:
            "पढ़ाई के साथ-साथ प्रैक्टिकल वेबसाइट डिज़ाइन और फ्रंटएंड प्रोजेक्ट्स बनाकर अपनी स्किल बढ़ा रही हूँ।",
        },
      ],
    },
    skills: {
      eyebrow: "स्किल्स और टूल्स",
      titleStart: "वेबसाइट बनाने के लिए",
      titleAccent: "मेरे टूल्स",
      subtitle:
        "असली प्रोजेक्ट्स में इस्तेमाल किए गए टूल्स और स्किल्स — बिना किसी फेक परसेंटेज के।",
      centerTitle: "मुस्कान",
      centerSubtitle: "वेब स्टूडियो",
      selectedTool: "चुना गया टूल",
      clickNodeHint: "हाइलाइट करने के लिए किसी भी टूल पर क्लिक करें",
      itemLabels: {
        HTML: "एचटीएमएल",
        CSS: "सीएसएस",
        JavaScript: "जावास्क्रिप्ट",
        "Next.js": "नेक्स्ट.जेएस",
        TypeScript: "टाइपस्क्रिप्ट",
        "Tailwind CSS": "टेलविंड सीएसएस",
        Git: "गिट",
        GitHub: "गिटहब",
        "VS Code": "वीएस कोड",
        "Responsive Web Design": "रिस्पॉन्सिव डिज़ाइन",
        "Layout & Typography": "लेआउट और टाइपोग्राफी",
        "UI Implementation": "यूआई इम्प्लीमेंटेशन",
        "AI-assisted workflow": "एआई-असिस्टेड वर्कफ्लो",
      },
      categories: [
        {
          category: "फ्रंटएंड डेवलपमेंट",
          description: "स्टैटिक और इंटरैक्टिव वेबसाइट्स में प्रैक्टिस की गई बेसिक नींव।",
        },
        {
          category: "फ्रेमवर्क और टेक्नोलॉजी",
          description: "तेज़ और साफ रिस्पॉन्सिव वेबसाइट बनाने के लिए मॉडर्न टेक स्टैक।",
        },
        {
          category: "डेवलपमेंट टूल्स",
          description:
            "रोज़मर्रा के काम और कोड मैनेजमेंट के टूल्स। एआई का उपयोग काम तेज़ और बेहतर करने के लिए किया जाता है — बेसिक स्किल्स के विकल्प के रूप में नहीं।",
        },
        {
          category: "डिज़ाइन और रिस्पॉन्सिव स्किल्स",
          description: "सुंदर टाइपोग्राफी, साफ लेआउट और हर स्क्रीन साइज़ पर सही फिटिंग।",
        },
      ],
    },
    process: {
      eyebrow: "काम करने का तरीका",
      titleStart: "बस तीन आसान",
      titleAccent: "स्टेप्स",
      stepPrefix: "स्टेप",
      steps: [
        {
          title: "समझना",
          description: "आपकी ज़रूरत, बिज़नेस गोल और वेबसाइट में क्या चाहिए — इसे आराम से समझना।",
        },
        {
          title: "डिज़ाइन और डेवलप",
          description: "एक साफ डिज़ाइन तैयार करना और मोबाइल-फ्रेंडली वेबसाइट बनाना।",
        },
        {
          title: "रिव्यू और डिलीवरी",
          description: "वेबसाइट को साथ में चेक करना, ज़रूरी बदलाव करना और फाइनल लिंक सौंपना।",
        },
      ],
    },
    faq: {
      eyebrow: "आम सवाल",
      titleStart: "अक्सर पूछे जाने वाले",
      titleAccent: "सवाल",
      subtitle: "संपर्क करने से पहले ज़रूरी बातों के सीधे और आसान जवाब।",
      items: [
        {
          question: "वेबसाइट बनने में कितना समय लगता है?",
          answer:
            "ज़्यादातर वन-पेज बिज़नेस वेबसाइट, लैंडिंग पेज या डिजिटल शादी का कार्ड 5 से 10 दिन में तैयार हो जाता है (सारी जानकारी और फोटो मिलने के बाद)। बड़ी वेबसाइट में थोड़ा ज़्यादा समय लग सकता है।",
        },
        {
          question: "शुरुआत करने के लिए मुझे क्या भेजना होगा?",
          answer:
            "बस अपने ब्रांड या इवेंट का नाम, थोड़ी जानकारी जो वेबसाइट पर दिखानी है, अपने फोटो या लोगो और कॉन्टैक्ट डिटेल्स भेज दें। बाकी लेआउट हम साथ में तय करेंगे।",
        },
        {
          question: "क्या मेरी वेबसाइट मोबाइल पर भी सही दिखेगी?",
          answer:
            "हाँ बिल्कुल! हर वेबसाइट मोबाइल, टैबलेट और लैपटॉप तीनों के लिए टेस्ट करके बनाई जाती है ताकि हर यूज़र को साफ अनुभव मिले।",
        },
        {
          question: "क्या डिज़ाइन देखने के बाद बदलाव करा सकते हैं?",
          answer:
            "बिल्कुल। फाइनल डिलीवरी से पहले हम ड्राफ्ट वेबसाइट साथ में देखते हैं और आप टेक्स्ट, फोटो, कलर या स्पेसिंग में ज़रूरी बदलाव बता सकते हैं।",
        },
        {
          question:
            "क्या आप लॉगिन, डेटाबेस या पेमेंट जैसे बैकएंड फीचर्स भी बनाती हैं?",
          answer:
            "मैं मुख्य रूप से वेबसाइट डिज़ाइन और फ्रंटएंड डेवलपमेंट करती हूँ। अगर आपके प्रोजेक्ट में लॉगिन, डेटाबेस या पेमेंट जैसे बैकएंड फीचर्स की ज़रूरत हो, तो मैं एक बैकएंड डेवलपर के साथ मिलकर उसे पूरा करवा सकती हूँ।",
        },
      ],
    },
    contact: {
      eyebrow: "संपर्क करें",
      titleStart: "अपनी वेबसाइट का",
      titleAccent: "प्रोजेक्ट शुरू करें",
      subtitle:
        "कोई वेबसाइट आइडिया या काम है? WhatsApp, Instagram DM या ईमेल पर मैसेज करें — आइए बात करते हैं।",
      availableBadge: "नए प्रोजेक्ट्स के लिए उपलब्ध",
      panelHeading: "अपना आइडिया ऑनलाइन लाने के लिए तैयार?",
      panelText:
        "सीधे WhatsApp, Instagram DM या ईमेल पर बात करें। कोई झंझट नहीं — बस आपकी वेबसाइट पर एक सीधी और फ्रेंडली बातचीत।",
      startProjectBtn: "अपना प्रोजेक्ट शुरू करें",
      whatsappBtn: "WhatsApp चैट",
      instagramBtn: "Instagram DM",
      formEyebrow: "जल्दी संपर्क",
      formHeading: "एक छोटा मैसेज भेजें",
      nameLabel: "आपका नाम",
      namePlaceholder: "जैसे: प्रिया शर्मा",
      emailLabel: "ईमेल पता",
      emailPlaceholder: "you@example.com",
      messageLabel: "प्रोजेक्ट की जानकारी",
      messagePlaceholder:
        "आपको किस तरह की वेबसाइट चाहिए? (बिज़नेस, शादी का कार्ड, लैंडिंग पेज, पोर्टफोलियो...)",
      submitBtn: "मैसेज भेजें",
      submittingBtn: "भेजा जा रहा है...",
      formHelper: "सीधे और प्राइवेट रूप से यहाँ भेजा जाएगा:",
      quickSuccessTitle: "मैसेज मिल गया!",
      quickSuccessText:
        "संपर्क करने के लिए धन्यवाद। मैं आपका मैसेज पढ़कर 24 घंटे के अंदर जवाब दूंगी।",
      quickSendAnother: "एक और मैसेज भेजें",
      quickFullFormHint: "पूरी प्रोजेक्ट डिटेल भेजनी है?",
      quickNotConfigured:
        "ईमेल सर्विस अभी सेटअप हो रही है — तब तक कृपया WhatsApp या hello.muskanwebstudio@gmail.com पर मैसेज करें।",
      quickErrorGeneric:
        "अभी मैसेज भेजा नहीं जा सका। कृपया दोबारा कोशिश करें या WhatsApp पर बात करें।",
      quickErrorNetwork: "इंटरनेट कनेक्शन चेक करके दोबारा कोशिश करें।",
      emailWord: "ईमेल",
      rowNotes: {
        whatsapp: "सबसे तेज़ जवाब के लिए WhatsApp करें।",
        email: "पूरी जानकारी भेजने के लिए सबसे अच्छा।",
        instagram: "छोटे सवाल और अपडेट्स के लिए DM करें।",
        linkedin: "प्रोफेशनल रूप से जुड़ें।",
      },
    },
    footer: {
      badge: "फ्रीलांस प्रोजेक्ट्स के लिए उपलब्ध",
      ctaStart: "आइए कुछ खास",
      ctaAccent: "बनाते हैं।",
      description:
        "बिज़नेस, ब्रांड्स और खास मौकों के लिए मॉडर्न और रिस्पॉन्सिव वेबसाइट्स — साफ स्ट्रक्चर और अच्छे डिज़ाइन के साथ।",
      navHeading: "नेविगेशन",
      connectHeading: "जुड़ें",
      tagline: "ध्यान से डिज़ाइन किया गया। मकसद से बनाया गया।",
      positioning: "वेबसाइट डिज़ाइन और फ्रंटएंड डेवलपमेंट",
      backToTop: "ऊपर जाएं",
    },
    notFound: {
      badge: "त्रुटि 404 · पेज नहीं मिला",
      titleStart: "लगता है यह पेज",
      titleAccent: "नहीं मिला।",
      description:
        "जो लिंक आपने खोला है वह गलत हो सकता है या हट चुका है। चलिए वापस पोर्टफोलियो पर चलते हैं।",
      backHomeBtn: "होम पर जाएं",
      viewCaseStudyBtn: "लाइव केस स्टडी देखें",
      jumpLabel: "या सीधे यहां जाएं",
    },
  },

  mr: {
    skipToContent: "मुख्य भागाकडे जा",
    swipeHint: "पुढे स्वाइप करा →",
    nav: {
      about: "माझ्याबद्दल",
      services: "सेवा",
      work: "माझे काम",
      experience: "अनुभव",
      skills: "कौशल्ये",
      contact: "संपर्क",
      letsTalk: "बोला",
      languageLabel: "भाषा",
      toggleThemeDark: "डार्क मोड सुरू करा",
      toggleThemeLight: "लाइट मोड सुरू करा",
    },
    hero: {
      greeting: "माझ्या वेबसाइटवर तुमचे स्वागत आहे",
      iam: "मी आहे",
      roles: ["वेब डिझायनर", "फ्रंटएंड डेव्हलपर", "एआय-असिस्टेड बिल्डर"],
      status: "नवीन प्रोजेक्ट्ससाठी उपलब्ध",
      positioning: "वेबसाइट डिझाइन आणि फ्रंटएंड डेव्हलपमेंट",
      intro:
        "मी छोटे व्यवसाय, ब्रँड्स आणि खास प्रसंगांसाठी (जसे लग्न) स्वच्छ, आधुनिक आणि मोबाइल-फ्रेंडली वेबसाइट बनवते — जेणेकरून तुमची ओळख ऑनलाइन सुंदर दिसेल.",
      exploreWork: "माझे काम पहा",
      getInTouch: "संपर्क करा",
      marqueeItems: [
        "वेबसाइट डिझाइन",
        "मोबाइल-फ्रेंडली लेआउट्स",
        "नेक्स्ट.जेएस",
        "लग्न आणि इव्हेंट वेबसाइट्स",
        "लँडिंग पेजेस",
        "एआय-असिस्टेड वर्कफ्लो",
        "पर्सनल पोर्टफोलियो",
        "फ्रंटएंड डेव्हलपमेंट",
      ],
    },
    about: {
      eyebrow: "माझ्याबद्दल",
      titleStart: "मी कोण आहे आणि",
      titleAccent: "कसे काम करते",
      studioBadge: "Muskan Web Studio · मुस्कान गोंड निर्मित",
      leadPrefix: "नमस्कार, मी मुस्कान —",
      leadMiddle: "ची क्रिएटर.",
      p1: "मला वेबसाइट डिझाइन आणि फ्रंटएंड डेव्हलपमेंटची खूप आवड आहे. मी तुमची कल्पना स्वच्छ, आधुनिक आणि प्रत्येक स्क्रीनवर छान दिसणाऱ्या वेबसाइटमध्ये बदलते.",
      p2: "मी व्यवसाय, पर्सनल ब्रँड आणि लग्न/कार्यक्रमांसाठी वेबसाइट बनवते — जिथे सोपी मांडणी आणि प्रत्येक बारकाव्यावर लक्ष दिले जाते.",
      p3: "माझी पद्धत सोपी आहे: सर्जनशीलता, सतत शिकत राहणे आणि आधुनिक वेब तंत्रज्ञानाचा योग्य वापर.",
      roleLabel: "भूमिका",
      roleValue: "वेब डिझायनर आणि डेव्हलपर",
      designedForLabel: "कोणासाठी",
      designedForValue: "व्यवसाय, ब्रँड्स आणि इव्हेंट्स",
      backgroundLabel: "पार्श्वभूमी",
      backgroundValue:
        "पदवी शिक्षण सुरू · Avhad Enterprises मध्ये वेबसाइट डिझाइन आणि एआय-असिस्टेड डेव्हलपमेंट इंटर्नशिप",
      highlights: [
        {
          title: "स्वच्छ आणि सोपे डिझाइन",
          detail: "कोणत्याही गोंधळाशिवाय प्रत्येक विभाग लगेच समजणारी मांडणी.",
        },
        {
          title: "प्रत्येक स्क्रीनवर छान",
          detail: "मोबाइल, टॅबलेट आणि लॅपटॉप — तिन्हीवर सुंदर आणि वाचनीय.",
        },
        {
          title: "प्रामाणिक काम",
          detail: "सतत शिकत स्वच्छ आणि विश्वासार्ह वेबसाइट बनवण्यावर भर.",
        },
      ],
    },
    services: {
      eyebrow: "माझ्या सेवा",
      titleStart: "मी तुमच्यासाठी कोणत्या",
      titleAccent: "वेबसाइट बनवू शकते",
      subtitle:
        "व्यवसाय, ब्रँड्स आणि खास क्षणांसाठी स्वच्छ व विश्वासार्ह वेबसाइट डिझाइन सेवा.",
      idealForLabel: "कोणासाठी योग्य",
      items: [
        {
          title: "व्यवसाय वेबसाइट्स",
          description:
            "छोटे व्यवसाय, दुकान, फर्निचर ब्रँड्स आणि सेवा देणाऱ्यांसाठी आधुनिक वेबसाइट — ज्यामुळे ग्राहकांचा विश्वास वाढतो.",
          idealFor: "छोटे आणि स्थानिक व्यवसाय",
        },
        {
          title: "लग्न आणि इव्हेंट वेबसाइट्स",
          description:
            "लग्न आणि खास समारंभांसाठी सुंदर डिजिटल पत्रिका वेबसाइट — जिथे तारीख, ठिकाण, फोटो आणि RSVP एकाच लिंकमध्ये मिळतात.",
          idealFor: "कपल्स आणि इव्हेंट प्लॅनर्स",
        },
        {
          title: "लँडिंग पेज आणि पोर्टफोलियो",
          description:
            "तुमची सेवा, लॉन्च किंवा पर्सनल ब्रँड स्पष्टपणे दाखवण्यासाठी आकर्षक लँडिंग पेज आणि पोर्टफोलियो वेबसाइट.",
          idealFor: "क्रिएटर्स आणि पर्सनल ब्रँड्स",
        },
      ],
    },
    work: {
      eyebrow: "माझा प्रोजेक्ट",
      titleStart: "लाइव्ह वेबसाइट",
      titleAccent: "शोकेस",
      subtitleSingle:
        "माझा पूर्ण झालेला मुख्य प्रोजेक्ट — खऱ्या स्क्रीनशॉट्स, सुंदर मांडणी आणि लाइव्ह लिंकसह.",
      subtitleMulti:
        "व्यवसाय, ब्रँड्स आणि खास प्रसंगांसाठी बनवलेल्या वेबसाइट्सचा संग्रह.",
      featuredBadge: "मुख्य प्रोजेक्ट",
      viewLive: "लाइव्ह वेबसाइट पहा",
      viewCaseStudy: "सविस्तर माहिती पहा",
      overviewLabel: "प्रोजेक्टबद्दल",
      categoryLabel: "कॅटेगरी",
      projectTypeLabel: "प्रोजेक्ट प्रकार",
      technologyLabel: "तंत्रज्ञान",
      openLiveDemo: "लाइव्ह डेमो उघडा",
      requestSimilar: "अशी वेबसाइट बनवा",
      featuresLabel: "मुख्य वैशिष्ट्ये",
      expandLabel: "मोठे पहा",
      prevLabel: "मागील",
      nextLabel: "पुढील",
      backToWork: "सर्व कामांकडे परत जा",
      detail: {
        techStackLabel: "टेक्नोलॉजी स्टॅक",
        keyFeaturesLabel: "मुख्य वैशिष्ट्ये",
        ctaEyebrow: "नवीन प्रोजेक्ट सुरू करा",
        ctaTitlePrefix: "तुम्हाला",
        ctaTitleSuffix: "सारखी वेबसाइट हवी आहे का?",
        ctaText:
          "तुमच्या व्यवसाय, ब्रँड किंवा कार्यक्रमाबद्दल सांगा — आपण तुमची कल्पना ऑनलाइन सुंदरपणे साकारूया.",
        sendEmailBtn: "ईमेल पाठवा",
        contactOptionsBtn: "संपर्क पर्याय",
        moreWorkLabel: "इतर काम",
        viewLabel: "पहा",
      },
    },
    projects: {
      "driphunter-web": {
        category: "ई-कॉमर्स वेबसाइट",
        projectType: "रिस्पॉन्सिव्ह वेब स्टोरफ्रंट",
        shortDescription:
          "एक आधुनिक स्ट्रीटवेअर ई-कॉमर्स वेबसाइट — 3D हीरो बॅनर, डेली डील्स काउंटडाउन, कॅटलॉग फिल्टर्स, प्रॉडक्ट पेज, विशलिस्ट, बॅग आणि पूर्ण मोबाइल रिस्पॉन्सिव्ह डिझाइनसह.",
        description:
          "DripHunter ही एक प्रीमियम स्ट्रीटवेअर ई-कॉमर्स फ्रंटएंड वेबसाइट आहे. यात मल्टी-स्लाइड हीरो बॅनर, सर्च बार, कॅटेगरी मार्की, डेली डील्स काउंटडाउन, फिल्टर कॅटलॉग, प्रॉडक्ट डिटेल पेज आणि सहज मोबाइल शॉपिंग अनुभव आहे.",
        features: [
          {
            title: "आधुनिक स्टोरफ्रंट आणि हीरो बॅनर",
            detail:
              "3-स्लाइड हीरो बॅनर, लोकेशन सिलेक्टर, विशलिस्ट, नोटिफिकेशन आणि लाइव्ह बॅग काउंटरसह.",
          },
          {
            title: "स्मार्ट सर्च आणि कॅटेगरी नेव्हिगेशन",
            detail:
              "व्हॉइस/इमेज सर्च आयकॉन असलेला सर्च बार, ड्रॉपडाउन मेनू आणि फिरणारी कॅटेगरी पट्टी.",
          },
          {
            title: "डेली डील्स आणि काउंटडाउन टाइमर",
            detail:
              "Deals of the Day लाइव्ह काउंटडाउन, ब्रँड स्पॉटलाइट आणि क्यूरेटेड शॉप-द-लुक सेक्शन.",
          },
          {
            title: "फिल्टर कॅटलॉग आणि सॉर्टिंग",
            detail:
              "ब्रँड, किंमत, साइझ, कलर आणि स्टॉक फिल्टरसह /shop कॅटलॉग पेज.",
          },
          {
            title: "सविस्तर प्रॉडक्ट पेज",
            detail:
              "मल्टी-इमेज गॅलरी, कलर ऑप्शन्स, साइझ पिकर, क्वांटिटी सिलेक्टर, Add to Bag आणि Express Checkout.",
          },
          {
            title: "पूर्ण मोबाइल रिस्पॉन्सिव्ह डिझाइन",
            detail:
              "मोबाइलवर कॉम्पॅक्ट हेडर, सहज स्वाइप आणि खाली 4-टॅब नेव्हिगेशन बार.",
          },
        ],
        screenshots: {
          hero: {
            label: "हीरो",
            title: "Drip Vault Sale हीरो आणि हेडर",
            caption:
              "सर्च बार, विशलिस्ट, बॅग काउंटर आणि 3-स्लाइड हीरो बॅनरसह आकर्षक होमपेज.",
          },
          deals: {
            label: "डील्स",
            title: "न्यू अरायव्हल्स आणि डेली डील्स",
            caption:
              "साइझ व कलर ऑप्शनसह प्रॉडक्ट कार्ड्स आणि लाइव्ह काउंटडाउन डील्स सेक्शन.",
          },
          product: {
            label: "प्रॉडक्ट",
            title: "प्रॉडक्ट डिटेल आणि चेकआउट",
            caption:
              "मल्टी-थंबनेल गॅलरी, कलर स्विच, साइझ पिकर, Add to Bag आणि Express Checkout.",
          },
          mobile: {
            label: "मोबाइल",
            title: "मोबाइल रिस्पॉन्सिव्ह व्ह्यू",
            caption:
              "फोनवर हॅम्बर्गर मेनू, बॅग बॅज, सर्च बार आणि खाली नेव्हिगेशन बार.",
          },
          footer: {
            label: "फूटर",
            title: "न्यूजलेटर आणि अ‍ॅनिमेटेड ट्रक फूटर",
            caption:
              "4-कॉलम फूटर, न्यूजलेटर फॉर्म, पेमेंट आयकॉन्स आणि डिलिव्हरी ट्रक अ‍ॅनिमेशन.",
          },
        },
      },
      "driphunter-app": {
        category: "ई-कॉमर्स मोबाइल अ‍ॅप",
        projectType: "मोबाइल-फर्स्ट वेब अ‍ॅप",
        shortDescription:
          "एक मोबाइल-फर्स्ट स्ट्रीटवेअर शॉपिंग अ‍ॅप UI — ऑनबोर्डिंग, कॅटेगरी डायरेक्टरी, ट्रेंडिंग सर्च, स्वाइप प्रॉडक्ट पेज, कार्ट आणि अकाउंट हबसह.",
        description:
          "DripHunter App हे एक लक्झरी मोबाइल-फर्स्ट ई-कॉमर्स वेब अ‍ॅप आहे, जे फोनवर एका हाताने सहज वापरण्यासाठी बनवले आहे. यात ऑनबोर्डिंग, 5-टॅब बॉटम नेव्हिगेशन, कॅटेगरी कार्ड्स, ट्रेंडिंग सर्च आणि अकाउंट सेक्शन समाविष्ट आहेत.",
        features: [
          {
            title: "स्प्लॅश आणि ऑनबोर्डिंग फ्लो",
            detail:
              "फुल-स्क्रीन व्हिज्युअल, 'Your Style. Your Drop.' स्वागत, Get Started आणि Skip ऑप्शन.",
          },
          {
            title: "5-टॅब बॉटम अ‍ॅप नेव्हिगेशन",
            detail:
              "Home, Categories, Search, Cart आणि Account मध्ये झटपट जाण्यासाठी फिक्स बार.",
          },
          {
            title: "ग्लासमॉर्फिक कॅटेगरी डायरेक्टरी",
            detail:
              "Sneakers, Apparel आणि Accessories चे आकर्षक कार्ड्स आणि ब्रँड फिल्टर चिप्स.",
          },
          {
            title: "सर्च आणि ट्रेंडिंग डिस्कव्हरी",
            detail:
              "व्हॉइस/कॅमेरा आयकॉनसह सर्च पेज आणि वन-टॅप ट्रेंडिंग कीवर्ड्स.",
          },
          {
            title: "अ‍ॅप-स्टाइल प्रॉडक्ट डिटेल पेज",
            detail:
              "स्वाइप फोटो गॅलरी, विशलिस्ट, रेटिंग, डिस्काउंट बॅज आणि खाली फिक्स Add to Cart / Buy Now बार.",
          },
          {
            title: "अकाउंट आणि सेटिंग्स हब",
            detail:
              "Orders, Wishlist, Alerts बॅज, Address आणि प्रोफाइल सेटिंग्स असलेले स्वच्छ स्क्रीन.",
          },
        ],
        screenshots: {
          showcase: {
            label: "ओव्हरव्ह्यू",
            title: "मोबाइल अ‍ॅप स्क्रीन शोकेस",
            caption:
              "तीन मुख्य स्क्रीन्स एकत्र: ऑनबोर्डिंग, कॅटेगरी डायरेक्टरी आणि प्रॉडक्ट डिटेल पेज.",
          },
          onboarding: {
            label: "ऑनबोर्डिंग",
            title: "वेलकम आणि ऑनबोर्डिंग स्क्रीन",
            caption:
              "स्वच्छ अक्षररचना, डार्क एडिटोरियल फोटो, Get Started आणि Skip बटणासह.",
          },
          categories: {
            label: "कॅटेगरी",
            title: "कॅटेगरी डायरेक्टरी",
            caption:
              "Sneakers, Apparel आणि Accessories चे क्रमांकित कार्ड्स आणि ब्रँड चिप्स.",
          },
          product: {
            label: "प्रॉडक्ट",
            title: "स्वाइप प्रॉडक्ट डिटेल आणि स्टिकी बार",
            caption:
              "मल्टी-फोटो गॅलरी, डिस्काउंट बॅज आणि खाली फिक्स Add to Cart / Buy Now बार.",
          },
          account: {
            label: "अकाउंट",
            title: "अकाउंट आणि प्रोफाइल हब",
            caption:
              "Sign In / Create Account, Orders, Wishlist, Alerts आणि प्रोफाइल सेटिंग्स.",
          },
        },
      },
      "sarvadnya-generator": {
        category: "व्यवसाय वेबसाइट",
        projectType: "इंडस्ट्रियल रेंटल वेबसाइट",
        shortDescription:
          "5–250 kVA सायलेंट जनरेटर रेंटल बिझनेस वेबसाइट — 4-सीन हीरो स्टोरी, भाषा निवड, फ्लीट कॅटलॉग फिल्टर, कोट कार्ट, WhatsApp संपर्क आणि मोबाइल रिस्पॉन्सिव्ह डिझाइनसह.",
        description:
          "Sarvadnya Generator नाशिक आणि महाराष्ट्रातील सायलेंट डीझेल जनरेटर रेंटल सेवेसाठी बनवलेली वेबसाइट आहे. यात लग्न, उत्सव, हॉस्पिटल आणि इंडस्ट्रियल साइट्ससाठी पॉवर सोल्यूशन्स, फिल्टर कॅटलॉग, तुलना तक्ता, FAQ आणि अ‍ॅनिमेटेड ट्रक फूटर आहे.",
        features: [
          {
            title: "4-सीन हीरो स्टोरी आणि फ्लोटिंग नेव्हबार",
            detail:
              "कथा-शैली हीरो बॅनर, भाषा निवड, कोट कार्ट आणि थेट कॉल/WhatsApp बटणे.",
          },
          {
            title: "पॉवर सोल्यूशन्स आणि ट्रस्ट कार्ड्स",
            detail:
              "लग्न, इव्हेंट्स आणि इंडस्ट्रीसाठी स्क्रॉल सॉल्यूशन कार्ड्स आणि डार्क अकॉर्डियन.",
          },
          {
            title: "फिल्टर जनरेटर कॅटलॉग",
            detail:
              "5–250 kVA क्षमता फिल्टर, Add to Quote आणि तुलना तक्त्यासह /generators पेज.",
          },
          {
            title: "3-पायरी प्रक्रिया आणि FAQ",
            detail:
              "गरजेपासून कोटेशनपर्यंतची सोपी प्रक्रिया आणि 4 प्रश्नांचे अकॉर्डियन.",
          },
          {
            title: "रिजनल कव्हरेज आणि सर्व्हिस एरिया",
            detail:
              "नाशिक/MIDC, उत्तर महाराष्ट्र आणि राज्यभरातील कव्हरेज विभाग.",
          },
          {
            title: "अ‍ॅनिमेटेड ट्रक फूटर",
            detail:
              "लिंक्स, न्यूजलेटर आणि चालणारा सायलेंट जनरेटर ट्रक अ‍ॅनिमेशन.",
          },
        ],
        screenshots: {
          hero: {
            label: "हीरो",
            title: "पॉवर रीस्टोरेशन हीरो",
            caption:
              "लग्नाच्या ठिकाणी नारंगी सायलेंट जनरेटर ट्रक, फ्लोटिंग नेव्हबार आणि कॉल/WhatsApp बटण.",
          },
          fleet: {
            label: "फ्लीट",
            title: "इंडस्ट्रियल जनरेटर फ्लीट पेज",
            caption:
              "5–250 kVA फिल्टर, कोट कार्ड्स आणि तुलना तक्त्यासह खास पेज.",
          },
          solutions: {
            label: "सोल्यूशन्स",
            title: "इव्हेंट आणि इंडस्ट्रियल सोल्यूशन्स",
            caption:
              "लग्न, उत्सव आणि इंडस्ट्रीसाठी योग्य पॉवर साइजिंग कार्ड्स.",
          },
          mobile: {
            label: "मोबाइल",
            title: "मोबाइल रिस्पॉन्सिव्ह व्ह्यू",
            caption:
              "फोनवर स्वच्छ हेडर, Book Now / Call Now आणि WhatsApp बटण.",
          },
          footer: {
            label: "फूटर",
            title: "लाइट्स आणि अ‍ॅनिमेटेड ट्रक फूटर",
            caption:
              "नाशिक संपर्क माहिती, न्यूजलेटर आणि चालणारा डिलिव्हरी ट्रक.",
          },
        },
      },
      "make-my-vid": {
        category: "क्रिएटिव्ह एजन्सी वेबसाइट",
        projectType: "इंटरअ‍ॅक्टिव्ह 3D पोर्टफोलियो",
        shortDescription:
          "एक आकर्षक 3D व्हिडिओ प्रोडक्शन स्टुडिओ वेबसाइट — फिरणारा 3D Sony α7 III कॅमेरा, 3D रुबिक्स क्यूब गॅलरी, 10-सेवा युनिव्हर्स, आय-ट्रॅकिंग FAQ आणि 3D फूटर मॅस्कॉटसह.",
        description:
          "Make My Vid ही क्रिएटिव्ह व्हिडिओ प्रोडक्शन आणि एडिटिंग स्टुडिओची वेबसाइट आहे. यात ब्लॅक आणि स्टोन थीम, निऑन लाइम हायलाइट्स, 3D Sony कॅमेरा, 3D रुबिक्स क्यूब, 10 सेवांची यादी, क्लायंट रिव्ह्यूज, आय-ट्रॅकिंग FAQ आणि अ‍ॅनिमेटेड 3D डॉग मॅस्कॉट आहे.",
        features: [
          {
            title: "इंटरअ‍ॅक्टिव्ह 3D Sony α7 III कॅमेरा",
            detail:
              "हीरोमध्ये WebGL 3D कॅमेरा जो युझर्स फिरवू शकतात, स्क्रीनवर लाइव्ह टेक्स्टसह.",
          },
          {
            title: "3D रुबिक्स क्यूब आणि प्रोजेक्ट संग्रह",
            detail:
              "फोटो टाइल्सचा 3D क्यूब आणि व्हिडिओ शोकेस कार्ड्ससह /projects पेज.",
          },
          {
            title: "10-सेवा क्रिएटिव्ह युनिव्हर्स",
            detail:
              "Corporate AV, रिमोट एडिटिंग, लाइव्ह टेलिकास्ट, ब्रँड कॅम्पेन आणि डायरेक्शन निवड.",
          },
          {
            title: "सेक्टर्स डेक आणि रिव्ह्यूज",
            detail:
              "कॉर्पोरेट, हेल्थकेअर, D2C आणि CSR प्रोजेक्ट्ससह क्लायंट रिव्ह्यू स्लाइडर.",
          },
          {
            title: "आय-ट्रॅकिंग FAQ पॅनेल",
            detail:
              "पिवळ्या डोळ्याच्या ग्राफिकसह उघडणारे युनिक FAQ अकॉर्डियन.",
          },
          {
            title: "अ‍ॅनिमेटेड 3D डॉग फूटर",
            detail:
              "स्वच्छ स्टोन फ्लोरवर उभा असलेला रिअल-टाइम 3D गोल्डन रिट्रीव्हर मॅस्कॉट.",
          },
        ],
        screenshots: {
          hero: {
            label: "3D कॅमेरा",
            title: "इंटरअ‍ॅक्टिव्ह 3D Sony α7 III हीरो",
            caption:
              "ड्रॅग करून फिरवणारा 3D कॅमेरा आणि LCD स्क्रीनवर लाइव्ह टेक्स्ट.",
          },
          cube: {
            label: "3D क्यूब",
            title: "3D रुबिक्स क्यूब गॅलरी",
            caption:
              "फोटो टाइल्सचा 3D क्यूब आणि मुख्य व्हिडिओ केस स्टडीज.",
          },
          services: {
            label: "सेवा",
            title: "क्रिएटिव्ह युनिव्हर्स सर्व्हिस स्विचर",
            caption:
              "10 व्हिडिओ प्रोडक्शन आणि एडिटिंग सेवांची इंटरअ‍ॅक्टिव्ह यादी.",
          },
          faq: {
            label: "FAQ",
            title: "आय-ट्रॅकिंग FAQ पॅनेल",
            caption:
              "डोळ्याचे ग्राफिक आणि डार्क अकॉर्डियनसह प्रश्नोत्तर विभाग.",
          },
          footer: {
            label: "3D फूटर",
            title: "अ‍ॅनिमेटेड 3D मॅस्कॉट फूटर",
            caption:
              "स्टुडिओ फ्लोरवर उभा 3D गोल्डन रिट्रीव्हर आणि स्वच्छ नेव्हिगेशन.",
          },
        },
      },
      "southern-serenade": {
        category: "लग्न आणि इव्हेंट पत्रिका",
        projectType: "मोबाइल-फर्स्ट डिजिटल पत्रिका",
        shortDescription:
          "एक राजेशाही साउथ इंडियन डिजिटल लग्न व इव्हेंट पत्रिका — वॅक्स-सील लिफाफा ओपनिंग, मोर व्हिडिओ हीरो, फुलांची टाइमलाइन, QR लोकेशन, RSVP आणि लाइव्ह काउंटडाउनसह.",
        description:
          "Southern Serenade ही बरगंडी, आयव्हरी आणि गोल्ड रंगसंगतीतील मोबाइल-फर्स्ट डिजिटल पत्रिका आहे. यात वॅक्स-सील लिफाफा, मोर व्हिडिओ हीरो, पोलरॉइड स्टोरी, QR कोडसह स्थळाची माहिती, वेळापत्रक, काउंटडाउन आणि RSVP फॉर्म आहे.",
        features: [
          {
            title: "वॅक्स-सील लिफाफा ओपनिंग आणि म्युझिक",
            detail:
              "नक्षीकाम केलेला लिफाफा ज्यावर Tap to Open दाबताच पत्रिका उघडते आणि म्युझिक कंट्रोल सुरू होतो.",
          },
          {
            title: "मोर व्हिडिओ हीरो आणि गुलाबाच्या पाकळ्या",
            detail:
              "मोर व्हिडिओ बॅकग्राउंड, तरंगणाऱ्या पाकळ्या, तारखेचे मेडल आणि स्मूथ स्क्रॉल बटण.",
          },
          {
            title: "कपल स्टोरी आणि शुभ निमंत्रण",
            detail:
              "पोलरॉइड फोटो कार्ड्स, फुलांची कमान आणि पारंपरिक कलशासह सुंदर निमंत्रण संदेश.",
          },
          {
            title: "स्थळ कार्ड, QR कोड आणि Google Maps",
            detail:
              "स्कॅन करण्यायोग्य QR कोड आणि एका क्लिकवर Google Maps रस्ता दाखवणारे बटण.",
          },
          {
            title: "फुलांची टाइमलाइन आणि काउंटडाउन",
            detail:
              "हळद, लग्न आणि रिसेप्शनच्या वेळेसह सेकंदा-सेकंदाला चालणारा लाइव्ह काउंटडाउन.",
          },
          {
            title: "स्वान-डोर इंटरअ‍ॅक्टिव्ह RSVP",
            detail:
              "अ‍ॅनिमेटेड दरवाजे, उपस्थिती टॉगल, पाहुण्यांची संख्या स्टेपर आणि कार्यक्रम निवड बॉक्स.",
          },
        ],
        screenshots: {
          showcase: {
            label: "ओव्हरव्ह्यू",
            title: "डिजिटल पत्रिका शोकेस",
            caption:
              "तीन खास स्क्रीन्स एकत्र: वॅक्स-सील लिफाफा, मोर व्हिडिओ हीरो आणि QR स्थळ कार्ड.",
          },
          envelope: {
            label: "लिफाफा",
            title: "वॅक्स-सील ओपनिंग गेट",
            caption:
              "कमळ वॅक्स-सील आणि मोती लटकन असलेला लिफाफा, Tap to Open बटणासह.",
          },
          venue: {
            label: "ठिकाण",
            title: "कमळ कमान आणि QR लोकेशन कार्ड",
            caption:
              "मोर आणि कमळासह लाइव्ह QR कोड आणि Google Maps डायरेक्शन बटण.",
          },
          schedule: {
            label: "वेळापत्रक",
            title: "फुलांची इव्हेंट टाइमलाइन",
            caption:
              "हळद, लग्न आणि रिसेप्शनची वेळ दाखवणारी आकर्षक टाइमलाइन.",
          },
          rsvp: {
            label: "RSVP",
            title: "इंटरअ‍ॅक्टिव्ह RSVP फॉर्म",
            caption:
              "पाहुण्यांच्या उपस्थितीची नोंद, संख्या स्टेपर आणि कार्यक्रम निवड.",
          },
        },
      },
      "forever-together": {
        category: "लग्न आणि इव्हेंट वेबसाइट",
        projectType: "पर्सनल पोर्टफोलियो प्रोजेक्ट",
        shortDescription:
          "एक सुंदर डिजिटल लग्नपत्रिका वेबसाइट — ज्यामध्ये जोडप्याची गोष्ट, कार्यक्रम, फोटो गॅलरी, स्थळाची माहिती आणि RSVP सर्व एकाच ठिकाणी मिळते.",
        description:
          "Forever Together ही एक आकर्षक डिजिटल लग्नपत्रिका वेबसाइट आहे. यात जोडप्याची गोष्ट, सर्व कार्यक्रम, गॅलरी, स्थळाचा नकाशा आणि RSVP फॉर्म स्वच्छ व मोबाइल-फ्रेंडली मांडणीत एकत्र दिला आहे.",
        note: "हा माझा पूर्ण झालेला मुख्य प्रोजेक्ट आहे. खोटे प्रोजेक्ट्स जोडण्याऐवजी, हा लाइव्ह वेबसाइटच्या खऱ्या स्क्रीनशॉट्ससह सविस्तर दाखवला आहे.",
        features: [
          {
            title: "लग्नपत्रिका होमपेज",
            detail:
              "लाल गुलाब, झुंबर आणि सोन्यासारख्या दरवाजांसह आकर्षक ओपनिंग हीरो सेक्शन — जो पाहताच खास अनुभव देतो.",
          },
          {
            title: "जोडप्याची ओळख आणि स्क्रॉल जर्नी",
            detail:
              "हळद, मेहंदी, संगीत, लग्न आणि रिसेप्शन — प्रत्येक सोहळा सुंदर स्क्रॉल स्टोरी आणि Add to Calendar लिंकसह.",
          },
          {
            title: "लग्नाचे कार्यक्रम आणि वेळापत्रक",
            detail:
              "तीन आकर्षक कार्ड्समध्ये सेरेमनी, कॉकटेल आणि डिनरची वेळ व ठिकाणाची माहिती दिली आहे.",
          },
          {
            title: "गॅलरी आणि काउंटडाउन",
            detail:
              "गुलाबाच्या फ्रेममध्ये लाइव्ह काउंटडाउन घड्याळ आणि प्री-वेडिंग आठवणी दाखवणारा खास विभाग.",
          },
          {
            title: "स्थळाची माहिती आणि ड्रेस कोड",
            detail:
              "प्रत्येक कार्यक्रमासाठी थेट Google Maps लिंक आणि पाहुण्यांसाठी कलर पॅलेट व ड्रेस कोड मार्गदर्शन.",
          },
          {
            title: "इंटरअ‍ॅक्टिव्ह RSVP फॉर्म",
            detail:
              "येण्याची नोंद, पाहुण्यांची संख्या, जेवणाची माहिती आणि शुभेच्छा संदेश लिहिण्यासाठी सोपा फॉर्म.",
          },
        ],
        screenshots: {
          journey: {
            label: "प्रवास",
            title: "आकर्षक वेडिंग जर्नी",
            caption:
              "स्क्रॉल करताना उलगडणारी गोष्ट, जी पाहुण्यांना प्रत्येक कार्यक्रमापर्यंत घेऊन जाते.",
          },
          hero: {
            label: "होम",
            title: "पॅलेस एन्ट्रन्स हीरो",
            caption:
              "लाल गुलाब आणि सोन्यासारख्या डिझाइनचे दरवाजे जे पाहुण्यांचे देखणे स्वागत करतात.",
          },
          events: {
            label: "कार्यक्रम",
            title: "लग्नाचे वेळापत्रक",
            caption:
              "तीन कार्ड्समध्ये सेरेमनी, कॉकटेल आणि रिसेप्शनची वेळ व Google Maps लोकेशन लिंक.",
          },
          gallery: {
            label: "गॅलरी",
            title: "काउंटडाउन आणि आठवणी",
            caption:
              "लाइव्ह काउंटडाउन घड्याळासोबत प्री-वेडिंग फोटो आठवणी पाहण्यासाठी खास गॅलरी.",
          },
          rsvp: {
            label: "RSVP",
            title: "सीट राखीव करा फॉर्म",
            caption:
              "उपस्थिती नोंद, पाहुण्यांची संख्या, जेवणाची पसंद आणि शुभेच्छांसाठी सोपा RSVP फॉर्म.",
          },
        },
      },
    },
    experience: {
      eyebrow: "माझा प्रवास",
      titleStart: "शिक्षण आणि",
      titleAccent: "अनुभव",
      subtitle: "माझे शिक्षण, इंटर्नशिप आणि फ्रीलान्स सुरुवातीची प्रामाणिक माहिती.",
      items: [
        {
          role: "स्वतंत्र वेब डिझायनर आणि डेव्हलपर",
          organization: "Muskan Web Studio",
          period: "सुरू आहे",
          location: "रिमोट · भारत",
          description:
            "छोटे व्यवसाय, ब्रँड्स आणि खास प्रसंगांसाठी आधुनिक टूल्स आणि AI-असिस्टेड वर्कफ्लो वापरून स्वच्छ वेबसाइट बनवत आहे.",
        },
        {
          role: "वेबसाइट डिझाइन आणि AI-असिस्टेड डेव्हलपमेंट इंटर्न",
          organization: "Avhad Enterprises",
          period: "इंटर्नशिप",
          description:
            "वेबसाइट डिझाइन, रिस्पॉन्सिव्ह लेआउट्स आणि Next.js सह AI-असिस्टेड फ्रंटएंड प्रोजेक्ट्सवर काम केले.",
        },
        {
          role: "पदवीचे शिक्षण (Graduation)",
          organization: "अंडरग्रेजुएट शिक्षण",
          period: "सुरू आहे",
          location: "भारत",
          description:
            "सध्या पदवीचे शिक्षण घेत असतानाच वेबसाइट डिझाइन आणि फ्रंटएंड प्रोजेक्ट्सवर सराव करत आहे.",
        },
      ],
    },
    skills: {
      eyebrow: "कौशल्ये आणि टूल्स",
      titleStart: "वेबसाइट बनवण्यासाठी",
      titleAccent: "माझी टूल्स",
      subtitle:
        "खऱ्या प्रोजेक्ट्समध्ये वापरलेली टूल्स आणि कौशल्ये — कोणत्याही खोट्या टक्केवारीशिवाय.",
      centerTitle: "मुस्कान",
      centerSubtitle: "वेब स्टुडिओ",
      selectedTool: "निवडलेले टूल",
      clickNodeHint: "हायलाइट करण्यासाठी कोणत्याही टूलवर क्लिक करा",
      itemLabels: {
        HTML: "एचटीएमएल",
        CSS: "सीएसएस",
        JavaScript: "जावास्क्रिप्ट",
        "Next.js": "नेक्स्ट.जेएस",
        TypeScript: "टाइपस्क्रिप्ट",
        "Tailwind CSS": "टेलविंड सीएसएस",
        Git: "गिट",
        GitHub: "गिटहब",
        "VS Code": "व्हीएस कोड",
        "Responsive Web Design": "रिस्पॉन्सिव्ह डिझाइन",
        "Layout & Typography": "लेआउट आणि टाइपोग्राफी",
        "UI Implementation": "यूआय इम्प्लीमेंटेशन",
        "AI-assisted workflow": "एआय-असिस्टेड वर्कफ्लो",
      },
      categories: [
        {
          category: "फ्रंटएंड डेव्हलपमेंट",
          description: "स्टॅटिक आणि इंटरअ‍ॅक्टिव्ह वेबसाइट्समध्ये सराव केलेली मूळ कौशल्ये.",
        },
        {
          category: "फ्रेमवर्क आणि तंत्रज्ञान",
          description: "वेगवान आणि सुबक रिस्पॉन्सिव्ह वेबसाइटसाठी आधुनिक टेक स्टॅक.",
        },
        {
          category: "डेव्हलपमेंट टूल्स",
          description:
            "कोड मॅनेजमेंट आणि दैनंदिन कामाची टूल्स. एआयचा वापर काम अधिक वेगवान आणि चांगले करण्यासाठी केला जातो — मूळ कौशल्यांच्या बदल्यात नाही.",
        },
        {
          category: "डिझाइन आणि रिस्पॉन्सिव्ह कौशल्ये",
          description: "सुंदर अक्षररचना, स्पष्ट मांडणी आणि प्रत्येक स्क्रीनसाठी योग्य रचना.",
        },
      ],
    },
    process: {
      eyebrow: "कामाची पद्धत",
      titleStart: "फक्त तीन सोप्या",
      titleAccent: "पायऱ्या",
      stepPrefix: "पायरी",
      steps: [
        {
          title: "समजून घेणे",
          description: "तुमची गरज, व्यवसायाचे उद्दिष्ट आणि वेबसाइटमध्ये काय हवे ते शांतपणे समजून घेणे.",
        },
        {
          title: "डिझाइन आणि डेव्हलप",
          description: "स्वच्छ डिझाइन तयार करून मोबाइल-फ्रेंडली वेबसाइट बनवणे.",
        },
        {
          title: "तपासणी आणि सुपूर्द",
          description: "वेबसाइट एकत्र तपासणे, आवश्यक बदल करणे आणि अंतिम लिंक देणे.",
        },
      ],
    },
    faq: {
      eyebrow: "सामान्य प्रश्न",
      titleStart: "वारंवार विचारले जाणारे",
      titleAccent: "प्रश्न",
      subtitle: "संपर्क करण्यापूर्वी महत्त्वाच्या गोष्टींची सरळ आणि सोपी उत्तरे.",
      items: [
        {
          question: "वेबसाइट बनवायला किती वेळ लागतो?",
          answer:
            "बहुतेक वन-पेज बिझनेस वेबसाइट, लँडिंग पेज किंवा डिजिटल लग्नपत्रिका ५ ते १० दिवसांत पूर्ण होतात (सर्व माहिती आणि फोटो मिळाल्यानंतर). मोठ्या वेबसाइटला थोडा अधिक वेळ लागू शकतो.",
        },
        {
          question: "सुरुवात करण्यासाठी मला काय पाठवावे लागेल?",
          answer:
            "फक्त तुमच्या ब्रँड किंवा कार्यक्रमाचे नाव, वेबसाइटवर दाखवायची थोडी माहिती, उपलब्ध फोटो किंवा लोगो आणि संपर्क तपशील पाठवा. बाकी मांडणी आपण एकत्र ठरवू.",
        },
        {
          question: "माझी वेबसाइट मोबाइलवर पण छान दिसेल का?",
          answer:
            "होय नक्की! प्रत्येक वेबसाइट मोबाइल, टॅबलेट आणि लॅपटॉपवर तपासून बनवली जाते जेणेकरून सगळ्यांना चांगला अनुभव मिळेल.",
        },
        {
          question: "डिझाइन पाहिल्यावर काही बदल सांगता येतील का?",
          answer:
            "नक्कीच. अंतिम लिंक देण्यापूर्वी आपण ड्राफ्ट वेबसाइट एकत्र पाहतो आणि तुम्ही मजकूर, फोटो, रंग किंवा जागेबद्दल हवे ते बदल सांगू शकता.",
        },
        {
          question:
            "तुम्ही लॉगिन, डेटाबेस किंवा पेमेंटसारखे बॅकएंड फीचर्स पण बनवता का?",
          answer:
            "मी मुख्यतः वेबसाइट डिझाइन आणि फ्रंटएंड डेव्हलपमेंट करते. जर तुमच्या प्रोजेक्टला लॉगिन, डेटाबेस किंवा पेमेंटसारख्या बॅकएंड सुविधांची गरज असेल, तर मी बॅकएंड डेव्हलपरसोबत समन्वय साधून ते पूर्ण करून देऊ शकते.",
        },
      ],
    },
    contact: {
      eyebrow: "संपर्क करा",
      titleStart: "तुमचा वेबसाइट",
      titleAccent: "प्रोजेक्ट सुरू करा",
      subtitle:
        "एखादी वेबसाइट कल्पना किंवा काम आहे का? WhatsApp, Instagram DM किंवा ईमेलवर मेसेज करा — आपण बोलूया.",
      availableBadge: "नवीन प्रोजेक्ट्ससाठी उपलब्ध",
      panelHeading: "तुमची कल्पना ऑनलाइन आणायला तयार आहात?",
      panelText:
        "थेट WhatsApp, Instagram DM किंवा ईमेलवर बोला. कोणतीही औपचारिकता नाही — फक्त तुमच्या वेबसाइटबद्दल एक सोपी चर्चा.",
      startProjectBtn: "तुमचा प्रोजेक्ट सुरू करा",
      whatsappBtn: "WhatsApp चॅट",
      instagramBtn: "Instagram DM",
      formEyebrow: "त्वरित संपर्क",
      formHeading: "एक छोटा मेसेज पाठवा",
      nameLabel: "तुमचे नाव",
      namePlaceholder: "उदा. प्रिया शर्मा",
      emailLabel: "ईमेल पत्ता",
      emailPlaceholder: "you@example.com",
      messageLabel: "प्रोजेक्टची माहिती",
      messagePlaceholder:
        "तुम्हाला कोणत्या प्रकारची वेबसाइट हवी आहे? (व्यवसाय, लग्नपत्रिका, लँडिंग पेज, पोर्टफोलियो...)",
      submitBtn: "मेसेज पाठवा",
      submittingBtn: "पाठवत आहे...",
      formHelper: "थेट आणि खाजगीपणे येथे पाठवले जाईल:",
      quickSuccessTitle: "मेसेज मिळाला!",
      quickSuccessText:
        "संपर्क केल्याबद्दल धन्यवाद. मी तुमचा मेसेज पाहून २४ तासांच्या आत उत्तर देईन.",
      quickSendAnother: "आणखी एक मेसेज पाठवा",
      quickFullFormHint: "सविस्तर प्रोजेक्ट माहिती द्यायची आहे?",
      quickNotConfigured:
        "ईमेल सेवा सध्या सेटअप होत आहे — तोपर्यंत कृपया WhatsApp किंवा hello.muskanwebstudio@gmail.com वर मेसेज करा.",
      quickErrorGeneric:
        "सध्या मेसेज पाठवता आला नाही. कृपया पुन्हा प्रयत्न करा किंवा WhatsApp वर बोला.",
      quickErrorNetwork: "इंटरनेट कनेक्शन तपासून पुन्हा प्रयत्न करा.",
      emailWord: "ईमेल",
      rowNotes: {
        whatsapp: "सर्वात जलद उत्तरासाठी WhatsApp करा.",
        email: "सविस्तर माहितीसाठी सर्वोत्तम पर्याय.",
        instagram: "छोट्या प्रश्नांसाठी आणि अपडेट्ससाठी DM करा.",
        linkedin: "प्रोफेशनल ओळखीसाठी जोडून घ्या.",
      },
    },
    footer: {
      badge: "फ्रीलान्स प्रोजेक्ट्ससाठी उपलब्ध",
      ctaStart: "चला काहीतरी खास",
      ctaAccent: "बनवूया.",
      description:
        "व्यवसाय, ब्रँड्स आणि खास क्षणांसाठी आधुनिक व रिस्पॉन्सिव्ह वेबसाइट्स — स्वच्छ रचना आणि विचारपूर्वक डिझाइनसह.",
      navHeading: "नेव्हिगेशन",
      connectHeading: "संपर्क साधा",
      tagline: "काळजीपूर्वक डिझाइन केलेले. उद्देशाने तयार केलेले.",
      positioning: "वेबसाइट डिझाइन आणि फ्रंटएंड डेव्हलपमेंट",
      backToTop: "वर जा",
    },
    notFound: {
      badge: "त्रुटी 404 · पेज सापडले नाही",
      titleStart: "हे पेज सध्या",
      titleAccent: "सापडले नाही.",
      description:
        "तुम्ही उघडलेली लिंक चुकीची असू शकते किंवा काढून टाकली आहे. चला पुन्हा पोर्टफोलियोवर जाऊया.",
      backHomeBtn: "होमवर परत जा",
      viewCaseStudyBtn: "लाइव्ह केस स्टडी पहा",
      jumpLabel: "किंवा थेट येथे जा",
    },
  },
};
