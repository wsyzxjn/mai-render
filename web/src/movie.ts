import type { Input, WrappedCanvas } from "mediabunny";

export type UploadMovieFrame = (canvas: WrappedCanvas["canvas"]) => void;

// Frames decoded ahead of the render. Rendering only waits when decoding falls behind.
const AHEAD = 4;

export class ExportMovie {
  private upload?: UploadMovieFrame;
  private startFrame?: number;
  private queue: WrappedCanvas[];
  // The latest frame due for upload, held until the frame after it shows it is the newest.
  private due?: WrappedCanvas;
  private ended = false;
  private closed = false;
  private failure?: unknown;
  private spaceFreed?: () => void;
  private frameAdded?: () => void;

  private constructor(
    private input: Input,
    private frames: AsyncGenerator<WrappedCanvas, void, unknown>,
    private initial: WrappedCanvas | null,
    next: WrappedCanvas | undefined,
    private origin: number,
    // Seconds of video after the chart's start, as reported to the game.
    readonly duration: number,
  ) {
    this.queue = next ? [next] : [];
    this.ended = !next;
  }

  static async prepare(file: Blob, size: number, offset: number) {
    const { ALL_FORMATS, BlobSource, CanvasSink, Input } = await import("mediabunny");
    const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
    try {
      const track = await input.getPrimaryVideoTrack();
      if (!track || !(await track.canDecode())) throw new Error("浏览器无法解码此背景视频");
      const first = await track.getFirstTimestamp();
      const origin = first + offset;
      const duration = Math.max(0, (await track.computeDuration()) - origin);
      const sink = new CanvasSink(track, {
        width: size,
        height: size,
        fit: "contain",
        // The sink redraws its canvases in turn: room for the queued frames and the one awaiting upload.
        poolSize: AHEAD + 1,
      });
      const frames = sink.canvases(Math.max(first, origin));
      const initial =
        offset < 0
          ? null
          : offset > 0
            ? await sink.getCanvas(origin)
            : (await frames.next()).value || null;
      const next = (await frames.next()).value || undefined;
      if (!initial && !next) throw new Error("背景视频没有可用画面");
      return new ExportMovie(input, frames, initial, next, origin, duration);
    } catch (error) {
      input.dispose();
      throw error;
    }
  }

  bind(upload: UploadMovieFrame, canvas: HTMLCanvasElement) {
    this.upload = upload;
    if (this.initial) {
      upload(this.initial.canvas);
      this.initial = null;
    } else {
      const black = new OffscreenCanvas(canvas.width, canvas.height);
      black.getContext("2d", { alpha: false });
      upload(black);
    }
    // Decode ahead only once the initial canvas is uploaded: the sink reuses it.
    void this.decode();
  }

  // Uploads the frame shown after this render. Returns a promise only when the render must wait for decoding.
  prepareNext(index: number, fps: number) {
    if (!this.upload) return;
    this.startFrame ??= index;
    return this.take(this.origin + (index + 1 - this.startFrame) / fps + 0.000001);
  }

  private take(timestamp: number): Promise<void> | undefined {
    if (this.failure) return Promise.reject(this.failure);
    while (this.queue.length && this.queue[0].timestamp <= timestamp) {
      this.due = this.queue.shift();
      this.spaceFreed?.();
    }
    if (!this.queue.length && !this.ended)
      return new Promise<void>((resolve) => (this.frameAdded = resolve)).then(() =>
        this.take(timestamp),
      );
    if (this.due) {
      this.upload!(this.due.canvas);
      this.due = undefined;
    }
  }

  private async decode() {
    try {
      while (!this.closed) {
        if (this.queue.length >= AHEAD) {
          await new Promise<void>((resolve) => (this.spaceFreed = resolve));
          continue;
        }
        const { value } = await this.frames.next();
        if (!value || this.closed) break;
        this.queue.push(value);
        this.frameAdded?.();
      }
    } catch (error) {
      this.failure = error;
    }
    this.ended = true;
    this.frameAdded?.();
  }

  dispose() {
    this.closed = true;
    this.spaceFreed?.();
    this.input.dispose();
  }
}
