"use client";

import { useEffect, useState } from "react";

type TypewriterRoleProps = {
  roles: string[];
};

/**
 * Cycles smoothly through roles with a blinking violet caret,
 * inspired by iamqais.in's hero subtitle.
 */
export default function TypewriterRole({ roles }: TypewriterRoleProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(roles[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const currentRole = roles[roleIndex % roles.length];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === currentRole) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && text === "") {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 260);
    } else {
      timeoutId = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentRole.slice(0, prev.length - 1)
              : currentRole.slice(0, prev.length + 1)
          );
        },
        isDeleting ? 42 : 85
      );
    }

    return () => clearTimeout(timeoutId);
  }, [text, isDeleting, roleIndex, roles]);

  return (
    <span className="inline-flex min-h-[1.6em] items-center justify-center font-display text-lg font-medium text-copy-secondary sm:text-2xl">
      <span>{text || "\u00A0"}</span>
      <span
        aria-hidden="true"
        className="caret-blink ml-1 inline-block h-[1.1em] w-[2px] rounded-full bg-brand-violet"
      />
    </span>
  );
}
