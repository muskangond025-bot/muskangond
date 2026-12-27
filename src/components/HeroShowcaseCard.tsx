import Image from "next/image";

type HeroShowcaseCardProps = {
  portraitSrc: string;
  portraitAlt: string;
};

/**
 * Clean original Hero Portrait Stage sized to fit comfortably above the fold
 * even on 1508×715 / 1366×768 laptop viewports:
 * - Glowing rounded Arch frame (rounded-t-full) with offset hairline border
 * - Cutout portrait anchored flush onto the bottom marquee bar
 */
export default function HeroShowcaseCard({
  portraitSrc,
  portraitAlt,
}: HeroShowcaseCardProps) {
  return (
    <div className="relative mx-auto flex w-full max-w-[400px] items-end justify-center pt-4 lg:pt-2">
      {/* Ambient soft violet outer halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 h-[270px] w-[250px] rounded-t-full bg-brand-violet/20 blur-[65px] sm:h-[310px] sm:w-[290px] lg:h-[290px] lg:w-[270px]"
      />

      {/* Subtle offset architectural hairline arch frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[296px] w-[250px] -translate-x-[47%] rounded-t-full border border-brand-violet/35 sm:h-[330px] sm:w-[278px] lg:h-[312px] lg:w-[264px]"
      />

      {/* Main glowing purple arch backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[286px] w-[240px] -translate-x-1/2 rounded-t-full bg-[linear-gradient(160deg,#c4b5fd_0%,#8b5cf6_38%,#6d28d9_78%,#4c1d95_100%)] shadow-[0_24px_60px_-20px_rgba(109,40,217,0.48)] sm:h-[320px] sm:w-[268px] lg:h-[302px] lg:w-[254px]"
      />

      {/* Transparent cutout portrait anchored flush to bottom marquee */}
      <div className="relative z-10 flex w-[262px] items-end justify-center sm:w-[296px] lg:w-[286px]">
        <Image
          src={portraitSrc}
          alt={portraitAlt}
          width={450}
          height={600}
          priority
          sizes="(max-width: 640px) 262px, (max-width: 1024px) 296px, 286px"
          className="h-auto w-full object-contain object-bottom drop-shadow-[0_16px_32px_rgba(15,23,42,0.16)]"
        />
      </div>
    </div>
  );
}
