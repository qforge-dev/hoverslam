// Records the 3D view to a video file for sharing: renders at a fixed social-media resolution, burns in the
// titles drawn by `overlay`, and captures the mixed sound. MP4 where the browser can, WebM otherwise.

export const FORMATS = {
  vertical: { width: 1080, height: 1920, label: "9:16" },
  landscape: { width: 1920, height: 1080, label: "16:9" },
};

function pickMime() {
  const options = [
    "video/mp4;codecs=avc1.640028,mp4a.40.2",
    "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
    "video/mp4",
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm",
  ];
  return options.find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) ?? "video/webm";
}

export class Recorder {
  constructor({ renderer, composer, camera, bloom }) {
    Object.assign(this, { renderer, composer, camera, bloom });
    this.active = false;
  }

  start(format, { audio = null, overlay = () => {}, filename = "hoverslam" } = {}) {
    const { width, height } = FORMATS[format];
    this.format = format;
    this.overlay = overlay;
    this.filename = filename;
    this.canvas = document.createElement("canvas");
    this.canvas.width = width;
    this.canvas.height = height;
    this.ctx = this.canvas.getContext("2d");
    // Render the scene at exactly the video's resolution and aspect.
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(width, height, false);
    this.composer.setPixelRatio?.(1);
    this.composer.setSize(width, height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.fitPreview();
    const stream = this.canvas.captureStream(30);
    if (audio) for (const track of audio.getAudioTracks()) stream.addTrack(track);
    this.mime = pickMime();
    this.chunks = [];
    this.media = new MediaRecorder(stream, { mimeType: this.mime, videoBitsPerSecond: 14_000_000, audioBitsPerSecond: 192_000 });
    this.media.ondataavailable = (e) => e.data.size && this.chunks.push(e.data);
    this.media.start(250);
    this.active = true;
    this.startedAt = performance.now();
  }

  // Letterbox the live canvas so the preview shows exactly what is being recorded.
  fitPreview() {
    const { width, height } = FORMATS[this.format];
    const scale = Math.min(window.innerWidth / width, window.innerHeight / height);
    const el = this.renderer.domElement;
    el.style.width = `${width * scale}px`;
    el.style.height = `${height * scale}px`;
    el.style.left = `${(window.innerWidth - width * scale) / 2}px`;
    el.style.top = `${(window.innerHeight - height * scale) / 2}px`;
    el.style.right = el.style.bottom = "auto";
  }

  // Call right after the frame is rendered: the WebGL buffer is still valid in the same task.
  capture() {
    if (!this.active) return;
    const { width, height } = this.canvas;
    this.ctx.drawImage(this.renderer.domElement, 0, 0, width, height);
    this.overlay(this.ctx, width, height, (performance.now() - this.startedAt) / 1000);
  }

  async stop() {
    if (!this.active) return null;
    this.active = false;
    const done = new Promise((resolve) => { this.media.onstop = resolve; });
    this.media.stop();
    await done;
    const blob = new Blob(this.chunks, { type: this.mime.split(";")[0] });
    const ext = this.mime.startsWith("video/mp4") ? "mp4" : "webm";
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${this.filename}-${FORMATS[this.format].label.replace(":", "x")}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    // Back to the window's own size.
    const el = this.renderer.domElement;
    el.style.width = el.style.height = el.style.left = el.style.top = el.style.right = el.style.bottom = "";
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.composer.setPixelRatio?.(Math.min(window.devicePixelRatio, 2));
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    return { blob, name: a.download, seconds: (performance.now() - this.startedAt) / 1000 };
  }
}
