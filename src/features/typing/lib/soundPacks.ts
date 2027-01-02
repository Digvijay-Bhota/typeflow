/**
 * Typing sound packs, synthesised with the Web Audio API (no audio files).
 *
 * A key sound is one or more short layers, each a burst of filtered noise
 * (the "clack") or a fast-decaying tone (the "body"). scheduleSound() works on
 * any BaseAudioContext, so the same code renders offline for previews.
 */
export const SOUND_PACK_IDS = [
  "off",
  "soft",
  "thock",
  "clicky",
  "typewriter",
  "marble",
] as const;

export type SoundPackId = (typeof SOUND_PACK_IDS)[number];
export type SoundEvent = "keypress" | "error" | "complete";

interface NoiseLayer {
  kind: "noise";
  filter: BiquadFilterType;
  frequency: number;
  q?: number;
  gain: number;
  decay: number;
  delay?: number;
}

interface ToneLayer {
  kind: "tone";
  wave: OscillatorType;
  from: number;
  to?: number;
  gain: number;
  decay: number;
  delay?: number;
}

export type SoundLayer = NoiseLayer | ToneLayer;

interface SoundPack {
  label: string;
  /** Part of the Pro plan's "Custom sound packs". */
  pro: boolean;
  keypress: SoundLayer[];
  complete: SoundLayer[];
}

const tone = (
  from: number,
  gain: number,
  decay: number,
  rest: Partial<Omit<ToneLayer, "kind" | "from" | "gain" | "decay">> = {}
): ToneLayer => ({ kind: "tone", wave: "sine", from, gain, decay, ...rest });

const noise = (
  filter: BiquadFilterType,
  frequency: number,
  gain: number,
  decay: number,
  q = 0.7
): NoiseLayer => ({ kind: "noise", filter, frequency, gain, decay, q });

/** C5 E5 G5 C6, rising. */
const CHIME: SoundLayer[] = [523.25, 659.25, 783.99, 1046.5].map((note, i) =>
  tone(note, 0.18, 0.45, { delay: i * 0.1 })
);

/** A typewriter's margin bell: a struck note with an inharmonic overtone. */
const BELL: SoundLayer[] = [tone(1568, 0.28, 0.8), tone(4186, 0.08, 0.35)];

/** A low, rounded knock: noticeable without being harsh. */
const ERROR: SoundLayer[] = [tone(170, 0.3, 0.12, { to: 110 })];

export const SOUND_PACKS: Record<Exclude<SoundPackId, "off">, SoundPack> = {
  soft: {
    label: "Soft",
    pro: false,
    keypress: [tone(620, 0.22, 0.045, { to: 380 }), noise("lowpass", 1800, 0.18, 0.02)],
    complete: CHIME,
  },
  thock: {
    label: "Thock",
    pro: true,
    keypress: [noise("lowpass", 900, 0.7, 0.05), tone(190, 0.35, 0.07, { to: 110 })],
    complete: CHIME,
  },
  clicky: {
    label: "Clicky",
    pro: true,
    keypress: [
      noise("bandpass", 4200, 0.6, 0.018, 1.2),
      tone(2100, 0.04, 0.012, { wave: "square", to: 1700 }),
    ],
    complete: CHIME,
  },
  typewriter: {
    label: "Typewriter",
    pro: true,
    keypress: [
      noise("bandpass", 2400, 0.8, 0.045, 0.8),
      noise("highpass", 6000, 0.25, 0.012),
      tone(900, 0.12, 0.03, { wave: "triangle", to: 500 }),
    ],
    complete: BELL,
  },
  marble: {
    label: "Marble",
    pro: true,
    keypress: [
      tone(1200, 0.14, 0.09, { to: 1180 }),
      tone(2400, 0.05, 0.04),
      noise("highpass", 5000, 0.12, 0.008),
    ],
    complete: CHIME,
  },
};

export function isSoundPackId(value: unknown): value is SoundPackId {
  return (SOUND_PACK_IDS as readonly unknown[]).includes(value);
}

/** Nothing is sold in the public demo, so every pack is open there. */
export function canUseSoundPack(
  id: SoundPackId,
  access: { demo: boolean; isPro: boolean }
): boolean {
  return id === "off" || access.demo || access.isPro || !SOUND_PACKS[id].pro;
}

export function layersFor(id: SoundPackId, event: SoundEvent): SoundLayer[] {
  if (id === "off") return [];
  return event === "error" ? ERROR : SOUND_PACKS[id][event];
}

const noiseBuffers = new WeakMap<BaseAudioContext, AudioBuffer>();

function noiseBuffer(ctx: BaseAudioContext): AudioBuffer {
  let buffer = noiseBuffers.get(ctx);
  if (!buffer) {
    buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.2), ctx.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    noiseBuffers.set(ctx, buffer);
  }
  return buffer;
}

/** Schedules one sound at `when`. `pitch` is a small per-key variation. */
export function scheduleSound(
  ctx: BaseAudioContext,
  id: SoundPackId,
  event: SoundEvent,
  { when, volume, pitch = 1 }: { when: number; volume: number; pitch?: number }
): void {
  for (const layer of layersFor(id, event)) {
    const start = when + (layer.delay ?? 0);
    const end = start + layer.decay;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(layer.gain * volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    gain.connect(ctx.destination);

    if (layer.kind === "noise") {
      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = layer.filter;
      filter.frequency.value = layer.frequency * pitch;
      filter.Q.value = layer.q ?? 0.7;
      source.connect(filter);
      filter.connect(gain);
      source.start(start);
      source.stop(end);
    } else {
      const osc = ctx.createOscillator();
      osc.type = layer.wave;
      osc.frequency.setValueAtTime(layer.from * pitch, start);
      if (layer.to !== undefined) {
        osc.frequency.exponentialRampToValueAtTime(layer.to * pitch, end);
      }
      osc.connect(gain);
      osc.start(start);
      osc.stop(end);
    }
  }
}
