"use client";

import { Check, Lock, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { PickerDialog, pickerFocusRing as focusRing } from "@/components/ui/PickerDialog";
import { SOUND_PACK_GROUPS, SOUND_PACKS, type SoundPackId } from "../lib/soundPacks";

interface SoundPickerProps {
  value: SoundPackId;
  volume: number;
  onChange: (next: SoundPackId) => void;
  onVolumeChange: (next: number) => void;
  /** Play one key of the current pack, for trying it out. */
  onTry: () => void;
  isLocked: (id: SoundPackId) => boolean;
  /** Fired as the panel opens, to look up which packs are unlocked. */
  onOpen?: () => void;
  onClose?: () => void;
  /** Code tests sit on a dark surface in both themes. */
  dark?: boolean;
}

export function SoundPicker({
  value,
  volume,
  onChange,
  onVolumeChange,
  onTry,
  isLocked,
  onOpen,
  onClose,
  dark,
}: SoundPickerProps) {
  const isOff = value === "off";
  const Icon = isOff ? VolumeX : Volume2;

  return (
    <PickerDialog
      title="Typing sounds"
      hint="Pick one to hear it, then press any key to try it."
      triggerClassName={cn(
        "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
        dark
          ? "text-gray-400 hover:bg-white/10 hover:text-gray-100"
          : "text-secondary hover:text-foreground hover:bg-surface-elevated"
      )}
      trigger={
        <>
          <Icon aria-hidden="true" className="h-4 w-4" />
          {isOff ? "Sound off" : SOUND_PACKS[value].label}
        </>
      }
      onOpen={onOpen}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key.length === 1 && e.key !== " " && !e.metaKey && !e.ctrlKey) {
          onTry();
        }
      }}
    >
      {SOUND_PACK_GROUPS.map((group) => (
        <div key={group.label} role="group" aria-label={group.label}>
          <h3 className="text-muted mb-2 text-xs font-bold tracking-widest uppercase">
            {group.label}
          </h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {group.ids.map((id) => {
              const locked = isLocked(id);
              const selected = value === id;
              return (
                <button
                  key={id}
                  type="button"
                  disabled={locked}
                  aria-pressed={selected}
                  onClick={() => onChange(id)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-all",
                    focusRing,
                    selected
                      ? "border-accent bg-accent/10"
                      : "border-border hover:border-accent/50 hover:bg-surface-elevated",
                    locked && "cursor-not-allowed opacity-50"
                  )}
                >
                  <span className="flex items-center justify-between gap-2 text-sm font-bold">
                    {SOUND_PACKS[id].label}
                    {selected && (
                      <Check aria-hidden="true" className="text-accent h-4 w-4" />
                    )}
                    {locked && (
                      <span className="text-muted flex items-center gap-1 text-xs">
                        <Lock aria-hidden="true" className="h-3 w-3" /> Pro
                      </span>
                    )}
                  </span>
                  <span className="text-muted mt-0.5 block text-xs">
                    {SOUND_PACKS[id].description}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="border-border flex flex-wrap items-center gap-4 border-t pt-4">
        <button
          type="button"
          aria-pressed={isOff}
          onClick={() => onChange("off")}
          className={cn(
            "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium",
            focusRing,
            isOff
              ? "border-accent bg-accent/10"
              : "border-border hover:bg-surface-elevated"
          )}
        >
          <VolumeX aria-hidden="true" className="h-4 w-4" /> Sound off
        </button>
        <label className="flex min-w-48 flex-1 items-center gap-3 text-sm">
          <span className="text-muted">Volume</span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={Math.round(volume * 100)}
            onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
            // Hear the new level once the slider is let go.
            onPointerUp={onTry}
            onKeyUp={onTry}
            className={cn("accent-accent flex-1", focusRing)}
          />
        </label>
      </div>
    </PickerDialog>
  );
}
