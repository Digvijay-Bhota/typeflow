/**
 * Typing sound packs, synthesised with the Web Audio API (no audio files).
 *
 * A key sound is one or more short layers, each a burst of filtered noise
 * (the "clack") or a fast-decaying tone (the "body"). scheduleSound() works on
 * any BaseAudioContext, so the same code renders offline for previews.
 */
export const SOUND_PACK_GROUPS = [
  { label: "Keyboards", ids: ["thock", "creamy", "deep", "clicky", "typewriter"] },
  { label: "Calm", ids: ["soft", "felt", "wood", "raindrop", "bubble"] },
  { label: "Musical", ids: ["marble", "glass", "kalimba", "piano", "arcade"] },
] as const;

export const SOUND_PACK_IDS = [
  "off",
  ...SOUND_PACK_GROUPS.flatMap((group) => group.ids),
] as const;

export type SoundPackId = (typeof SOUND_PACK_IDS)[number];
export type SoundEvent = "keypress" | "error" | "complete";
/** Which key made a keypress sound; a space bar sounds deeper than a letter. */
export type SoundKey = "letter" | "space" | "backspace";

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
  description: string;
  /** Musical packs: each key steps through these pitch ratios, in tune. */
  melody?: readonly number[];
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

const ARCADE_WIN: SoundLayer[] = [523.25, 783.99, 1046.5, 1567.98].map((note, i) =>
  tone(note, 0.1, 0.16, { wave: "square", delay: i * 0.07 })
);

/** Major pentatonic, walked up and down so any run of keys sounds musical. */
const MELODY = [1, 5 / 4, 3 / 2, 5 / 4, 9 / 8, 5 / 3, 2, 5 / 3] as const;

/** A low, rounded knock: noticeable without being harsh. */
const ERROR: SoundLayer[] = [tone(170, 0.3, 0.12, { to: 110 })];

export const SOUND_PACKS: Record<Exclude<SoundPackId, "off">, SoundPack> = {
  creamy: {
    label: "Creamy",
    description: "Smooth, lubed switches",
    pro: true,
    keypress: [noise("lowpass", 1400, 0.45, 0.035), tone(320, 0.3, 0.055, { to: 220 })],
    complete: CHIME,
  },
  deep: {
    label: "Deep",
    description: "Heavy board, low bass",
    pro: true,
    keypress: [
      tone(130, 0.5, 0.09, { to: 75 }),
      noise("lowpass", 450, 0.7, 0.06, 0.9),
      noise("bandpass", 2000, 0.08, 0.008),
    ],
    complete: CHIME,
  },
  felt: {
    label: "Felt",
    description: "Muted, for quiet rooms",
    pro: true,
    keypress: [noise("lowpass", 700, 0.5, 0.03), tone(240, 0.14, 0.04, { to: 200 })],
    complete: CHIME,
  },
  wood: {
    label: "Wood",
    description: "A warm woodblock tap",
    pro: true,
    keypress: [
      tone(820, 0.3, 0.05, { wave: "triangle", to: 780 }),
      tone(1340, 0.1, 0.03),
      noise("bandpass", 1800, 0.25, 0.012, 2),
    ],
    complete: CHIME,
  },
  raindrop: {
    label: "Raindrop",
    description: "Light falling drops",
    pro: true,
    keypress: [tone(1700, 0.18, 0.07, { to: 900 }), noise("highpass", 7000, 0.06, 0.01)],
    complete: CHIME,
  },
  bubble: {
    label: "Bubble",
    description: "Playful little pops",
    pro: true,
    keypress: [tone(380, 0.25, 0.06, { to: 920 })],
    complete: CHIME,
  },
  glass: {
    label: "Glass",
    description: "Crystal taps in tune",
    pro: true,
    melody: MELODY,
    keypress: [tone(2093, 0.15, 0.16), tone(3136, 0.07, 0.1), tone(5274, 0.02, 0.05)],
    complete: CHIME,
  },
  kalimba: {
    label: "Kalimba",
    description: "Thumb piano melody",
    pro: true,
    melody: MELODY,
    keypress: [
      tone(523.25, 0.26, 0.3),
      tone(1569.75, 0.06, 0.08),
      noise("bandpass", 3000, 0.1, 0.006),
    ],
    complete: CHIME,
  },
  piano: {
    label: "Piano",
    description: "Play a tune as you type",
    pro: true,
    melody: MELODY,
    keypress: [
      tone(392, 0.2, 0.36, { wave: "triangle" }),
      tone(784, 0.07, 0.2),
      tone(1176, 0.03, 0.12),
    ],
    complete: CHIME,
  },
  arcade: {
    label: "Arcade",
    description: "Retro 8-bit blips",
    pro: true,
    melody: MELODY,
    keypress: [
      tone(660, 0.22, 0.035, { wave: "square" }),
      tone(990, 0.13, 0.025, { wave: "square", delay: 0.02 }),
    ],
    complete: ARCADE_WIN,
  },
  soft: {
    label: "Soft",
    description: "A gentle, quiet tap",
    pro: false,
    keypress: [tone(620, 0.22, 0.045, { to: 380 }), noise("lowpass", 1800, 0.18, 0.02)],
    complete: CHIME,
  },
  thock: {
    label: "Thock",
    description: "Deep, satisfying knock",
    pro: true,
    keypress: [noise("lowpass", 900, 0.7, 0.05), tone(190, 0.35, 0.07, { to: 110 })],
    complete: CHIME,
  },
  clicky: {
    label: "Clicky",
    description: "Crisp mechanical click",
    pro: true,
    keypress: [
      noise("bandpass", 4200, 0.6, 0.018, 1.2),
      tone(2100, 0.04, 0.012, { wave: "square", to: 1700 }),
    ],
    complete: CHIME,
  },
  typewriter: {
    label: "Typewriter",
    description: "Keys and a margin bell",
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
    description: "Bright stone taps",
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

/**
 * How loud and how high one keypress is. Keys vary slightly so fast typing
 * never sounds like a machine gun; musical packs stay in tune instead.
 */
export function keyVoicing(
  id: SoundPackId,
  key: SoundKey,
  count: number,
  random: () => number = Math.random
): { pitch: number; level: number } {
  const melody = id === "off" ? undefined : SOUND_PACKS[id].melody;
  const level = key === "backspace" ? 0.6 : key === "space" ? 1.1 : 1;
  if (melody) {
    const note = melody[count % melody.length] ?? 1;
    // The space bar plays the bass note under the tune.
    return { pitch: key === "space" ? 0.5 : note, level };
  }
  const base = key === "space" ? 0.74 : key === "backspace" ? 1.15 : 1;
  return {
    pitch: base * (0.96 + random() * 0.08),
    level: level * (0.9 + random() * 0.2),
  };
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
    // A gain node starts at 1. If the source starts a sample before the first
    // automation point, that sample would play at full volume as a loud click.
    gain.gain.value = layer.gain * volume;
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
