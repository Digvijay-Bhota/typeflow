import { describe, it, expect } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  SOUND_PACK_IDS,
  canUseSoundPack,
  isSoundPackId,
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

  it("marks locked packs as Pro in the picker", () => {
    const html = renderToStaticMarkup(
      <SoundPicker
        value="off"
        onChange={() => {}}
        isLocked={(id) => !canUseSoundPack(id, guest)}
      />
    );
    expect(html).toContain("Thock (Pro)");
    expect(html).not.toContain("Soft (Pro)");
  });
});
