// Records the 3D view to a video file for sharing: renders at a fixed social-media resolution, burns in
// the titles drawn by `overlay`, and captures the mixed sound. MP4 where the browser can, WebM otherwise.

import type { Stage } from "./stage";

export const FORMATS = {
  vertical: { width: 1080, height: 1920, label: "9:16" },
  landscape: { width: 1920, height: 1080, label: "16:9" },
  square: { width: 1080, height: 1080, label: "1:1" },
} as const;

/** Resolution: 1 for 1080p, 2 for 4K (each side doubled). */
export type VideoScale = 1 | 2;
export type VideoFormat = keyof typeof FORMATS;

/** Draws titles over a frame: (context, width, height, seconds since the start). */
export type Overlay = (ctx: CanvasRenderingContext2D, width: number, height: number, seconds: number) => void;

export interface Recording {
  blob: Blob;
  name: string;
  seconds: number;
}

function pickMime(): string {
  const options = [
    "video/mp4;codecs=avc1.640028,mp4a.40.2",
    "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
    "video/mp4",
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm",
  ];
  return options.find((m) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(m)) ?? "video/webm";
}

interface Session {
  format: VideoFormat;
  scale: VideoScale;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  overlay: Overlay;
  filename: string;
  media: MediaRecorder;
  mime: string;
  chunks: Blob[];
  startedAt: number;
}

export class Recorder {
  private session: Session | null = null;

  constructor(private readonly stage: Stage) {
    stage.onResize(() => {
      if (this.session) this.fitPreview(this.session.format);
    });
  }

  get active(): boolean {
    return this.session !== null;
  }

  start(
    format: VideoFormat,
    { audio = null, overlay = () => undefined, filename = "recording", scale = 1 }: { audio?: MediaStream | null; overlay?: Overlay; filename?: string; scale?: VideoScale } = {},
  ): void {
    const width = FORMATS[format].width * scale;
    const height = FORMATS[format].height * scale;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("No 2D canvas for recording");
    // Render the scene at exactly the video's resolution and aspect.
    const { renderer, composer, camera } = this.stage;
    renderer.setPixelRatio(1);
    renderer.setSize(width, height, false);
    composer.setPixelRatio(1);
    composer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    this.fitPreview(format);
    const stream = canvas.captureStream(30);
    if (audio) for (const track of audio.getAudioTracks()) stream.addTrack(track);
    const mime = pickMime();
    const chunks: Blob[] = [];
    // 14 Mbit/s at 1080p, about three times that at 4K.
    const media = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: scale === 2 ? 45_000_000 : 14_000_000, audioBitsPerSecond: 192_000 });
    media.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    media.start(250);
    this.session = { format, scale, canvas, ctx, overlay, filename, media, mime, chunks, startedAt: performance.now() };
  }

  /** Letterbox the live canvas so the preview shows exactly what is being recorded. */
  private fitPreview(format: VideoFormat): void {
    const { width, height } = FORMATS[format];
    const scale = Math.min(window.innerWidth / width, window.innerHeight / height);
    const el = this.stage.canvas;
    el.style.width = `${width * scale}px`;
    el.style.height = `${height * scale}px`;
    el.style.left = `${(window.innerWidth - width * scale) / 2}px`;
    el.style.top = `${(window.innerHeight - height * scale) / 2}px`;
    el.style.right = el.style.bottom = "auto";
  }

  /** Call right after the frame is rendered: the WebGL buffer is still valid in the same task. */
  capture(): void {
    const s = this.session;
    if (!s) return;
    s.ctx.drawImage(this.stage.canvas, 0, 0, s.canvas.width, s.canvas.height);
    s.overlay(s.ctx, s.canvas.width, s.canvas.height, (performance.now() - s.startedAt) / 1000);
  }

  /** Stops, downloads the file, and returns it. */
  async stop(): Promise<Recording | null> {
    const s = this.session;
    if (!s) return null;
    this.session = null;
    const done = new Promise<void>((resolve) => {
      s.media.onstop = () => resolve();
    });
    s.media.stop();
    await done;
    const blob = new Blob(s.chunks, { type: s.mime.split(";")[0] });
    const ext = s.mime.startsWith("video/mp4") ? "mp4" : "webm";
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${s.filename}-${FORMATS[s.format].label.replace(":", "x")}${s.scale === 2 ? "-4k" : ""}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    // Back to the window's own size.
    const el = this.stage.canvas;
    el.style.width = el.style.height = el.style.left = el.style.top = el.style.right = el.style.bottom = "";
    this.stage.fitWindow();
    return { blob, name: a.download, seconds: (performance.now() - s.startedAt) / 1000 };
  }
}
