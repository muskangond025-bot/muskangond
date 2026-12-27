import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  number?: string;
  eyebrow: string;
  watermark: string;
  titleStart: string;
  titleAccent: string;
  titleEnd?: string;
  subtitle?: string;
  dark?: boolean;
};

/**
 * Clean, distinct Section Header:
 * - Numbered hairline eyebrow (e.g. `01 — About`)
 * - Subtle thin-outlined watermark behind heading
 * - Clear, plain-English dual-tone H2 (ink + violet accent word)
 */
export default function SectionHeading({
  number,
  eyebrow,
  watermark,
  titleStart,
  titleAccent,
  titleEnd = "",
  subtitle,
  dark = false,
}: SectionHeadingProps) {
  return (
    <Reveal className="relative mx-auto max-w-4xl text-center">
      <p
        className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] ${
          dark ? "text-copy-on-dark" : "text-copy-secondary"
        }`}
      >
        {number ? (
          <>
            <span className="font-display font-bold text-brand-violet">
              {number}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-px w-6 bg-brand-violet/45"
            />
          </>
        ) : (
          <span
            aria-hidden="true"
            className="inline-block h-px w-6 bg-brand-violet/45"
          />
        )}
        <span>{eyebrow}</span>
        <span
          aria-hidden="true"
          className="inline-block h-px w-6 bg-brand-violet/45"
        />
      </p>

      <div className="relative mt-3 flex items-center justify-center">
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none font-wordmark text-[clamp(3rem,10.5vw,7rem)] font-black uppercase leading-none tracking-[0.06em] ${
            dark ? "watermark-outline-dark" : "watermark-outline"
          }`}
        >
          {watermark}
        </span>

        <h2
          className={`absolute inset-x-0 font-display text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-4xl md:text-[2.8rem] ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {titleStart}{" "}
          <span className="text-brand-violet">{titleAccent}</span>
          {titleEnd ? ` ${titleEnd}` : ""}
        </h2>
      </div>

      {subtitle && (
        <p
          className={`mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:text-[0.98rem] ${dark ? "text-copy-on-dark" : "text-copy-secondary"
            }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
