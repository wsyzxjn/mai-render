import { cue, cues, decoder, mix, SAMPLE_RATE, type AudioSegment } from "./audio";
import { convertSimai, lxnsMedia, sameCounts, shortNames, type Chart } from "./charts";
import { ExportMovie, type UploadMovieFrame } from "./movie";
import type { ExportResolution } from "./resolutions";

export type PlayOption = {
  key: string;
  group: string;
  label: string;
  default: number;
  values: string[];
};
export type EncodingQuality = "high" | "medium" | "low";
type Report = {
  frames: number;
  fps: number;
  segments: AudioSegment[];
  achievement: number;
  miss: number;
};
type PlayerEvent =
  | { phase: "ready"; options: PlayOption[] }
  | { phase: "started"; bank: string }
  | { phase: "error"; message: string }
  | ({ phase: "done" } & Report);
type Unity = { SendMessage(object: string, method: string, value: string): void };
type Build = {
  dataUrl: string;
  primaryDataUrls?: string[];
  secondaryDataUrls?: string[];
  frameworkUrl: string;
  codeUrl: string;
  companyName: string;
  productName: string;
  productVersion: string;
};
declare global {
  interface Window {
    unityBuild: Build;
    createUnityInstance(
      canvas: HTMLCanvasElement,
      config: object,
      progress: (fraction: number) => void,
    ): Promise<Unity>;
    autoplayExportFrame(index: number, resume: () => void): boolean;
    autoplayExportMovieDuration(): number;
    autoplayExportStartMovie(upload: UploadMovieFrame): void;
  }
}
export type PlayerStatus = {
  phase: "loading" | "ready" | "preparing" | "rendering" | "finishing" | "done" | "error";
  message: string;
  progress?: number;
  retry?: boolean;
  result?: { url: string; filename: string; size: string };
};
export const initialStatus: PlayerStatus = {
  phase: "loading",
  message: "正在启动引擎",
  progress: 0,
};
function timecode(seconds: number) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${(seconds % 60).toFixed(1).padStart(4, "0")}`;
}

async function createRun(
  canvas: HTMLCanvasElement,
  { width, height }: ExportResolution,
  fps: number,
  level: EncodingQuality,
) {
  if (!window.VideoEncoder || !window.AudioEncoder)
    throw new Error("当前浏览器不支持 WebCodecs 编码");
  const {
    AudioBufferSource,
    BufferTarget,
    CanvasSource,
    Mp4OutputFormat,
    Output,
    Quality,
    getFirstEncodableAudioCodec,
    getFirstEncodableVideoCodec,
  } = await import("mediabunny");
  const quality = new Quality(level);
  const codec = await getFirstEncodableVideoCodec(["avc", "hevc", "vp9", "av1"], {
    width,
    height,
    frameRate: fps,
    quality,
  });
  const audioCodec = await getFirstEncodableAudioCodec(["aac", "opus"], {
    numberOfChannels: 2,
    sampleRate: SAMPLE_RATE,
    quality,
  });
  if (!codec)
    throw new Error(`浏览器无法编码 ${width} × ${height} · ${fps} fps，请降低分辨率或帧率`);
  if (!audioCodec) throw new Error("浏览器没有可用的 MP4 音频编码器");
  const output = new Output({
    format: new Mp4OutputFormat({ fastStart: "in-memory" }),
    target: new BufferTarget(),
  });
  const video = new CanvasSource(canvas, {
    codec,
    quality,
    hardwareAcceleration: "prefer-hardware",
    ...(width !== height
      ? { transform: { width, height, fit: "contain" as const, alpha: "discard" as const } }
      : {}),
  });
  const audio = new AudioBufferSource({ codec: audioCodec, quality });
  output.addVideoTrack(video, { frameRate: fps });
  output.addAudioTrack(audio);
  await output.start();
  return {
    width,
    height,
    fps,
    output,
    video,
    audio,
    codec,
    frames: 0,
    pending: 0,
    last: Promise.resolve(),
    resume: null as (() => void) | null,
    waitingForMovie: false,
    started: 0,
    tick: 0,
    expected: 0,
    shifts: new Map<string, number>(),
  };
}

function imageData(file: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

// Resolves to undefined when the file does not exist.
async function download(url: string, label: string) {
  const response = await fetch(url);
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`${label}下载失败（HTTP ${response.status}）`);
  return response.blob();
}

type ExportRun = Awaited<ReturnType<typeof createRun>>;

export class ExportPlayer {
  private unity?: Unity;
  private run?: ExportRun;
  private chart?: Chart;
  private music?: AudioBuffer;
  private movie?: ExportMovie;
  private movieNotice?: string;
  private entered = false;
  private offset = 0;
  private clicked = 0;
  private ready = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private status: (s: PlayerStatus) => void,
    private options: (o: PlayOption[]) => void,
  ) {}

  async load() {
    window.addEventListener("autoplayexport", (event) => {
      const detail: PlayerEvent = (event as CustomEvent<PlayerEvent>).detail;
      switch (detail.phase) {
        case "ready":
          this.ready = true;
          this.options(detail.options);
          this.status({ phase: "ready", message: "引擎就绪" });
          break;
        case "started": {
          const run = this.run;
          if (!run) break;
          this.entered = true;
          const key = `${detail.bank}/0`;
          if (this.music) {
            cues.set(key, Promise.resolve(this.music));
            run.shifts.set(key, this.offset);
          }
          cue(key).then(
            (buffer) => {
              run.expected = buffer.duration + 8;
            },
            () => {},
          );
          break;
        }
        case "done":
          void this.finish(detail);
          break;
        case "error":
          this.fail(detail.message, !!this.run && !this.entered);
          break;
      }
    });
    window.autoplayExportFrame = (index, resume) => this.capture(index, resume);
    window.autoplayExportMovieDuration = () => (this.movie ? this.movie.duration * 1000 : 0);
    window.autoplayExportStartMovie = (upload) => this.movie?.bind(upload, this.canvas);
    try {
      const build = window.unityBuild;
      const loader = document.querySelector<HTMLScriptElement>("#unity-loader")!;
      const version = new URL(loader.src).searchParams.get("v");
      const versioned = (path: string) => path + "?v=" + version;
      const data = build.primaryDataUrls
        ? {
            primaryDataUrls: build.primaryDataUrls.map(versioned),
            secondaryDataUrls: build.secondaryDataUrls?.map(versioned) ?? [],
          }
        : { dataUrl: versioned(build.dataUrl) };
      const cached = new Set(Object.values(data).flat());
      this.unity = await window.createUnityInstance(
        this.canvas,
        {
          ...build,
          ...data,
          frameworkUrl: versioned(build.frameworkUrl),
          codeUrl: versioned(build.codeUrl),
          streamingAssetsUrl: "StreamingAssets",
          matchWebGLToCanvasSize: false,
          devicePixelRatio: 1,
          cacheControl: (url: string) =>
            cached.has(url) && version
              ? "immutable"
              : /\.bundle(?:$|\?)/.test(url) || cached.has(url)
                ? "must-revalidate"
                : "no-store",
        },
        (progress) => {
          if (!this.ready) this.status({ phase: "loading", message: "正在加载引擎", progress });
        },
      );
    } catch (error) {
      this.fail(error, false);
    }
  }

  private fail(error: unknown, retry: boolean) {
    this.movie?.dispose();
    this.movie = undefined;
    void this.run?.output.cancel().catch(() => {});
    this.run = undefined;
    this.ready = retry;
    this.status({
      phase: "error",
      message: error instanceof Error ? error.message : String(error),
      retry,
    });
  }

  async start(
    chart: Chart,
    resolution: ExportResolution,
    fps: number,
    quality: EncodingQuality,
    options: Record<string, number>,
  ) {
    if (!this.ready || !this.unity) return;
    this.ready = false;
    this.entered = false;
    this.music = undefined;
    this.offset = 0;
    this.movieNotice = undefined;
    this.chart = chart;
    this.clicked = performance.now();
    this.status({ phase: "preparing", message: "正在载入谱面" });
    try {
      const job = { fps, options, difficulty: chart.difficulty, renderSize: resolution.height };
      let movieFile: Blob | undefined;
      if (chart.kind === "library") {
        const media = lxnsMedia(chart.musicId);
        this.status({ phase: "preparing", message: "正在下载落雪谱面与音频" });
        const [text, audio, cover] = await Promise.all([
          download(media.chart, "谱面"),
          download(media.audio, "音频"),
          download(media.jacket, "曲绘"),
        ]);
        if (!text || !audio) throw new Error("落雪没有此曲的谱面或音频");
        const data = await convertSimai(await text.text(), chart.difficulty);
        if (
          data.metadata.firstMs ||
          data.noteOverrides.some((n) => n.hiSpeed !== 1 || n.starSpin || n.headlessMode === 2)
        )
          throw new Error("此谱面需要 MA2 无法表示的单音符速度或星星转速");
        if (!sameCounts(data.counts, chart.notes)) {
          console.warn("MA2", data.counts, "LXNS", chart.notes);
          throw new Error("转换后的音符数与落雪公布的数量不一致");
        }
        Object.assign(job, {
          musicId: chart.musicId,
          music: { ...chart.music, ma2: data.ma2, jacket: cover ? await imageData(cover) : null },
        });
        this.music = await decoder.decodeAudioData(await audio.arrayBuffer());
        this.status({ phase: "preparing", message: "正在载入落雪背景视频" });
        try {
          movieFile = await download(media.movie, "背景视频");
          if (!movieFile) this.movieNotice = "曲目暂无背景视频";
        } catch (error) {
          this.movieNotice = `落雪背景视频加载失败：${error instanceof Error ? error.message : String(error)}`;
        }
      } else {
        const data = await convertSimai(chart.text, chart.difficulty);
        if (data.noteOverrides.length) console.warn("MA2 无法表示自定义单音符速度和星星转速");
        const jacket = chart.cover ? await imageData(chart.cover) : null;
        Object.assign(job, { music: { ...chart.music, ma2: data.ma2, jacket } });
        this.offset = data.metadata.chartOffsetMs / 1000;
        this.music = await decoder.decodeAudioData(await chart.audio.arrayBuffer());
        movieFile = chart.movie;
      }
      if (movieFile) {
        this.status({ phase: "preparing", message: "正在准备背景视频" });
        try {
          this.movie = await ExportMovie.prepare(movieFile, resolution.height, this.offset);
          this.movieNotice = "已合成背景视频";
        } catch (error) {
          const message = `背景视频无法读取：${error instanceof Error ? error.message : String(error)}`;
          if (chart.kind === "upload") throw new Error(message);
          this.movieNotice = message;
        }
      }
      this.run = await createRun(this.canvas, resolution, fps, quality);
      this.unity.SendMessage("Autoplay Export", "Submit", JSON.stringify(job));
    } catch (error) {
      this.fail(error, true);
    }
  }

  private capture(index: number, resume: () => void) {
    const run = this.run;
    if (!run) return true;
    const now = performance.now();
    if (!run.started) {
      if (this.canvas.width !== run.height || this.canvas.height !== run.height) {
        this.fail(new Error(`Unity 未能设置 ${run.height} × ${run.height} 的渲染尺寸`), false);
        return false;
      }
      run.started = now;
    }
    run.frames = index + 1;
    const seconds = run.frames / run.fps;
    if (now - run.tick >= 200) {
      run.tick = now;
      const speed = seconds / ((now - run.started) / 1000);
      this.status({
        phase: "rendering",
        message: `${timecode(seconds)} · ${run.frames} 帧 · ${run.codec.toUpperCase()}${Number.isFinite(speed) ? ` · ${speed.toFixed(1)}× 实时` : ""}`,
        progress: run.expected ? Math.min(0.99, seconds / run.expected) : undefined,
      });
    }
    run.pending++;
    run.last = run.video.add(index / run.fps, 1 / run.fps).then(() => {
      run.pending--;
      this.resumeWhenReady(run);
    });
    run.last.catch((error) => {
      if (this.run === run) this.fail(error, false);
    });
    const movieFrame = this.movie?.prepareNext(index, run.fps);
    if (run.pending < 6 && !movieFrame) return true;
    run.resume = resume;
    if (movieFrame) {
      run.waitingForMovie = true;
      void movieFrame.then(
        () => {
          run.waitingForMovie = false;
          this.resumeWhenReady(run);
        },
        (error) => {
          if (this.run === run) this.fail(error, false);
        },
      );
    }
    return false;
  }

  private resumeWhenReady(run: ExportRun) {
    if (this.run !== run || !run.resume || run.pending >= 6 || run.waitingForMovie) return;
    const resume = run.resume;
    run.resume = null;
    resume();
  }

  private async finish(report: Report) {
    const run = this.run;
    if (!run || !this.chart) return;
    try {
      await run.last;
      const renderSeconds = (performance.now() - run.started) / 1000;
      this.movie?.dispose();
      this.movie = undefined;
      const duration = report.frames / report.fps;
      this.status({ phase: "finishing", message: "正在混音", progress: 1 });
      const { buffer, missing } = await mix(report.segments, duration, run.shifts);
      await run.audio.add(buffer);
      this.status({ phase: "finishing", message: "正在封装 MP4", progress: 1 });
      await run.output.finalize();
      const blob = new Blob([run.output.target.buffer!], { type: "video/mp4" });
      const filename =
        `${this.chart.music.title} [${shortNames[this.chart.difficulty]}].mp4`.replace(
          /[\\/:*?"<>|]/g,
          "_",
        );
      this.status({
        phase: "done",
        progress: 1,
        result: {
          url: URL.createObjectURL(blob),
          filename,
          size: (blob.size / 1048576).toFixed(1) + " MB",
        },
        message: [
          `${timecode(duration)} · ${run.width} × ${run.height} · ${report.frames} 帧 @ ${report.fps} fps · ${run.codec.toUpperCase()}`,
          `渲染与编码 ${renderSeconds.toFixed(1)} 秒 · ${Math.round(report.frames / renderSeconds)} 帧/秒`,
          `总耗时 ${((performance.now() - this.clicked) / 1000).toFixed(1)} 秒 · 达成率 ${report.achievement}% · MISS ${report.miss}`,
          ...(this.movieNotice ? [this.movieNotice] : []),
          ...(missing.length ? ["缺少音频：" + missing.join("、")] : []),
        ].join("\n"),
      });
      this.run = undefined;
    } catch (error) {
      this.fail(error, false);
    }
  }
}
