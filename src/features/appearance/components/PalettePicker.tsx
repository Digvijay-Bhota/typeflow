"use client";

import { useEffect, useState } from "react";
import { Check, Lock, Palette } from "lucide-react";
import { cn } from "@/components/ui/cn";
import { PickerDialog, pickerFocusRing } from "@/components/ui/PickerDialog";
import { useProPlan } from "@/features/subscription/hooks/useProPlan";
import {
  canUsePalette,
  DEFAULT_PALETTE,
  isPaletteId,
  PALETTE_STORAGE_KEY,
  PALETTES,
  type PaletteId,
} from "../lib/palettes";

export function PaletteGrid({
  value,
  onChange,
  isLocked,
}: {
  value: PaletteId;
  onChange: (next: PaletteId) => void;
  isLocked: (id: PaletteId) => boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {PALETTES.map((palette) => {
        const locked = isLocked(palette.id);
        const selected = value === palette.id;
        return (
          <button
            key={palette.id}
            type="button"
            disabled={locked}
            aria-pressed={selected}
            onClick={() => onChange(palette.id)}
            className={cn(
              "rounded-xl border p-3 text-left transition-all",
              pickerFocusRing,
              selected
                ? "border-accent bg-accent/10"
                : "border-border hover:border-accent/50 hover:bg-surface-elevated",
              locked && "cursor-not-allowed opacity-50"
            )}
          >
            <span
              aria-hidden="true"
              className="mb-2 flex h-10 items-center justify-center rounded-lg"
              style={{
                background: `linear-gradient(135deg, oklch(72% ${palette.chroma} ${palette.hue}), oklch(45% ${palette.chroma} ${palette.hue}))`,
              }}
            >
              {selected && <Check className="h-5 w-5 text-white drop-shadow" />}
              {locked && <Lock className="h-4 w-4 text-white drop-shadow" />}
            </span>
            <span className="flex items-center justify-between gap-1 text-sm font-bold">
              {palette.label}
              {locked && <span className="text-muted text-xs">Pro</span>}
            </span>
            <span className="text-muted block text-xs">{palette.note}</span>
          </button>
        );
      })}
    </div>
  );
}

/** The header's colour-theme button. The light/dark switch sits beside it. */
export function PalettePicker({ className }: { className?: string }) {
  const { demo, isPro, checkPlan } = useProPlan();
  const [value, setValue] = useState<PaletteId>(DEFAULT_PALETTE);

  const apply = (next: PaletteId) => {
    setValue(next);
    document.documentElement.dataset["palette"] = next;
    try {
      localStorage.setItem(PALETTE_STORAGE_KEY, next);
    } catch {
      // Not remembered, but still applies to this visit.
    }
  };

  useEffect(() => {
    // The head script has already painted the stored theme; match it here.
    const stored = document.documentElement.dataset["palette"];
    if (!isPaletteId(stored)) return;
    setValue(stored);
    if (!canUsePalette(stored, { demo, isPro: false })) {
      // Keep it only if the plan still allows it.
      fetch("/api/subscription/status")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && data.isPro !== true) apply(DEFAULT_PALETTE);
        })
        .catch(() => {});
    }
    // Read once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PickerDialog
      title="Colour theme"
      hint="Changes straight away. Works in light and dark."
      triggerLabel="Choose colour theme"
      triggerClassName={cn(
        "rounded-control text-secondary hover:bg-surface-muted hover:text-foreground inline-flex size-9 items-center justify-center transition-colors",
        className
      )}
      trigger={<Palette aria-hidden="true" className="size-4" />}
      onOpen={checkPlan}
    >
      <PaletteGrid
        value={value}
        onChange={apply}
        isLocked={(id) => !canUsePalette(id, { demo, isPro })}
      />
    </PickerDialog>
  );
}
