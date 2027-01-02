"use client";

import { useRef } from "react";
import { Check, Lock, Volume2, VolumeX, X } from "lucide-react";
import { cn } from "@/lib/utils";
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

const focusRing = "focus-visible:ring-accent focus:outline-none focus-visible:ring-2";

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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOff = value === "off";
  const Icon = isOff ? VolumeX : Volume2;
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          onOpen?.();
          dialogRef.current?.showModal();
        }}
        className={cn(
          "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
          focusRing,
          dark
            ? "text-gray-400 hover:bg-white/10 hover:text-gray-100"
            : "text-secondary hover:text-foreground hover:bg-surface-elevated"
        )}
      >
        <Icon aria-hidden="true" className="h-4 w-4" />
        {isOff ? "Sound off" : SOUND_PACKS[value].label}
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Typing sounds"
        onClose={onClose}
        // A click on the backdrop lands on the dialog element itself.
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key.length === 1 && e.key !== " " && !e.metaKey && !e.ctrlKey) {
            onTry();
          }
        }}
        className="bg-surface text-foreground border-border m-auto max-h-[85vh] w-[min(40rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="space-y-5 px-5 pb-5 text-left sm:px-6 sm:pb-6">
          {/* Stays in view so the close button is always reachable. */}
          <div className="bg-surface sticky top-0 z-10 flex items-start justify-between gap-4 pt-5 sm:pt-6">
            <div>
              <h2 className="text-lg font-bold">Typing sounds</h2>
              <p className="text-muted text-sm">
                Pick one to hear it, then press any key to try it.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className={cn("text-muted hover:text-foreground rounded-lg p-1", focusRing)}
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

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
        </div>
      </dialog>
    </>
  );
}
