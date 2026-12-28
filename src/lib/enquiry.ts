import {
  budgetIds,
  countryCodes,
  featureIds,
  pagesByWebsiteType,
  timelineIds,
  websiteTypeIds,
  type BudgetId,
  type FeatureId,
  type TimelineId,
  type WebsiteTypeId,
} from "@/data/enquiry";

export type EnquiryPayload = {
  mode?: "full" | "quick";
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  brandName?: string;
  websiteType: WebsiteTypeId | "";
  selectedPages: string[];
  otherPagesText?: string;
  additionalFeatures: FeatureId[];
  otherFeatureText?: string;
  budget?: BudgetId | "";
  timeline?: TimelineId | "";
  referenceUrl?: string;
  projectDescription: string;
  /** Hidden spam trap — must stay empty */
  websiteHp?: string;
  /** Timestamp (ms) when form rendered — detects instant bots */
  formLoadedAt?: number;
};

export type ValidatedEnquiry = {
  mode: "full" | "quick";
  fullName: string;
  email: string;
  countryCode: string;
  phoneDigits: string;
  formattedPhone: string;
  brandName: string;
  websiteType: WebsiteTypeId;
  selectedPages: string[];
  otherPagesText: string;
  additionalFeatures: FeatureId[];
  otherFeatureText: string;
  budget: BudgetId | "";
  timeline: TimelineId | "";
  referenceUrl: string;
  projectDescription: string;
};

export type ValidationErrorKey =
  | "fullNameRequired"
  | "emailInvalid"
  | "phoneInvalidIndia"
  | "phoneInvalidGeneral"
  | "websiteTypeRequired"
  | "pagesRequired"
  | "otherPagesRequired"
  | "referenceUrlInvalid"
  | "descriptionRequired"
  | "descriptionTooShort";

export type EnquiryValidationErrors = Partial<
  Record<keyof EnquiryPayload, ValidationErrorKey>
>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function normalizePhoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function normalizeReferenceUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "";

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    if (!parsed.hostname.includes(".")) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function validateStep1(
  data: Pick<EnquiryPayload, "fullName" | "email" | "countryCode" | "phone">
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};
  const fullName = cleanText(data.fullName, 100);
  const email = cleanText(data.email, 180);
  const phoneDigits = normalizePhoneDigits(cleanText(data.phone, 24));
  const country =
    countryCodes.find((c) => c.code === data.countryCode) ?? countryCodes[0];

  if (fullName.length < 2) {
    errors.fullName = "fullNameRequired";
  }

  if (!EMAIL_RE.test(email)) {
    errors.email = "emailInvalid";
  }

  if (country.code === "+91") {
    if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
      errors.phone = "phoneInvalidIndia";
    }
  } else if (
    phoneDigits.length < country.minDigits ||
    phoneDigits.length > country.maxDigits
  ) {
    errors.phone = "phoneInvalidGeneral";
  }

  return errors;
}

export function validateStep2(
  data: Pick<
    EnquiryPayload,
    "websiteType" | "selectedPages" | "otherPagesText"
  >
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  if (!data.websiteType || !websiteTypeIds.includes(data.websiteType)) {
    errors.websiteType = "websiteTypeRequired";
    return errors;
  }

  const otherPagesText = cleanText(data.otherPagesText, 500);
  const pages = Array.isArray(data.selectedPages) ? data.selectedPages : [];

  if (data.websiteType === "other") {
    if (otherPagesText.length < 3) {
      errors.otherPagesText = "otherPagesRequired";
    }
  } else {
    if (pages.length === 0) {
      errors.selectedPages = "pagesRequired";
    } else if (pages.includes("other") && otherPagesText.length < 2) {
      errors.otherPagesText = "otherPagesRequired";
    }
  }

  return errors;
}

export function validateStep3(
  data: Pick<EnquiryPayload, "referenceUrl" | "projectDescription">
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};
  const rawUrl = cleanText(data.referenceUrl, 300);
  const description = cleanText(data.projectDescription, 3000);

  if (rawUrl && normalizeReferenceUrl(rawUrl) === null) {
    errors.referenceUrl = "referenceUrlInvalid";
  }

  if (!description) {
    errors.projectDescription = "descriptionRequired";
  } else if (description.length < 15) {
    errors.projectDescription = "descriptionTooShort";
  }

  return errors;
}

export function validateQuickEnquiry(input: unknown):
  | { valid: true; data: ValidatedEnquiry }
  | { valid: false; errors: EnquiryValidationErrors } {
  if (!input || typeof input !== "object") {
    return {
      valid: false,
      errors: {
        fullName: "fullNameRequired",
        email: "emailInvalid",
        projectDescription: "descriptionRequired",
      },
    };
  }

  const raw = input as Partial<EnquiryPayload>;
  const errors: EnquiryValidationErrors = {};
  const fullName = cleanText(raw.fullName, 100);
  const email = cleanText(raw.email, 180);
  const projectDescription = cleanText(raw.projectDescription, 3000);

  if (fullName.length < 2) errors.fullName = "fullNameRequired";
  if (!EMAIL_RE.test(email)) errors.email = "emailInvalid";
  if (!projectDescription) {
    errors.projectDescription = "descriptionRequired";
  } else if (projectDescription.length < 5) {
    errors.projectDescription = "descriptionTooShort";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      mode: "quick",
      fullName,
      email: email.toLowerCase(),
      countryCode: "+91",
      phoneDigits: "",
      formattedPhone: "Not provided (quick form)",
      brandName: "",
      websiteType: "other",
      selectedPages: [],
      otherPagesText: "",
      additionalFeatures: [],
      otherFeatureText: "",
      budget: "",
      timeline: "",
      referenceUrl: "",
      projectDescription,
    },
  };
}

export function validateFullEnquiry(input: unknown):
  | { valid: true; data: ValidatedEnquiry }
  | { valid: false; errors: EnquiryValidationErrors } {
  if (!input || typeof input !== "object") {
    return {
      valid: false,
      errors: {
        fullName: "fullNameRequired",
        email: "emailInvalid",
        phone: "phoneInvalidIndia",
        websiteType: "websiteTypeRequired",
        projectDescription: "descriptionRequired",
      },
    };
  }

  const raw = input as Partial<EnquiryPayload>;
  const country =
    countryCodes.find((c) => c.code === raw.countryCode) ?? countryCodes[0];

  const errors: EnquiryValidationErrors = {
    ...validateStep1({
      fullName: raw.fullName ?? "",
      email: raw.email ?? "",
      countryCode: country.code,
      phone: raw.phone ?? "",
    }),
    ...validateStep2({
      websiteType: raw.websiteType ?? "",
      selectedPages: Array.isArray(raw.selectedPages) ? raw.selectedPages : [],
      otherPagesText: raw.otherPagesText ?? "",
    }),
    ...validateStep3({
      referenceUrl: raw.referenceUrl ?? "",
      projectDescription: raw.projectDescription ?? "",
    }),
  };

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const websiteType = raw.websiteType as WebsiteTypeId;
  const allowedPages =
    websiteType === "other"
      ? ["other"]
      : [...pagesByWebsiteType[websiteType], "other"];

  const selectedPages = Array.isArray(raw.selectedPages)
    ? Array.from(
        new Set(
          raw.selectedPages.filter(
            (page): page is string =>
              typeof page === "string" && allowedPages.includes(page)
          )
        )
      )
    : [];

  const additionalFeatures = Array.isArray(raw.additionalFeatures)
    ? Array.from(
        new Set(
          raw.additionalFeatures.filter((id): id is FeatureId =>
            featureIds.includes(id as FeatureId)
          )
        )
      )
    : [];

  const phoneDigits = normalizePhoneDigits(cleanText(raw.phone, 24));
  const budget =
    raw.budget && budgetIds.includes(raw.budget as BudgetId)
      ? (raw.budget as BudgetId)
      : "";
  const timeline =
    raw.timeline && timelineIds.includes(raw.timeline as TimelineId)
      ? (raw.timeline as TimelineId)
      : "";
  const referenceUrl =
    normalizeReferenceUrl(cleanText(raw.referenceUrl, 300)) ?? "";

  return {
    valid: true,
    data: {
      mode: "full",
      fullName: cleanText(raw.fullName, 100),
      email: cleanText(raw.email, 180).toLowerCase(),
      countryCode: country.code,
      phoneDigits,
      formattedPhone: `${country.code} ${phoneDigits}`,
      brandName: cleanText(raw.brandName, 120),
      websiteType,
      selectedPages,
      otherPagesText: cleanText(raw.otherPagesText, 500),
      additionalFeatures,
      otherFeatureText: cleanText(raw.otherFeatureText, 300),
      budget,
      timeline,
      referenceUrl,
      projectDescription: cleanText(raw.projectDescription, 3000),
    },
  };
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
