import { describe, it, expect } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  SOUND_PACK_IDS,
  canUseSoundPack,
  isSoundPackId,
  keyVoicing,
  scheduleSound,
  SOUND_PACKS,
  layersFor,
} from "@/features/typing/lib/soundPacks";
import { SoundPicker } from "@/features/typing/components/SoundPicker";

const guest = { demo: false, isPro: false };

describe("sound packs", () => {
  it("is silent when off and audible otherwise", () => {
    for (const id of SOUND_PACK_IDS) {
      for (const event of ["keypress", "error", "complete"] as const) {
        expect(layersFor(id, event).length > 0).toBe(id !== "off");
      }
    }
  });

  it("keeps Off and Soft free, and the rest for Pro", () => {
    expect(SOUND_PACK_IDS.filter((id) => canUseSoundPack(id, guest))).toEqual([
      "off",
      "soft",
    ]);
    expect(canUseSoundPack("thock", { demo: false, isPro: true })).toBe(true);
  });

  it("opens every pack in the demo, where nothing is sold", () => {
    const demo = { demo: true, isPro: false };
    expect(SOUND_PACK_IDS.every((id) => canUseSoundPack(id, demo))).toBe(true);
  });

  it("rejects an unknown stored value", () => {
    expect(isSoundPackId("thock")).toBe(true);
    expect(isSoundPackId("banjo")).toBe(false);
    expect(isSoundPackId(null)).toBe(false);
  });

  it("offers fifteen packs, each with its own name and sound", () => {
    const packs = Object.values(SOUND_PACKS);
    expect(SOUND_PACK_IDS).toHaveLength(16);
    expect(packs).toHaveLength(15);
    expect(new Set(packs.map((pack) => pack.label)).size).toBe(15);
    expect(new Set(packs.map((pack) => JSON.stringify(pack.keypress))).size).toBe(15);
  });

  it("makes the space bar deeper than a letter", () => {
    const mid = () => 0.5;
    for (const id of ["thock", "piano"] as const) {
      expect(keyVoicing(id, "space", 0, mid).pitch).toBeLessThan(
        keyVoicing(id, "letter", 0, mid).pitch
      );
    }
  });

  it("walks a musical pack through its notes in tune", () => {
    const notes = [0, 1, 2].map((n) => keyVoicing("piano", "letter", n).pitch);
    expect(notes).toEqual([1, 5 / 4, 3 / 2]);
  });

  it("never leaves a sound at the full default volume before it starts", () => {
    const gains: { value: number }[] = [];
    const node = () => ({ connect() {}, start() {}, stop() {} });
    const param = () => ({ setValueAtTime() {}, exponentialRampToValueAtTime() {} });
    const ctx = {
      sampleRate: 100,
      destination: {},
      createGain: () => {
        const gain = { value: 1, ...param() };
        gains.push(gain);
        return { ...node(), gain };
      },
      createBuffer: () => ({ getChannelData: () => new Float32Array(10) }),
      createBufferSource: () => ({ ...node(), buffer: null }),
      createBiquadFilter: () => ({ ...node(), type: "", frequency: {}, Q: {} }),
      createOscillator: () => ({ ...node(), type: "", frequency: param() }),
    } as unknown as BaseAudioContext;

    scheduleSound(ctx, "marble", "keypress", { when: 1, volume: 0.5 });

    expect(gains.map((gain) => gain.value)).toEqual([0.07, 0.025, 0.06]);
  });

  it("marks locked packs as Pro in the picker", () => {
    const html = renderToStaticMarkup(
      <SoundPicker
        value="off"
        volume={0.5}
        onChange={() => {}}
        onVolumeChange={() => {}}
        onTry={() => {}}
        isLocked={(id) => !canUseSoundPack(id, guest)}
      />
    );
    // Soft is the one free pack; the other fourteen carry a Pro lock.
    expect(html.match(/ Pro<\/span>/g)).toHaveLength(14);
  });
});
