/**
 * useSound — plays a typing sound pack through one shared AudioContext.
 * The sounds themselves live in features/typing/lib/soundPacks.
 */
"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  scheduleSound,
  type SoundEvent,
  type SoundPackId,
} from "@/features/typing/lib/soundPacks";

const VOLUME = 0.5;

export function useSound(pack: SoundPackId) {
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getAudioCtx = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
      try {
        audioCtxRef.current = new AudioContext();
      } catch {
        return null;
      }
    }
    // Resume if suspended (browser autoplay policy)
    if (audioCtxRef.current.state === "suspended") {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  useEffect(
    () => () => {
      const ctx = audioCtxRef.current;
      // Late enough for the completion chime to finish as the page changes.
      if (ctx) setTimeout(() => void ctx.close().catch(() => {}), 1200);
    },
    []
  );

  /** `as` plays another pack, for the preview while one is being chosen. */
  const play = useCallback(
    (event: SoundEvent, as: SoundPackId = pack, delaySeconds = 0) => {
      if (as === "off") return;
      const ctx = getAudioCtx();
      if (!ctx) return;
      scheduleSound(ctx, as, event, {
        when: ctx.currentTime + delaySeconds,
        volume: VOLUME,
        pitch: event === "keypress" ? 0.96 + Math.random() * 0.08 : 1,
      });
    },
    [pack, getAudioCtx]
  );

  /** Call from a key or pointer event: some browsers only start audio there. */
  const unlock = useCallback(() => {
    if (pack !== "off") getAudioCtx();
  }, [pack, getAudioCtx]);

  return { play, unlock };
}
