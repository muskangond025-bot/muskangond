import type { Language } from "@/data/translations";

export type WebsiteTypeId =
  | "business"
  | "wedding"
  | "portfolio"
  | "landing"
  | "other";

export type FeatureId =
  | "whatsapp"
  | "enquiry-form"
  | "gallery"
  | "maps"
  | "animations"
  | "blog"
  | "online-booking"
  | "online-payment"
  | "other";

export type BudgetId =
  | "below-5k"
  | "5k-10k"
  | "10k-20k"
  | "20k-plus"
  | "not-decided";

export type TimelineId = "1-week" | "1-2-weeks" | "2-4-weeks" | "flexible";

export type CountryCodeOption = {
  code: string;
  country: string;
  iso: string;
  minDigits: number;
  maxDigits: number;
};

export const countryCodes: CountryCodeOption[] = [
  { code: "+91", country: "India", iso: "IN", minDigits: 10, maxDigits: 10 },
  { code: "+1", country: "US / Canada", iso: "US", minDigits: 10, maxDigits: 10 },
  { code: "+44", country: "United Kingdom", iso: "GB", minDigits: 10, maxDigits: 11 },
  { code: "+971", country: "UAE", iso: "AE", minDigits: 9, maxDigits: 9 },
  { code: "+61", country: "Australia", iso: "AU", minDigits: 9, maxDigits: 9 },
  { code: "+65", country: "Singapore", iso: "SG", minDigits: 8, maxDigits: 8 },
  { code: "+49", country: "Germany", iso: "DE", minDigits: 10, maxDigits: 11 },
  { code: "+33", country: "France", iso: "FR", minDigits: 9, maxDigits: 9 },
];

export const websiteTypeIds: WebsiteTypeId[] = [
  "business",
  "wedding",
  "portfolio",
  "landing",
  "other",
];

/** Dynamic page options rendered per selected website type */
export const pagesByWebsiteType: Record<Exclude<WebsiteTypeId, "other">, string[]> = {
  business: [
    "home",
    "about",
    "services",
    "products",
    "gallery",
    "testimonials",
    "contact",
  ],
  wedding: ["home", "our-story", "events", "gallery", "venue", "rsvp"],
  portfolio: ["home", "about", "skills", "projects", "services", "contact"],
  landing: ["hero", "features", "benefits", "testimonials", "contact"],
};

export const featureIds: FeatureId[] = [
  "whatsapp",
  "enquiry-form",
  "gallery",
  "maps",
  "animations",
  "blog",
  "online-booking",
  "online-payment",
  "other",
];

/** Features that typically need backend/third-party setup (honest note shown) */
export const backendFeatureIds: FeatureId[] = [
  "blog",
  "online-booking",
  "online-payment",
];

export const budgetIds: BudgetId[] = [
  "below-5k",
  "5k-10k",
  "10k-20k",
  "20k-plus",
  "not-decided",
];

export const timelineIds: TimelineId[] = [
  "1-week",
  "1-2-weeks",
  "2-4-weeks",
  "flexible",
];

export const EN_ENQUIRY_LABELS = {
  websiteTypes: {
    business: "Business Website",
    wedding: "Wedding & Event Website",
    portfolio: "Portfolio Website",
    landing: "Landing Page",
    other: "Other",
  } as Record<WebsiteTypeId, string>,
  pages: {
    home: "Home",
    about: "About",
    services: "Services",
    products: "Products",
    gallery: "Gallery",
    testimonials: "Testimonials",
    contact: "Contact",
    "our-story": "Our Story",
    events: "Events",
    venue: "Venue",
    rsvp: "RSVP",
    skills: "Skills",
    projects: "Projects",
    hero: "Hero",
    features: "Features",
    benefits: "Benefits",
    other: "Other Page",
  } as Record<string, string>,
  features: {
    whatsapp: "WhatsApp Contact",
    "enquiry-form": "Enquiry Form",
    gallery: "Image Gallery",
    maps: "Google Maps",
    animations: "Animations",
    blog: "Blog",
    "online-booking": "Online Booking",
    "online-payment": "Online Payment",
    other: "Other",
  } as Record<FeatureId, string>,
  budgets: {
    "below-5k": "Below ₹5,000",
    "5k-10k": "₹5,000–₹10,000",
    "10k-20k": "₹10,000–₹20,000",
    "20k-plus": "₹20,000+",
    "not-decided": "Not Decided Yet",
  } as Record<BudgetId, string>,
  timelines: {
    "1-week": "Within 1 Week",
    "1-2-weeks": "1–2 Weeks",
    "2-4-weeks": "2–4 Weeks",
    flexible: "Flexible",
  } as Record<TimelineId, string>,
};

export type EnquiryCopy = {
  backToHome: string;
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  subtitle: string;
  privacyNote: string;
  stepOf: string;
  steps: {
    title: string;
    short: string;
  }[];
  requiredHint: string;
  optionalTag: string;
  // Section A
  sectionATitle: string;
  sectionASubtitle: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  brandNameLabel: string;
  brandNamePlaceholder: string;
  // Section B
  sectionBTitle: string;
  sectionBSubtitle: string;
  websiteTypeLabel: string;
  pagesLabel: string;
  pagesHint: string;
  otherPagesLabel: string;
  otherPagesPlaceholder: string;
  featuresLabel: string;
  featuresHint: string;
  backendNote: string;
  backendBadge: string;
  otherFeatureLabel: string;
  otherFeaturePlaceholder: string;
  // Section C
  sectionCTitle: string;
  sectionCSubtitle: string;
  budgetLabel: string;
  timelineLabel: string;
  referenceUrlLabel: string;
  referenceUrlPlaceholder: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  summaryTitle: string;
  summaryNotProvided: string;
  // Actions
  nextBtn: string;
  prevBtn: string;
  submitBtn: string;
  submittingBtn: string;
  // States
  errorTitle: string;
  genericError: string;
  networkError: string;
  notConfiguredError: string;
  rateLimitError: string;
  // Success
  successBadge: string;
  successTitle: string;
  successText: string;
  successRefLabel: string;
  successReplyNote: string;
  successHomeBtn: string;
  successWhatsappBtn: string;
  successNewBtn: string;
  // Labels
  websiteTypes: Record<WebsiteTypeId, string>;
  pages: Record<string, string>;
  features: Record<FeatureId, string>;
  budgets: Record<BudgetId, string>;
  timelines: Record<TimelineId, string>;
  validation: {
    fullNameRequired: string;
    emailInvalid: string;
    phoneInvalidIndia: string;
    phoneInvalidGeneral: string;
    websiteTypeRequired: string;
    pagesRequired: string;
    otherPagesRequired: string;
    referenceUrlInvalid: string;
    descriptionRequired: string;
    descriptionTooShort: string;
  };
};

export const enquiryCopy: Record<Language, EnquiryCopy> = {
  en: {
    backToHome: "Back to Portfolio",
    eyebrow: "Project Enquiry",
    titleStart: "Start Your",
    titleAccent: "Project",
    subtitle:
      "Share your website idea and requirements below. Your details stay completely private and come straight to my inbox.",
    privacyNote:
      "Your email and phone number are strictly private and never displayed publicly.",
    stepOf: "Step",
    steps: [
      { title: "Your Contact Details", short: "Contact" },
      { title: "Website Requirements", short: "Requirements" },
      { title: "Project Planning", short: "Planning" },
    ],
    requiredHint: "Required field",
    optionalTag: "Optional",
    sectionATitle: "Your Contact Details",
    sectionASubtitle: "So I know who is reaching out and how to reply to you.",
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "e.g. Priya Sharma",
    emailLabel: "Email Address",
    emailPlaceholder: "you@example.com",
    phoneLabel: "Contact Number",
    phonePlaceholder: "98765 43210",
    brandNameLabel: "Business / Brand Name",
    brandNamePlaceholder: "e.g. Sharma Furniture or Wedding of Priya & Raj",
    sectionBTitle: "Your Website Requirements",
    sectionBSubtitle:
      "Choose your website type and I will show matching page options automatically.",
    websiteTypeLabel: "Website Type",
    pagesLabel: "Required Website Pages",
    pagesHint: "Select one or more pages (or add a custom page).",
    otherPagesLabel: "Describe Required / Custom Pages",
    otherPagesPlaceholder: "e.g. Menu page, FAQ, Pricing table, Blog...",
    featuresLabel: "Additional Features",
    featuresHint: "Pick any extras you'd like to discuss.",
    backendNote:
      "I specialize in design & frontend development. Features marked 'Partner Setup' (like booking, payments, or CMS blogs) can be discussed with a backend developer collaboration.",
    backendBadge: "Partner Setup",
    otherFeatureLabel: "Other Feature Details",
    otherFeaturePlaceholder: "e.g. Multi-language support, dark mode, brochure PDF...",
    sectionCTitle: "Project Planning",
    sectionCSubtitle:
      "Share your rough budget, preferred timeline, and a quick overview of your idea.",
    budgetLabel: "Estimated Budget",
    timelineLabel: "Expected Timeline",
    referenceUrlLabel: "Reference Website URL",
    referenceUrlPlaceholder: "https://example.com",
    descriptionLabel: "Project Description",
    descriptionPlaceholder:
      "Tell me about your business or event, what you want visitors to do, and any specific sections or style you have in mind...",
    summaryTitle: "Quick Summary",
    summaryNotProvided: "Not specified",
    nextBtn: "Continue",
    prevBtn: "Back",
    submitBtn: "Send Project Enquiry",
    submittingBtn: "Sending Enquiry...",
    errorTitle: "Couldn't send your enquiry",
    genericError:
      "Something went wrong while sending your enquiry. Please try again or reach out on WhatsApp.",
    networkError:
      "Network error — please check your internet connection and try again.",
    notConfiguredError:
      "The enquiry email service is not configured yet. Please reach out directly on WhatsApp or email hello.muskanwebstudio@gmail.com.",
    rateLimitError:
      "Too many submissions right now. Please wait a few minutes and try again.",
    successBadge: "Enquiry Received",
    successTitle: "Thank you for sharing your project!",
    successText:
      "Your website requirements have been sent straight to my inbox. I'll review everything and reply to you personally.",
    successRefLabel: "Reference ID",
    successReplyNote: "I usually respond within 24 hours on email or WhatsApp.",
    successHomeBtn: "Back to Portfolio",
    successWhatsappBtn: "Message on WhatsApp",
    successNewBtn: "Send Another Enquiry",
    websiteTypes: EN_ENQUIRY_LABELS.websiteTypes,
    pages: EN_ENQUIRY_LABELS.pages,
    features: EN_ENQUIRY_LABELS.features,
    budgets: EN_ENQUIRY_LABELS.budgets,
    timelines: EN_ENQUIRY_LABELS.timelines,
    validation: {
      fullNameRequired: "Please enter your full name (at least 2 characters).",
      emailInvalid: "Please enter a valid email address.",
      phoneInvalidIndia:
        "Please enter a valid 10-digit Indian mobile number (starting with 6–9).",
      phoneInvalidGeneral: "Please enter a valid contact number for the selected country code.",
      websiteTypeRequired: "Please choose a website type.",
      pagesRequired: "Please select at least one page you need.",
      otherPagesRequired: "Please describe the custom page(s) you need.",
      referenceUrlInvalid: "Please enter a valid website URL (e.g. https://example.com).",
      descriptionRequired: "Please describe your project idea.",
      descriptionTooShort: "Please add at least 15 characters so I understand your project.",
    },
  },
  hi: {
    backToHome: "पोर्टफोलियो पर वापस जाएं",
    eyebrow: "प्रोजेक्ट पूछताछ",
    titleStart: "अपना प्रोजेक्ट",
    titleAccent: "शुरू करें",
    subtitle:
      "अपनी वेबसाइट का आइडिया और ज़रूरतें नीचे बताएं। आपकी जानकारी पूरी तरह प्राइवेट रहेगी और सीधे मेरे ईमेल इनबॉक्स में आएगी।",
    privacyNote: "आपका ईमेल और फोन नंबर पूरी तरह प्राइवेट है — वेबसाइट पर कहीं सार्वजनिक नहीं दिखता।",
    stepOf: "स्टेप",
    steps: [
      { title: "आपकी संपर्क जानकारी", short: "संपर्क" },
      { title: "वेबसाइट की ज़रूरतें", short: "ज़रूरतें" },
      { title: "प्रोजेक्ट प्लानिंग", short: "प्लानिंग" },
    ],
    requiredHint: "ज़रूरी फ़ील्ड",
    optionalTag: "वैकल्पिक",
    sectionATitle: "आपकी संपर्क जानकारी",
    sectionASubtitle: "ताकि मैं समझ सकूं कि आप कौन हैं और आपसे कैसे संपर्क करना है।",
    fullNameLabel: "पूरा नाम",
    fullNamePlaceholder: "जैसे: प्रिया शर्मा",
    emailLabel: "ईमेल पता",
    emailPlaceholder: "you@example.com",
    phoneLabel: "संपर्क नंबर",
    phonePlaceholder: "98765 43210",
    brandNameLabel: "बिज़नेस / ब्रांड का नाम",
    brandNamePlaceholder: "जैसे: शर्मा फर्नीचर या प्रिया और राज की शादी",
    sectionBTitle: "आपकी वेबसाइट की ज़रूरतें",
    sectionBSubtitle: "वेबसाइट टाइप चुनें — उसके हिसाब से पेज के ऑप्शन अपने आप दिख जाएंगे।",
    websiteTypeLabel: "वेबसाइट का प्रकार",
    pagesLabel: "ज़रूरी वेबसाइट पेज",
    pagesHint: "एक या ज़्यादा पेज चुनें (या कस्टम पेज जोड़ें)।",
    otherPagesLabel: "कस्टम / अन्य पेज बताएं",
    otherPagesPlaceholder: "जैसे: मेनू पेज, FAQ, प्राइसिंग, ब्लॉग...",
    featuresLabel: "अतिरिक्त फीचर्स",
    featuresHint: "अगर कोई एक्स्ट्रा फीचर चाहिए तो चुन सकते हैं।",
    backendNote:
      "मैं मुख्य रूप से डिज़ाइन और फ्रंटएंड डेवलपमेंट करती हूँ। 'पार्टनर सेटअप' वाले फीचर्स (बुकिंग, पेमेंट, ब्लॉग) बैकएंड डेवलपर के साथ मिलकर पूरे किए जा सकते हैं।",
    backendBadge: "पार्टनर सेटअप",
    otherFeatureLabel: "अन्य फीचर लिखें",
    otherFeaturePlaceholder: "जैसे: मल्टी-लैंग्वेज, डार्क मोड, ब्रोशर PDF...",
    sectionCTitle: "प्रोजेक्ट प्लानिंग",
    sectionCSubtitle: "अपना अनुमानित बजट, समय और आइडिया की थोड़ी जानकारी लिखें।",
    budgetLabel: "अनुमानित बजट",
    timelineLabel: "कब तक चाहिए",
    referenceUrlLabel: "पसंद की वेबसाइट का लिंक",
    referenceUrlPlaceholder: "https://example.com",
    descriptionLabel: "प्रोजेक्ट की जानकारी",
    descriptionPlaceholder:
      "अपने बिज़नेस या इवेंट के बारे में बताएं — वेबसाइट पर क्या दिखाना है और कोई खास डिज़ाइन पसंद हो तो लिखें...",
    summaryTitle: "सारांश",
    summaryNotProvided: "नहीं बताया गया",
    nextBtn: "आगे बढ़ें",
    prevBtn: "पीछे जाएं",
    submitBtn: "प्रोजेक्ट डिटेल भेजें",
    submittingBtn: "भेजा जा रहा है...",
    errorTitle: "मैसेज भेजा नहीं जा सका",
    genericError:
      "कुछ तकनीकी दिक्कत आ गई। कृपया दोबारा कोशिश करें या सीधे WhatsApp पर संपर्क करें।",
    networkError: "इंटरनेट कनेक्शन चेक करके दोबारा कोशिश करें।",
    notConfiguredError:
      "अभी ईमेल सर्विस सेटअप नहीं है। कृपया WhatsApp या hello.muskanwebstudio@gmail.com पर संपर्क करें।",
    rateLimitError: "बहुत ज़्यादा रिक्वेस्ट आई हैं। कृपया कुछ मिनट बाद फिर कोशिश करें।",
    successBadge: "मैसेज मिल गया",
    successTitle: "अपना प्रोजेक्ट शेयर करने के लिए धन्यवाद!",
    successText:
      "आपकी वेबसाइट की जानकारी सीधे मेरे इनबॉक्स में पहुँच गई है। मैं इसे देखकर आपसे जल्द ही संपर्क करूंगी।",
    successRefLabel: "रेफरेंस आईडी",
    successReplyNote: "मैं आमतौर पर 24 घंटे के अंदर ईमेल या WhatsApp पर जवाब देती हूँ।",
    successHomeBtn: "पोर्टफोलियो पर वापस जाएं",
    successWhatsappBtn: "WhatsApp पर बात करें",
    successNewBtn: "एक और पूछताछ भेजें",
    websiteTypes: {
      business: "बिज़नेस वेबसाइट",
      wedding: "वेडिंग और इवेंट वेबसाइट",
      portfolio: "पोर्टफोलियो वेबसाइट",
      landing: "लैंडिंग पेज",
      other: "अन्य",
    },
    pages: {
      home: "होम",
      about: "हमारे बारे में",
      services: "सेवाएं",
      products: "प्रोडक्ट्स",
      gallery: "गैलरी",
      testimonials: "रिव्यूज़",
      contact: "संपर्क",
      "our-story": "हमारी कहानी",
      events: "कार्यक्रम",
      venue: "वेन्यू",
      rsvp: "RSVP",
      skills: "स्किल्स",
      projects: "प्रोजेक्ट्स",
      hero: "हीरो सेक्शन",
      features: "फीचर्स",
      benefits: "फायदे",
      other: "अन्य पेज",
    },
    features: {
      whatsapp: "WhatsApp कॉन्टैक्ट",
      "enquiry-form": "इन्क्वायरी फॉर्म",
      gallery: "इमेज गैलरी",
      maps: "Google Maps",
      animations: "एनीमेशन",
      blog: "ब्लॉग",
      "online-booking": "ऑनलाइन बुकिंग",
      "online-payment": "ऑनलाइन पेमेंट",
      other: "अन्य",
    },
    budgets: {
      "below-5k": "₹5,000 से कम",
      "5k-10k": "₹5,000–₹10,000",
      "10k-20k": "₹10,000–₹20,000",
      "20k-plus": "₹20,000+",
      "not-decided": "अभी तय नहीं है",
    },
    timelines: {
      "1-week": "1 हफ्ते के अंदर",
      "1-2-weeks": "1–2 हफ्ते",
      "2-4-weeks": "2–4 हफ्ते",
      flexible: "कोई जल्दी नहीं / फ्लैक्सिबल",
    },
    validation: {
      fullNameRequired: "कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।",
      emailInvalid: "कृपया सही ईमेल पता लिखें।",
      phoneInvalidIndia: "कृपया सही 10 अंकों का भारतीय मोबाइल नंबर लिखें (6–9 से शुरू)।",
      phoneInvalidGeneral: "कृपया चुने गए कंट्री कोड के अनुसार सही नंबर लिखें।",
      websiteTypeRequired: "कृपया वेबसाइट का प्रकार चुनें।",
      pagesRequired: "कृपया कम से कम एक पेज चुनें।",
      otherPagesRequired: "कृपया बताएं कि आपको कौन-से कस्टम पेज चाहिए।",
      referenceUrlInvalid: "कृपया सही वेबसाइट लिंक लिखें (जैसे https://example.com)।",
      descriptionRequired: "कृपया अपने प्रोजेक्ट के बारे में लिखें।",
      descriptionTooShort: "कृपया कम से कम 15 अक्षर लिखें ताकि मैं आपकी ज़रूरत समझ सकूं।",
    },
  },
  mr: {
    backToHome: "पोर्टफोलियोवर परत जा",
    eyebrow: "प्रोजेक्ट चौकशी",
    titleStart: "तुमचा प्रोजेक्ट",
    titleAccent: "सुरू करा",
    subtitle:
      "तुमच्या वेबसाइटची कल्पना आणि गरजा खाली लिहा. तुमची माहिती पूर्णपणे खाजगी राहील आणि थेट माझ्या ईमेल इनबॉक्समध्ये येईल.",
    privacyNote: "तुमचा ईमेल आणि फोन नंबर पूर्णपणे खाजगी आहे — कुठेही सार्वजनिक दिसत नाही.",
    stepOf: "पायरी",
    steps: [
      { title: "तुमची संपर्क माहिती", short: "संपर्क" },
      { title: "वेबसाइटच्या गरजा", short: "गरजा" },
      { title: "प्रोजेक्ट नियोजन", short: "नियोजन" },
    ],
    requiredHint: "आवश्यक माहिती",
    optionalTag: "ऐच्छिक",
    sectionATitle: "तुमची संपर्क माहिती",
    sectionASubtitle: "जेणेकरून मी तुम्हाला योग्य प्रकारे प्रतिसाद देऊ शकेन.",
    fullNameLabel: "पूर्ण नाव",
    fullNamePlaceholder: "उदा. प्रिया शर्मा",
    emailLabel: "ईमेल पत्ता",
    emailPlaceholder: "you@example.com",
    phoneLabel: "संपर्क नंबर",
    phonePlaceholder: "98765 43210",
    brandNameLabel: "व्यवसाय / ब्रँडचे नाव",
    brandNamePlaceholder: "उदा. शर्मा फर्निचर किंवा प्रिया आणि राज यांचे लग्न",
    sectionBTitle: "तुमच्या वेबसाइटच्या गरजा",
    sectionBSubtitle: "वेबसाइटचा प्रकार निवडा — त्यानुसार पेजेसचे पर्याय आपोआप दिसतील.",
    websiteTypeLabel: "वेबसाइटचा प्रकार",
    pagesLabel: "आवश्यक वेबसाइट पेजेस",
    pagesHint: "एक किंवा अधिक पेजेस निवडा (किंवा इतर पेज लिहा).",
    otherPagesLabel: "इतर / कस्टम पेजेस सांगा",
    otherPagesPlaceholder: "उदा. मेनू पेज, FAQ, प्राइसिंग, ब्लॉग...",
    featuresLabel: "अतिरिक्त वैशिष्ट्ये",
    featuresHint: "हवी असलेली एक्स्ट्रा वैशिष्ट्ये निवडा.",
    backendNote:
      "मी मुख्यतः डिझाइन आणि फ्रंटएंड डेव्हलपमेंट करते. 'पार्टनर सेटअप' असलेली वैशिष्ट्ये (बुकिंग, पेमेंट, ब्लॉग) बॅकएंड डेव्हलपरच्या मदतीने पूर्ण केली जाऊ शकतात.",
    backendBadge: "पार्टनर सेटअप",
    otherFeatureLabel: "इतर वैशिष्ट्यांची माहिती",
    otherFeaturePlaceholder: "उदा. मल्टी-लँग्वेज, डार्क मोड, ब्रोशर PDF...",
    sectionCTitle: "प्रोजेक्ट नियोजन",
    sectionCSubtitle: "तुमचे अंदाजे बजेट, वेळ आणि कल्पनेची थोडक्यात माहिती द्या.",
    budgetLabel: "अंदाजे बजेट",
    timelineLabel: "अपेक्षित वेळ",
    referenceUrlLabel: "आवडलेल्या वेबसाइटची लिंक",
    referenceUrlPlaceholder: "https://example.com",
    descriptionLabel: "प्रोजेक्टची माहिती",
    descriptionPlaceholder:
      "तुमच्या व्यवसाय किंवा कार्यक्रमाबद्दल सांगा — वेबसाइटवर काय दाखवायचे आणि कोणती स्टाइल आवडेल ते लिहा...",
    summaryTitle: "सारांश",
    summaryNotProvided: "सांगितलेले नाही",
    nextBtn: "पुढे जा",
    prevBtn: "मागे जा",
    submitBtn: "प्रोजेक्ट माहिती पाठवा",
    submittingBtn: "पाठवत आहे...",
    errorTitle: "माहिती पाठवता आली नाही",
    genericError:
      "काही तांत्रिक अडचण आली. कृपया पुन्हा प्रयत्न करा किंवा WhatsApp वर मेसेज करा.",
    networkError: "इंटरनेट कनेक्शन तपासून पुन्हा प्रयत्न करा.",
    notConfiguredError:
      "ईमेल सेवा सध्या सेटअप केलेली नाही. कृपया WhatsApp किंवा hello.muskanwebstudio@gmail.com वर संपर्क करा.",
    rateLimitError: "खूप जास्त विनंत्या आल्या आहेत. कृपया थोड्या वेळाने प्रयत्न करा.",
    successBadge: "माहिती मिळाली",
    successTitle: "तुमचा प्रोजेक्ट शेअर केल्याबद्दल धन्यवाद!",
    successText:
      "तुमच्या वेबसाइटची माहिती थेट माझ्या इनबॉक्समध्ये पोहोचली आहे. मी ती पाहून लवकरच संपर्क करेन.",
    successRefLabel: "रेफरन्स आयडी",
    successReplyNote: "मी साधारणपणे २४ तासांच्या आत ईमेल किंवा WhatsApp वर उत्तर देते.",
    successHomeBtn: "पोर्टफोलियोवर परत जा",
    successWhatsappBtn: "WhatsApp वर बोला",
    successNewBtn: "आणखी एक चौकशी पाठवा",
    websiteTypes: {
      business: "व्यवसाय वेबसाइट",
      wedding: "लग्न आणि इव्हेंट वेबसाइट",
      portfolio: "पोर्टफोलियो वेबसाइट",
      landing: "लँडिंग पेज",
      other: "इतर",
    },
    pages: {
      home: "होम",
      about: "आमच्याबद्दल",
      services: "सेवा",
      products: "प्रॉडक्ट्स",
      gallery: "गॅलरी",
      testimonials: "अभिप्राय",
      contact: "संपर्क",
      "our-story": "आमची गोष्ट",
      events: "कार्यक्रम",
      venue: "ठिकाण",
      rsvp: "RSVP",
      skills: "कौशल्ये",
      projects: "प्रोजेक्ट्स",
      hero: "हीरो विभाग",
      features: "वैशिष्ट्ये",
      benefits: "फायदे",
      other: "इतर पेज",
    },
    features: {
      whatsapp: "WhatsApp संपर्क",
      "enquiry-form": "चौकशी फॉर्म",
      gallery: "इमेज गॅलरी",
      maps: "Google Maps",
      animations: "अ‍ॅनिमेशन",
      blog: "ब्लॉग",
      "online-booking": "ऑनलाइन बुकिंग",
      "online-payment": "ऑनलाइन पेमेंट",
      other: "इतर",
    },
    budgets: {
      "below-5k": "₹5,000 पेक्षा कमी",
      "5k-10k": "₹5,000–₹10,000",
      "10k-20k": "₹10,000–₹20,000",
      "20k-plus": "₹20,000+",
      "not-decided": "अजून ठरलेले नाही",
    },
    timelines: {
      "1-week": "1 आठवड्यात",
      "1-2-weeks": "1–2 आठवडे",
      "2-4-weeks": "2–4 आठवडे",
      flexible: "वेळेची लवचिकता",
    },
    validation: {
      fullNameRequired: "कृपया तुमचे पूर्ण नाव लिहा (किमान 2 अक्षरे).",
      emailInvalid: "कृपया योग्य ईमेल पत्ता लिहा.",
      phoneInvalidIndia: "कृपया योग्य 10 अंकी भारतीय मोबाइल नंबर लिहा (6–9 ने सुरू).",
      phoneInvalidGeneral: "कृपया निवडलेल्या कंट्री कोडनुसार योग्य नंबर लिहा.",
      websiteTypeRequired: "कृपया वेबसाइटचा प्रकार निवडा.",
      pagesRequired: "कृपया किमान एक पेज निवडा.",
      otherPagesRequired: "कृपया कोणते कस्टम पेज हवे आहे ते लिहा.",
      referenceUrlInvalid: "कृपया योग्य वेबसाइट लिंक लिहा (उदा. https://example.com).",
      descriptionRequired: "कृपया तुमच्या प्रोजेक्टबद्दल लिहा.",
      descriptionTooShort: "कृपया किमान 15 अक्षरे लिहा जेणेकरून तुमची गरज स्पष्ट होईल.",
    },
  },
};
