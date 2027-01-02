"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "./cn";

export const pickerFocusRing =
  "focus-visible:ring-accent focus:outline-none focus-visible:ring-2";

interface PickerDialogProps {
  title: string;
  hint: string;
  /** What the button that opens the panel shows. */
  trigger: ReactNode;
  triggerClassName?: string;
  triggerLabel?: string;
  onOpen?: (() => void) | undefined;
  onClose?: (() => void) | undefined;
  onKeyDown?: (e: KeyboardEvent) => void;
  children: ReactNode;
}

/** A button that opens a modal panel of choices (sounds, colour themes). */
export function PickerDialog({
  title,
  hint,
  trigger,
  triggerClassName,
  triggerLabel,
  onOpen,
  onClose,
  onKeyDown,
  children,
}: PickerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={triggerLabel}
        title={triggerLabel}
        onClick={() => {
          onOpen?.();
          dialogRef.current?.showModal();
        }}
        className={cn(pickerFocusRing, triggerClassName)}
      >
        {trigger}
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={onClose}
        // A click on the backdrop lands on the dialog element itself.
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={onKeyDown}
        className="bg-surface text-foreground border-border m-auto max-h-[85vh] w-[min(40rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border p-0 text-left shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >
        <div className="space-y-5 px-5 pb-5 sm:px-6 sm:pb-6">
          {/* Stays in view so the close button is always reachable. */}
          <div className="bg-surface sticky top-0 z-10 flex items-start justify-between gap-4 pt-5 sm:pt-6">
            <div>
              <h2 className="text-lg font-bold">{title}</h2>
              <p className="text-muted text-sm">{hint}</p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close"
              className={cn(
                "text-muted hover:text-foreground rounded-lg p-1",
                pickerFocusRing
              )}
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
