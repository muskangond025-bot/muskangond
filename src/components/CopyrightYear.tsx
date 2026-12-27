"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Renders the current copyright year on the client without cascading renders,
 * keeping Next.js 16 Cache Components static prerendering happy.
 */
export default function CopyrightYear() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return <>{year}</>;
}
