"use client";

import { useCallback, useState } from "react";
import { isDemoMode } from "@/lib/demo";

/**
 * Whether the viewer has Pro, for showing which extras are unlocked. It is
 * looked up only when `checkPlan` is called, so a guest who never opens a
 * picker makes no request. The public demo unlocks everything without asking.
 */
export function useProPlan() {
  const demo = isDemoMode();
  const [isPro, setIsPro] = useState(false);

  const checkPlan = useCallback(() => {
    if (demo || isPro) return;
    fetch("/api/subscription/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setIsPro(data?.isPro === true))
      .catch(() => {});
  }, [demo, isPro]);

  return { demo, isPro, checkPlan };
}
