/**
 * useSound — plays a typing sound pack through one shared AudioContext.
 * The sounds themselves live in features/typing/lib/soundPacks.
 */
"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  keyVoicing,
  scheduleSound,
  type SoundEvent,
  type SoundKey,
  type SoundPackId,
} from "@/features/typing/lib/soundPacks";

interface PlayOptions {
  /** Another pack than the chosen one, for previews. */
  as?: SoundPackId;
  key?: SoundKey;
  delaySeconds?: number;
}

/** `volume` runs from 0 to 1. */
export function useSound(pack: SoundPackId, volume: number) {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const keyCountRef = useRef(0);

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

  const play = useCallback(
    (
      event: SoundEvent,
      { as = pack, key = "letter", delaySeconds = 0 }: PlayOptions = {}
    ) => {
      if (as === "off" || volume <= 0) return;
      const ctx = getAudioCtx();
      if (!ctx) return;
      const voicing =
        event === "keypress"
          ? keyVoicing(as, key, keyCountRef.current++)
          : { pitch: 1, level: 1 };
      scheduleSound(ctx, as, event, {
        when: ctx.currentTime + delaySeconds,
        volume: volume * voicing.level,
        pitch: voicing.pitch,
      });
    },
    [pack, volume, getAudioCtx]
  );

  /** Call from a key or pointer event: some browsers only start audio there. */
  const unlock = useCallback(() => {
    if (pack !== "off") getAudioCtx();
  }, [pack, getAudioCtx]);

  return { play, unlock };
}
