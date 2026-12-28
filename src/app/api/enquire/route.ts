import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { EN_ENQUIRY_LABELS } from "@/data/enquiry";
import {
  validateFullEnquiry,
  validateQuickEnquiry,
  type EnquiryPayload,
  type ValidatedEnquiry,
} from "@/lib/enquiry";

const MAX_BODY_BYTES = 25_000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 min
const MAX_REQUESTS_PER_IP = 6;
const DUPLICATE_WINDOW_MS = 90 * 1000; // 90 sec
const MIN_HUMAN_SUBMIT_MS = 1800;

const ipBuckets = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  if (process.env.NODE_ENV === "development") return false;
  const hits = (ipBuckets.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );
  ipBuckets.set(ip, hits);
  return hits.length >= MAX_REQUESTS_PER_IP;
}

function recordValidatedSubmission(ip: string, now: number): void {
  if (process.env.NODE_ENV === "development") return;
  const hits = (ipBuckets.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );
  hits.push(now);
  ipBuckets.set(ip, hits);
}

function buildFingerprint(data: ValidatedEnquiry): string {
  return createHash("sha256")
    .update(
      `${data.email}|${data.websiteType}|${data.projectDescription.slice(0, 200)}`
    )
    .digest("hex");
}

function isDuplicate(fingerprint: string, now: number): boolean {
  if (process.env.NODE_ENV === "development") return false;
  for (const [key, timestamp] of recentFingerprints.entries()) {
    if (now - timestamp > DUPLICATE_WINDOW_MS) {
      recentFingerprints.delete(key);
    }
  }
  const previous = recentFingerprints.get(fingerprint);
  if (previous && now - previous < DUPLICATE_WINDOW_MS) {
    return true;
  }
  recentFingerprints.set(fingerprint, now);
  return false;
}

function formatIstTimestamp(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function buildWeb3FormsFields(
  data: ValidatedEnquiry,
  referenceId: string,
  submittedAt: string
) {
  const isQuick = data.mode === "quick";
  const websiteTypeLabel = isQuick
    ? "Quick Contact Message"
    : EN_ENQUIRY_LABELS.websiteTypes[data.websiteType];

  const pagesList = isQuick
    ? "N/A (quick form)"
    : data.websiteType === "other"
      ? data.otherPagesText
      : data.selectedPages
          .map((page) =>
            page === "other" && data.otherPagesText
              ? `Other (${data.otherPagesText})`
              : (EN_ENQUIRY_LABELS.pages[page] ?? page)
          )
          .join(", ");

  const featuresList =
    data.additionalFeatures.length > 0
      ? data.additionalFeatures
          .map((id) =>
            id === "other" && data.otherFeatureText
              ? `Other (${data.otherFeatureText})`
              : EN_ENQUIRY_LABELS.features[id]
          )
          .join(", ")
      : "None selected";

  const budgetLabel = data.budget
    ? EN_ENQUIRY_LABELS.budgets[data.budget]
    : "Not specified";
  const timelineLabel = data.timeline
    ? EN_ENQUIRY_LABELS.timelines[data.timeline]
    : "Not specified";

  const baseFields: Record<string, string> = {
    subject: `New Enquiry: ${data.fullName} (${websiteTypeLabel}) [${referenceId}]`,
    from_name: "Muskan Gond Portfolio",
    replyto: data.email,
    name: data.fullName,
    email: data.email,
    "Reference ID": referenceId,
    "Submitted On": `${submittedAt} (IST)`,
    "Inbox Destination":
      process.env.ENQUIRY_TO_EMAIL || "hello.muskanwebstudio@gmail.com",
  };

  if (isQuick) {
    return {
      ...baseFields,
      Source: "Homepage Quick Contact Form",
      message: data.projectDescription,
    };
  }

  return {
    ...baseFields,
    Source: "/start-project Multi-Step Enquiry",
    "Contact Number": data.formattedPhone,
    "Business / Brand": data.brandName || "Not provided",
    "Website Type": websiteTypeLabel,
    "Selected Pages": pagesList || "Not specified",
    "Additional Features": featuresList,
    "Estimated Budget": budgetLabel,
    "Expected Timeline": timelineLabel,
    "Reference Website": data.referenceUrl || "Not provided",
    message: data.projectDescription,
  };
}

/**
 * Server-side validation, spam protection, duplicate detection & rate limiting.
 *
 * NOTE: Web3Forms' Free plan blocks server-side POST requests from Node/Vercel
 * with Cloudflare HTTP 403. Therefore this route validates and formats the
 * submission, returning `web3Fields` so the browser posts directly to
 * `https://api.web3forms.com/submit` using the public routing key
 * (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`), which Web3Forms explicitly designs
 * for client-side use.
 */
export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Invalid content type." },
      { status: 415 }
    );
  }

  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not read request body." },
      { status: 400 }
    );
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Request payload is too large." },
      { status: 413 }
    );
  }

  let parsed: Partial<EnquiryPayload>;
  try {
    parsed = JSON.parse(rawBody) as Partial<EnquiryPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Spam protection: honeypot field filled OR submitted unrealistically fast
  const now = Date.now();
  const isHoneypotTriggered =
    typeof parsed.websiteHp === "string" && parsed.websiteHp.trim().length > 0;
  const loadedAt =
    typeof parsed.formLoadedAt === "number" ? parsed.formLoadedAt : 0;
  const isTooFast = loadedAt > 0 && now - loadedAt < MIN_HUMAN_SUBMIT_MS;

  if (isHoneypotTriggered || isTooFast) {
    return NextResponse.json({
      ok: true,
      spamFiltered: true,
      referenceId: `MWS-${String(now).slice(-6)}`,
    });
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp, now)) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error: "Too many submissions. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  const validation =
    parsed.mode === "quick"
      ? validateQuickEnquiry(parsed)
      : validateFullEnquiry(parsed);
  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        errors: validation.errors,
        error: "Please check the highlighted fields and try again.",
      },
      { status: 400 }
    );
  }

  const enquiry = validation.data;
  const fingerprint = buildFingerprint(enquiry);
  if (isDuplicate(fingerprint, now)) {
    return NextResponse.json(
      {
        ok: false,
        code: "DUPLICATE",
        error:
          "It looks like you just submitted this enquiry. Please wait a moment before sending again.",
      },
      { status: 429 }
    );
  }

  // Check public Web3Forms routing key is configured (either env var accepted)
  const accessKey =
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
    process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    recentFingerprints.delete(fingerprint);
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error: "Enquiry email service is not configured yet.",
      },
      { status: 503 }
    );
  }

  recordValidatedSubmission(clientIp, now);

  const referenceId = `MWS-${now.toString(36).toUpperCase().slice(-6)}`;
  const submittedAt = formatIstTimestamp(new Date(now));
  const web3Fields = buildWeb3FormsFields(enquiry, referenceId, submittedAt);

  return NextResponse.json({
    ok: true,
    referenceId,
    web3Fields,
    /**
     * Web3Forms requires direct browser POST on the free plan.
     * access_key is a public form routing key designed for client-side use.
     */
    deliveryUrl: "https://api.web3forms.com/submit",
  });
}
