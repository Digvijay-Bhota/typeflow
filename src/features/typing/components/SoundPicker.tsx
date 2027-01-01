"use client";

import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SOUND_PACK_IDS,
  SOUND_PACKS,
  isSoundPackId,
  type SoundPackId,
} from "../lib/soundPacks";

interface SoundPickerProps {
  value: SoundPackId;
  onChange: (next: SoundPackId) => void;
  isLocked: (id: SoundPackId) => boolean;
  /** Fired before the list opens, to look up which packs are unlocked. */
  onOpen?: () => void;
  /** Code tests sit on a dark surface in both themes. */
  dark?: boolean;
}

export function SoundPicker({
  value,
  onChange,
  isLocked,
  onOpen,
  dark,
}: SoundPickerProps) {
  const Icon = value === "off" ? VolumeX : Volume2;
  return (
    <label
      className={cn(
        "flex items-center gap-1.5 text-sm",
        dark ? "text-gray-400" : "text-secondary"
      )}
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
      <span className="sr-only">Typing sound</span>
      <select
        value={value}
        onFocus={onOpen}
        onChange={(e) => {
          if (isSoundPackId(e.target.value)) onChange(e.target.value);
        }}
        // Typing keys must not move the selection once a pack is picked.
        onKeyDown={(e) => {
          if (e.key.length === 1 && e.key !== " ") e.preventDefault();
        }}
        className={cn(
          "focus-visible:ring-accent rounded-lg border px-2 py-1 text-sm focus:outline-none focus-visible:ring-2",
          dark
            ? "border-white/15 bg-[#0A0A0A] text-gray-200"
            : "bg-background border-border text-foreground"
        )}
      >
        {SOUND_PACK_IDS.map((id) => (
          <option key={id} value={id} disabled={isLocked(id)}>
            {id === "off"
              ? "Sound off"
              : `${SOUND_PACKS[id].label}${isLocked(id) ? " (Pro)" : ""}`}
          </option>
        ))}
      </select>
    </label>
  );
}
