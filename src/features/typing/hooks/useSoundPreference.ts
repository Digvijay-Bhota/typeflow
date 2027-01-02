"use client";

import { useCallback, useEffect, useState } from "react";
import { isDemoMode } from "@/lib/demo";
import { canUseSoundPack, isSoundPackId, type SoundPackId } from "../lib/soundPacks";

const STORAGE_KEY = "tf_sound_pack";
const VOLUME_KEY = "tf_sound_volume";
const DEFAULT_VOLUME = 0.5;

/**
 * The typist's sound pack, remembered in this browser. Sound is off until
 * chosen. The subscription is looked up only when it matters, so a guest who
 * never touches sound makes no request.
 */
export function useSoundPreference() {
  const demo = isDemoMode();
  const [chosen, setChosen] = useState<SoundPackId>("off");
  const [isPro, setIsPro] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);

  const checkPlan = useCallback(() => {
    if (demo || isPro) return;
    fetch("/api/subscription/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setIsPro(data?.isPro === true))
      .catch(() => {});
  }, [demo, isPro]);

  useEffect(() => {
    try {
      const level = Number.parseFloat(localStorage.getItem(VOLUME_KEY) ?? "");
      if (level >= 0 && level <= 1) setVolume(level);
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!isSoundPackId(stored)) return;
      setChosen(stored);
      if (!canUseSoundPack(stored, { demo, isPro: false })) checkPlan();
    } catch {
      // Storage can be unavailable (private browsing); sound stays off.
    }
    // Read once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = useCallback((next: SoundPackId) => {
    setChosen(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not remembered, but still applies to this visit.
    }
  }, []);

  const changeVolume = useCallback((next: number) => {
    setVolume(next);
    try {
      localStorage.setItem(VOLUME_KEY, String(next));
    } catch {
      // Not remembered, but still applies to this visit.
    }
  }, []);

  const isLocked = useCallback(
    (id: SoundPackId) => !canUseSoundPack(id, { demo, isPro }),
    [demo, isPro]
  );

  return {
    // A Pro pack left over from a lapsed plan falls back to the free one.
    pack: isLocked(chosen) ? ("soft" as const) : chosen,
    choose,
    volume,
    changeVolume,
    isLocked,
    checkPlan,
  };
}
