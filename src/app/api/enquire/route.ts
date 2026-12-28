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

function recordSuccessfulSubmission(ip: string, now: number): void {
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

function buildWeb3FormsPayload(
  accessKey: string,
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

  const basePayload = {
    access_key: accessKey,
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
      ...basePayload,
      Source: "Homepage Quick Contact Form",
      message: data.projectDescription,
    };
  }

  return {
    ...basePayload,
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

  // Web3Forms access key MUST stay strictly server-side (never exposed to browser)
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    // Undo fingerprint lock so retrying works once configured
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

  const referenceId = `MWS-${now.toString(36).toUpperCase().slice(-6)}`;
  const submittedAt = formatIstTimestamp(new Date(now));
  const payload = buildWeb3FormsPayload(
    accessKey,
    enquiry,
    referenceId,
    submittedAt
  );

  try {
    const web3Res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = (await web3Res.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
    };

    if (!web3Res.ok || result.success !== true) {
      recentFingerprints.delete(fingerprint);
      console.error("Web3Forms API error:", web3Res.status, result.message);
      return NextResponse.json(
        {
          ok: false,
          code: "SEND_FAILED",
          error:
            "Unable to deliver your enquiry right now. Please try again or reach out on WhatsApp.",
        },
        { status: 502 }
      );
    }

    recordSuccessfulSubmission(clientIp, now);
    return NextResponse.json({ ok: true, referenceId });
  } catch (error) {
    recentFingerprints.delete(fingerprint);
    console.error("Web3Forms send exception:", error);
    return NextResponse.json(
      {
        ok: false,
        code: "SEND_FAILED",
        error:
          "Unable to deliver your enquiry right now. Please try again or reach out on WhatsApp.",
      },
      { status: 502 }
    );
  }
}
