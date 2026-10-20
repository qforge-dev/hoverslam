// Sound, mixed like a film: real recordings where we have them and synthesis for the rest, each
// normalised to the same loudness, then placed at a calibrated level in dB on three buses (engine,
// ambience, effects) that feed one master with a limiter. Sounds from the vehicle fade with distance
// (inverse distance, about -6 dB per doubling), lose their highs in the air, and arrive late at the
// speed of sound.

const SPEED_OF_SOUND = 343;
// Within this distance sound stays in sync with the picture; only farther away does it arrive late, as
// it would in reality (a booster landing 1 km away is heard about two seconds after it is seen).
const SYNC_RANGE = 300;
const lag = (distance: number) => Math.max(distance - SYNC_RANGE, 0) / SPEED_OF_SOUND;
const db = (x: number) => Math.pow(10, x / 20);

/** Calibrated levels, in dB relative to full scale for a normalised source at its reference distance. */
export const LEVELS = {
  engine: -4, // landing burn at 60 m
  crackle: -18,
  throb: -16,
  ignition: -6,
  windCalm: -32, // what blows past the listener on a calm day
  windStorm: -12, // ... and in a storm
  rush: -14, // air rushing past a booster falling at 250 m/s, at 60 m
  sea: -26,
  seaRough: -16,
  rain: -20,
  legs: -18,
  touchdown: -2,
  rcs: -24,
  explosion: 0,
  splash: -4,
  thunder: -8,
} as const;
const ENGINE_REF = 60; // m at which LEVELS.engine applies

// Real recordings (cut by the app's training/scripts/make_sounds.py; NASA public domain and CC0, see
// sounds/credits.json). trim lifts each clip from its normalised loudness to the reference LEVELS assume.
const CLIPS = {
  engine_near: { file: "engine_near.mp3", trim: 8 },
  engine_far: { file: "engine_far.mp3", trim: 8 },
  engine_rumble: { file: "engine_rumble.mp3", trim: 4 },
  ignition: { file: "ignition.mp3", trim: 2 },
  sonic_boom: { file: "sonic_boom.mp3", trim: 0 },
  explosion: { file: "explosion.mp3", trim: 0 },
} as const;
type ClipName = keyof typeof CLIPS;
const NOISE_RMS = 0.25;

export type Bus = "engine" | "ambience" | "effects";
export type Volume = Bus | "master";

export interface SoundFrame {
  /** Real seconds. */
  time: number;
  /** Throttle times engine on, 0..1, as seen now (sound of it arrives later with distance). */
  thrust: number;
  /** From the listener to the vehicle, m. */
  distance: number;
  airspeed: number;
  windSpeed: number;
  rain: number;
  waveHeight: number;
  /** Whether there is a sea to hear (false at a site on land only). */
  sea?: boolean;
  storm: number;
  /** Playback speed; 0 while paused. */
  timeScale: number;
}

interface Loop {
  src: AudioBufferSourceNode;
  filters: BiquadFilterNode[];
  gain: GainNode;
}

interface Graph {
  ctx: AudioContext;
  white: AudioBuffer;
  pink: AudioBuffer;
  brown: AudioBuffer;
  master: GainNode;
  limiter: DynamicsCompressorNode;
  buses: Record<Bus, GainNode>;
  reverb: ConvolverNode;
  engineAir: BiquadFilterNode;
  engine: Loop;
  crackle: Loop;
  throbGain: GainNode;
  throb: OscillatorNode;
  wind: Loop;
  rush: Loop;
  sea: Loop;
  rain: Loop;
  clips: Partial<Record<ClipName, AudioBuffer>>;
  real: Partial<Record<"engine_near" | "engine_far" | "engine_rumble", { src: AudioBufferSourceNode; gain: GainNode }>>;
  streamOut: MediaStreamAudioDestinationNode | null;
}

function noiseBuffer(ctx: AudioContext, seconds: number, color: "white" | "pink" | "brown"): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (color === "brown") {
      last = (last + 0.02 * w) / 1.02;
      d[i] = last;
    } else if (color === "pink") {
      b0 = 0.997 * b0 + 0.029591 * w;
      b1 = 0.985 * b1 + 0.032534 * w;
      b2 = 0.95 * b2 + 0.048056 * w;
      d[i] = b0 + b1 + b2 + w * 0.1848;
    } else d[i] = w;
  }
  // Normalise every colour to the same RMS so levels mean the same thing for each.
  let sum = 0;
  for (let i = 0; i < len; i++) sum += (d[i] ?? 0) ** 2;
  const k = NOISE_RMS / Math.sqrt(sum / len);
  for (let i = 0; i < len; i++) d[i] = (d[i] ?? 0) * k;
  // Fade the loop seam.
  const fade = Math.min(2048, len >> 4);
  for (let i = 0; i < fade; i++) {
    const a = i / fade;
    d[i] = (d[i] ?? 0) * a;
    d[len - 1 - i] = (d[len - 1 - i] ?? 0) * a;
  }
  return buf;
}

export class Sound {
  enabled = false;
  private g: Graph | null = null;
  private readonly history: [number, number][] = [];
  private readonly volumes: Record<Volume, number> = { master: 1, engine: 1, ambience: 1, effects: 1 };

  /** clipBase: where the recordings are served, e.g. "sounds/". */
  constructor(private readonly clipBase = "sounds/") {}

  /** Starts (or resumes) audio; must be called from a user gesture. */
  start(): void {
    if (this.g) {
      void this.g.ctx.resume();
      this.enabled = true;
      return;
    }
    this.enabled = true;
    const ctx = new AudioContext();
    const white = noiseBuffer(ctx, 4, "white");
    const pink = noiseBuffer(ctx, 4, "pink");
    const brown = noiseBuffer(ctx, 6, "brown");

    // Master: volume, then a brickwall-ish limiter so nothing ever clips.
    const master = ctx.createGain();
    master.gain.value = this.volumes.master;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -3;
    limiter.knee.value = 0;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.15;
    master.connect(limiter).connect(ctx.destination);

    const bus = (name: Bus) => {
      const node = ctx.createGain();
      node.gain.value = this.volumes[name];
      node.connect(master);
      return node;
    };
    const buses: Record<Bus, GainNode> = { engine: bus("engine"), ambience: bus("ambience"), effects: bus("effects") };

    // A short room for the effects bus only, kept well below the dry signal.
    const ir = ctx.createBuffer(2, ctx.sampleRate * 2, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4) * 0.25;
    }
    const reverb = ctx.createConvolver();
    reverb.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = db(-14);
    reverb.connect(wet).connect(buses.effects);

    // Engine bus: roar, crackle and throb share one distance filter (air absorbs highs).
    const engineAir = ctx.createBiquadFilter();
    engineAir.type = "lowpass";
    engineAir.frequency.value = 4000;
    engineAir.connect(buses.engine);
    const throb = ctx.createOscillator();
    throb.type = "sawtooth";
    throb.frequency.value = 38;
    const throbFilter = ctx.createBiquadFilter();
    throbFilter.type = "lowpass";
    throbFilter.frequency.value = 110;
    const throbGain = ctx.createGain();
    throbGain.gain.value = 0;
    throb.connect(throbFilter).connect(throbGain).connect(engineAir);
    throb.start();

    const loop = (buffer: AudioBuffer, filters: [BiquadFilterType, number, number][], destination: AudioNode): Loop => {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.playbackRate.value = 0.95 + Math.random() * 0.1;
      let node: AudioNode = src;
      const nodes: BiquadFilterNode[] = [];
      for (const [type, freq, q] of filters) {
        const f = ctx.createBiquadFilter();
        f.type = type;
        f.frequency.value = freq;
        f.Q.value = q;
        node.connect(f);
        node = f;
        nodes.push(f);
      }
      const gain = ctx.createGain();
      gain.gain.value = 0;
      node.connect(gain).connect(destination);
      src.start(0, Math.random() * buffer.duration);
      return { src, filters: nodes, gain };
    };

    this.g = {
      ctx, white, pink, brown, master, limiter, buses, reverb, engineAir, throb, throbGain,
      engine: loop(brown, [["lowpass", 900, 0.5]], engineAir),
      crackle: loop(white, [["bandpass", 1400, 0.8]], engineAir),
      // Ambience: wind past the listener, rush of air past the vehicle, the sea, rain.
      wind: loop(pink, [["bandpass", 500, 0.6]], buses.ambience),
      rush: loop(pink, [["bandpass", 900, 0.9]], buses.ambience),
      sea: loop(brown, [["lowpass", 600, 0.5]], buses.ambience),
      rain: loop(white, [["highpass", 3000, 0.6]], buses.ambience),
      clips: {},
      real: {},
      streamOut: null,
    };
    void this.loadClips(this.g);
  }

  stop(): void {
    this.enabled = false;
    void this.g?.ctx.suspend();
  }

  setVolume(name: Volume, value: number): void {
    this.volumes[name] = value;
    const g = this.g;
    if (!g) return;
    const node = name === "master" ? g.master : g.buses[name];
    node.gain.setTargetAtTime(value, g.ctx.currentTime, 0.05);
  }

  /** The final mix as a stream, for recording videos with sound. */
  recordingStream(): MediaStream | null {
    const g = this.g;
    if (!g) return null;
    if (!g.streamOut) {
      g.streamOut = g.ctx.createMediaStreamDestination();
      g.limiter.connect(g.streamOut);
    }
    return g.streamOut.stream;
  }

  private async loadClips(g: Graph): Promise<void> {
    await Promise.all(
      (Object.entries(CLIPS) as [ClipName, (typeof CLIPS)[ClipName]][]).map(async ([name, c]) => {
        try {
          const data = await (await fetch(this.clipBase + c.file)).arrayBuffer();
          g.clips[name] = await g.ctx.decodeAudioData(data);
        } catch (err) {
          console.warn(`sound ${name} unavailable, using synthesis`, err);
        }
      }),
    );
    // The real roar: a close pad microphone and a distant one, crossfaded by distance, over a low rumble.
    for (const name of ["engine_near", "engine_far", "engine_rumble"] as const) {
      const buffer = g.clips[name];
      if (!buffer) continue;
      const src = g.ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      const gain = g.ctx.createGain();
      gain.gain.value = 0;
      src.connect(gain).connect(g.engineAir);
      src.start(0, Math.random() * buffer.duration);
      g.real[name] = { src, gain };
    }
  }

  /** Plays a recorded one-shot; returns false when it isn't loaded so the caller can synthesise instead. */
  private play(name: ClipName, level: number, gain = 1, delay = 0, rate = 1): boolean {
    const g = this.g;
    const buffer = g?.clips[name];
    if (!g || !this.enabled || !buffer) return false;
    const t = g.ctx.currentTime + delay;
    const src = g.ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate;
    const out = g.ctx.createGain();
    out.gain.value = db(level + CLIPS[name].trim) * gain;
    src.connect(out).connect(g.buses.effects);
    const wet = g.ctx.createGain();
    wet.gain.value = 0.5;
    out.connect(wet).connect(g.reverb);
    src.start(t);
    return true;
  }

  private set(param: AudioParam, value: number, time = 0.08): void {
    if (this.g) param.setTargetAtTime(value, this.g.ctx.currentTime, time);
  }

  /** Inverse-distance attenuation relative to a reference distance, never louder than at the reference. */
  static distanceGain(distance: number, ref: number): number {
    return ref / Math.max(distance, ref);
  }

  update({ time, thrust, distance, airspeed, windSpeed, rain, waveHeight, sea = true, timeScale }: SoundFrame): void {
    const g = this.g;
    if (!this.enabled || !g) return;
    this.history.push([time, thrust]);
    const heardAt = time - lag(distance);
    while (this.history.length > 2 && (this.history[1]?.[0] ?? Infinity) <= heardAt) this.history.shift();
    const first = this.history[0];
    const heard = first && first[0] <= heardAt ? first[1] : 0;
    const on = timeScale > 0 ? 1 : 0;
    const near = Sound.distanceGain(distance, ENGINE_REF);

    // Engine: louder and brighter with throttle; distance lowers the level and the highs.
    const throttleDb = 20 * Math.log10(0.35 + 0.65 * heard);
    const burning = heard > 0.01 ? on : 0;
    if (g.real.engine_near || g.real.engine_far) {
      // Recorded roar: the close microphone up close, the distant one far away.
      const close = Math.min(Math.max(1 - (distance - 80) / 500, 0), 1);
      const level = db(LEVELS.engine + throttleDb) * near * burning;
      const rate = 0.92 + 0.1 * heard;
      const mix: [keyof Graph["real"], number][] = [["engine_near", Math.sqrt(close)], ["engine_far", Math.sqrt(1 - close)], ["engine_rumble", 0.6]];
      for (const [name, w] of mix) {
        const r = g.real[name];
        if (!r) continue;
        this.set(r.gain.gain, level * w * db(CLIPS[name].trim), 0.03); // a crisp cut when the engine stops
        r.src.playbackRate.setTargetAtTime(rate, g.ctx.currentTime, 0.2);
      }
      this.set(g.engine.gain.gain, 0);
      this.set(g.crackle.gain.gain, 0);
      this.set(g.throbGain.gain, db(LEVELS.throb - 6) * near * burning);
    } else {
      this.set(g.engine.gain.gain, db(LEVELS.engine + throttleDb) * near * burning);
      this.set(g.crackle.gain.gain, db(LEVELS.crackle + throttleDb) * near * burning);
      this.set(g.throbGain.gain, db(LEVELS.throb) * near * burning);
    }
    g.throb.frequency.setTargetAtTime(32 + 12 * heard, g.ctx.currentTime, 0.2);
    this.set(g.engineAir.frequency, 600 + 6000 * Math.pow(near, 0.7), 0.2);

    // Wind at the listener: from calm to storm level with wind speed.
    const w = Math.min(windSpeed / 25, 1);
    this.set(g.wind.gain.gain, db(LEVELS.windCalm + (LEVELS.windStorm - LEVELS.windCalm) * w) * on, 0.4);
    const windFilter = g.wind.filters[0];
    if (windFilter) this.set(windFilter.frequency, 350 + 500 * w, 0.4);
    // Air rushing past the falling vehicle, only audible near it.
    const rush = Math.min(airspeed / 250, 1);
    this.set(g.rush.gain.gain, rush > 0.05 ? db(LEVELS.rush) * rush * near * on : 0, 0.2);
    const rushFilter = g.rush.filters[0];
    if (rushFilter) this.set(rushFilter.frequency, 500 + 1200 * rush, 0.2);
    // Sea: gentle surf, rising with wave height, breathing with the swell.
    const swell = 0.75 + 0.25 * Math.sin(time * 0.6) * Math.sin(time * 0.23);
    const seaDb = LEVELS.sea + (LEVELS.seaRough - LEVELS.sea) * Math.min(waveHeight / 5, 1);
    this.set(g.sea.gain.gain, sea ? db(seaDb) * swell * on : 0, 0.5);
    this.set(g.rain.gain.gain, rain > 0.02 ? db(LEVELS.rain) * Math.sqrt(rain) * on : 0, 0.5);
  }

  // ---------------------------------------------------------------- one-shots on the effects bus

  private burst({ buffer, filter = "lowpass", from = 2000, to = 200, q = 0.7, level = -12, attack = 0.005, decay = 1.5, wet = true, gain = 1 }: {
    buffer?: AudioBuffer; filter?: BiquadFilterType; from?: number; to?: number; q?: number; level?: number; attack?: number; decay?: number; wet?: boolean; gain?: number;
  }): void {
    const g = this.g;
    if (!this.enabled || !g) return;
    const ctx = g.ctx;
    const t = ctx.currentTime;
    const source = buffer ?? g.white;
    const src = ctx.createBufferSource();
    src.buffer = source;
    const f = ctx.createBiquadFilter();
    f.type = filter;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(to, 20), t + decay);
    const out = ctx.createGain();
    const peak = Math.max(db(level) * gain, 1e-4);
    out.gain.setValueAtTime(1e-4, t);
    out.gain.exponentialRampToValueAtTime(peak, t + attack);
    out.gain.exponentialRampToValueAtTime(1e-4, t + decay);
    src.connect(f).connect(out).connect(g.buses.effects);
    if (wet) out.connect(g.reverb);
    src.start(t, Math.random() * (source.duration - decay - 0.2));
    src.stop(t + decay + 0.1);
  }

  private tone({ from = 80, to = 40, type = "sine", level = -12, decay = 0.4, delay = 0, gain = 1 }: {
    from?: number; to?: number; type?: OscillatorType; level?: number; decay?: number; delay?: number; gain?: number;
  }): void {
    const g = this.g;
    if (!this.enabled || !g) return;
    const ctx = g.ctx;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + decay);
    const out = ctx.createGain();
    out.gain.setValueAtTime(1e-4, t);
    out.gain.exponentialRampToValueAtTime(Math.max(db(level) * gain, 1e-4), t + 0.005);
    out.gain.exponentialRampToValueAtTime(1e-4, t + decay);
    o.connect(out).connect(g.buses.effects);
    o.start(t);
    o.stop(t + decay + 0.05);
  }

  /** A short filtered noise hit, at an exact time. */
  private impact({ level, gain = 1, delay = 0, lowpass = null, bandpass = null, q = 0.8, decay = 0.35 }: {
    level: number; gain?: number; delay?: number; lowpass?: number | null; bandpass?: number | null; q?: number; decay?: number;
  }): void {
    const g = this.g;
    if (!g) return;
    const ctx = g.ctx;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = g.white;
    const f = ctx.createBiquadFilter();
    f.type = bandpass ? "bandpass" : "lowpass";
    f.frequency.value = bandpass ?? lowpass ?? 1000;
    f.Q.value = q;
    const out = ctx.createGain();
    out.gain.setValueAtTime(Math.max(db(level) * gain, 1e-4), t);
    out.gain.exponentialRampToValueAtTime(1e-4, t + decay);
    src.connect(f).connect(out).connect(g.buses.effects);
    out.connect(g.reverb);
    src.start(t, Math.random() * 2);
    src.stop(t + decay + 0.05);
  }

  /** Modal synthesis of struck steel: sine partials at inharmonic frequencies, each decaying on its own. */
  private ring(modes: readonly [number, number][], level: number, gain = 1): void {
    const g = this.g;
    if (!g) return;
    const ctx = g.ctx;
    const t = ctx.currentTime;
    const sum = ctx.createGain();
    sum.gain.value = Math.max(db(level) * gain, 1e-4) / Math.sqrt(modes.length);
    sum.connect(g.buses.effects);
    const wet = ctx.createGain();
    wet.gain.value = 0.8;
    sum.connect(wet).connect(g.reverb);
    for (const [freq, decay] of modes) {
      const o = ctx.createOscillator();
      o.frequency.value = freq * (0.98 + Math.random() * 0.04);
      const out = ctx.createGain();
      const amp = 0.4 + Math.random() * 0.6;
      out.gain.setValueAtTime(1e-4, t);
      out.gain.exponentialRampToValueAtTime(amp, t + 0.004);
      out.gain.exponentialRampToValueAtTime(1e-4, t + decay);
      o.connect(out).connect(sum);
      o.start(t);
      o.stop(t + decay + 0.05);
    }
  }

  ignition(distance = 200): void {
    const near = Sound.distanceGain(distance, ENGINE_REF);
    if (this.play("ignition", LEVELS.ignition, near, lag(distance))) return;
    this.burst({ buffer: this.g?.brown, from: 1800, to: 150, level: LEVELS.ignition, gain: near, decay: 1.0, attack: 0.03 });
  }

  /** Landing legs swinging out and locking. */
  legs(distance = 100): void {
    if (lag(distance) > 0) {
      setTimeout(() => this.legs(SYNC_RANGE), lag(distance) * 1000);
      return;
    }
    const near = Sound.distanceGain(distance, 30);
    this.burst({ filter: "highpass", from: 3000, to: 1800, level: LEVELS.legs - 6, gain: near, decay: 0.5, wet: false });
    for (let i = 0; i < 4; i++) {
      this.tone({ from: 230 + Math.random() * 40, to: 100, type: "triangle", level: LEVELS.legs, gain: near, decay: 0.18, delay: 0.45 + i * 0.07 });
    }
  }

  /** Four steel feet hitting a steel deck, the plating ringing, shock absorbers compressing. */
  touchdown(speed = 2, distance = 60): void {
    if (lag(distance) > 0) {
      setTimeout(() => this.touchdown(speed, SYNC_RANGE), lag(distance) * 1000);
      return;
    }
    if (!this.enabled || !this.g) return;
    const k = Math.min(speed / 6, 1); // harder landings hit harder
    const near = Sound.distanceGain(distance, 30);
    const level = LEVELS.touchdown + 6 * k;
    // Four feet, landing a few tens of milliseconds apart.
    const feet = [0, 0.028 + Math.random() * 0.02, 0.055 + Math.random() * 0.03, 0.09 + Math.random() * 0.04];
    feet.forEach((delay, i) => {
      const gain = near * (i === 0 ? 1 : 0.6 + Math.random() * 0.3);
      // The body of the hit: a deep, long impact.
      this.tone({ from: 70 - i * 4, to: 26, level: level - 2, gain, decay: 0.9, delay });
      this.impact({ level: level - 4, gain, delay, lowpass: 900 });
      // A sharp metallic clank of steel feet on steel plate.
      this.impact({ level: level - 12, gain, delay, bandpass: 2600, q: 4, decay: 0.12 });
    });
    // The deck plating rings: inharmonic modes of a large steel plate, each with its own decay.
    this.ring([[61, 2.4], [97, 1.9], [142, 1.6], [211, 1.2], [287, 1.0], [431, 0.7], [613, 0.55], [877, 0.4], [1243, 0.3]], level - 8, near);
    // Shock absorbers compressing in the legs.
    this.burst({ filter: "bandpass", from: 3200, to: 1400, q: 1.2, level: LEVELS.legs - 4, gain: near, decay: 0.7, attack: 0.04 });
  }

  rcs(distance = 60): void {
    this.burst({ filter: "highpass", from: 4500, to: 3500, level: LEVELS.rcs, gain: Sound.distanceGain(distance, 30), decay: 0.25, attack: 0.01, wet: false });
  }

  /** The returning booster's sonic boom, heard as an attempt begins. */
  sonicBoom(distance = 2000): void {
    this.play("sonic_boom", LEVELS.explosion - 4, Math.max(Sound.distanceGain(distance, 1500), 0.4), 0.3);
  }

  /** gain scales the whole sound, e.g. for the many background attempts of a supercut. */
  explosion(distance = 150, gain = 1): void {
    const near = Math.max(Sound.distanceGain(distance, 150), 0.2) * gain;
    if (this.play("explosion", LEVELS.explosion, near, lag(distance))) return;
    setTimeout(() => {
      this.burst({ buffer: this.g?.brown, from: 3000, to: 40, level: LEVELS.explosion, gain: near, decay: 4, attack: 0.004 });
      this.burst({ filter: "bandpass", from: 2500, to: 300, q: 1, level: LEVELS.explosion - 10, gain: near, decay: 1.4 });
      this.tone({ from: 60, to: 25, level: LEVELS.explosion - 4, gain: near, decay: 2.2 });
      for (let i = 0; i < 10; i++) {
        setTimeout(() => this.burst({ filter: "bandpass", from: 1800 + Math.random() * 1500, to: 800, q: 3, level: LEVELS.explosion - 16, gain: near, decay: 0.15, wet: false }), 200 + Math.random() * 2500);
      }
    }, lag(distance) * 1000);
  }

  splash(distance = 150, gain = 1): void {
    const near = Math.max(Sound.distanceGain(distance, 100), 0.2) * gain;
    this.burst({ buffer: this.g?.pink, from: 5000, to: 300, level: LEVELS.splash, gain: near, decay: 2.5, attack: 0.01 });
    this.tone({ from: 70, to: 30, level: LEVELS.splash - 6, gain: near, decay: 1.0 });
  }

  thunder(distance = 3000): void {
    setTimeout(() => {
      this.burst({ buffer: this.g?.brown, from: 900, to: 50, level: LEVELS.thunder, decay: 4.5, attack: 0.25 });
    }, Math.min(distance / SPEED_OF_SOUND, 8) * 1000);
  }
}
