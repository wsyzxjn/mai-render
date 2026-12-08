import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Clapperboard, Disc3, Download, ExternalLink, Film, Music2, RotateCcw } from "lucide-react";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from "./components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "./components/ui/empty";
import { Progress } from "./components/ui/progress";
import { Button, buttonVariants } from "./components/ui/button";
import { Sources } from "./Sources";
import {
  Settings,
  optionValue,
  readPreferences,
  savePreferences,
  type Preferences,
} from "./Settings";
import { difficulties, type Chart } from "./charts";
import { ExportPlayer, initialStatus, type PlayerStatus, type PlayOption } from "./player";
import { DEFAULT_RENDER_SIZE, getExportResolution } from "./resolutions";
import "./index.css";

const phaseName = {
  loading: "引擎加载中",
  ready: "引擎就绪",
  preparing: "载入谱面",
  rendering: "正在渲染",
  finishing: "正在封装",
  done: "导出完成",
  error: "发生错误",
};

function App() {
  const [chart, setChart] = useState<Chart | null>(null);
  const [prefs, setPrefs] = useState(readPreferences);
  const [options, setOptions] = useState<PlayOption[]>([]);
  const [status, setStatus] = useState<PlayerStatus>(initialStatus);
  const canvas = useRef<HTMLCanvasElement>(null);
  const player = useRef<ExportPlayer | null>(null);
  useEffect(() => {
    player.current = new ExportPlayer(canvas.current!, setStatus, setOptions);
    void player.current.load();
  }, []);
  const busy = ["preparing", "rendering", "finishing"].includes(status.phase);
  const canStart = status.phase === "ready" || (status.phase === "error" && status.retry);
  const locked = busy || !!status.result || (status.phase === "error" && !status.retry);
  const preview = status.phase === "rendering" || status.phase === "finishing";
  const resolution = getExportResolution(prefs.resolution);
  const resolutionText = `${resolution.width} × ${resolution.height}`;
  const change = (value: Preferences) => {
    setPrefs(value);
    savePreferences(value);
  };
  const start = () => {
    if (chart && canStart)
      void player.current?.start(
        chart,
        resolution,
        prefs.fps,
        prefs.quality,
        Object.fromEntries(options.map((option) => [option.key, optionValue(option, prefs)])),
      );
  };
  return (
    <main className="mx-auto grid max-w-6xl gap-5 px-4 py-5 sm:gap-7 sm:px-8 sm:py-8">
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b pb-4 sm:pb-5">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground sm:size-11">
            <Disc3 className="size-5 sm:size-6" aria-hidden="true" />
          </span>
          <h1 className="text-[clamp(1.25rem,0.9rem+1.35vw,2rem)] font-semibold tracking-tight">
            MaiRender · 舞萌谱面视频导出
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-secondary px-2.5 py-1.5 text-xs font-medium text-secondary-foreground sm:text-sm">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${status.phase === "error" ? "bg-destructive" : canStart || status.phase === "done" ? "bg-success" : "bg-primary"}`}
            />
            {phaseName[status.phase]}
          </span>
          <a
            className={buttonVariants({ variant: "ghost", size: "sm" })}
            href="https://github.com/wsyzxjn/mai-render"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub 仓库（在新标签页打开）"
          >
            GitHub
            <ExternalLink aria-hidden="true" />
          </a>
        </div>
      </header>
      <div className="export-layout">
        <div className="min-w-0 [grid-area:sources]" inert={locked}>
          <Sources onPick={setChart} />
        </div>
        <Card className="min-w-0 [grid-area:preview]" render={<section aria-label="画面预览" />}>
          <CardHeader className="px-4 max-sm:pt-4 sm:px-6">
            <CardTitle render={<h2 />}>画面预览</CardTitle>
            <CardAction className="text-sm text-muted-foreground tabular-nums">
              {resolutionText}
            </CardAction>
          </CardHeader>
          <CardPanel className="px-4 max-sm:pb-4 sm:px-6">
            <div
              className={`preview-stage relative grid aspect-square place-items-center overflow-hidden rounded-xl text-foreground sm:aspect-[5/4] ${preview || status.result ? "bg-none bg-black" : ""}`}
              style={resolution.width !== resolution.height ? { aspectRatio: "16 / 9" } : undefined}
            >
              <canvas
                className={`pointer-events-none absolute inset-0 m-auto aspect-square h-full max-w-full ${preview ? "" : "invisible"}`}
                ref={canvas}
                id="unity-canvas"
                width={DEFAULT_RENDER_SIZE}
                height={DEFAULT_RENDER_SIZE}
                tabIndex={-1}
                aria-hidden="true"
              />
              {status.result ? (
                <video
                  className="absolute inset-0 size-full object-contain"
                  src={status.result.url}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="导出视频预览"
                />
              ) : (
                !preview &&
                (chart?.jacket ? (
                  <img
                    className="max-h-[72%] max-w-[72%] rounded-lg object-contain shadow-xl"
                    src={chart.jacket}
                    alt={chart.music.title}
                  />
                ) : (
                  <Empty className="p-4 sm:py-8 md:py-8">
                    <EmptyHeader>
                      <EmptyMedia variant="icon">
                        <Music2 />
                      </EmptyMedia>
                      <EmptyTitle>{chart ? chart.music.title : "尚未选择谱面"}</EmptyTitle>
                      {!chart && (
                        <EmptyDescription>搜索曲目并选择难度，或上传本地谱面</EmptyDescription>
                      )}
                    </EmptyHeader>
                  </Empty>
                ))
              )}
            </div>
          </CardPanel>
          {chart && (
            <CardFooter className="px-4 max-sm:py-3 sm:px-6">
              <div className="min-w-0">
                <p className="font-medium [overflow-wrap:anywhere]">{chart.music.title}</p>
                <CardDescription>
                  {[chart.music.artist, difficulties[chart.difficulty], chart.displayLevel]
                    .filter(Boolean)
                    .join(" · ")}
                </CardDescription>
              </div>
            </CardFooter>
          )}
        </Card>
        <div className="min-w-0 [grid-area:settings]" inert={locked}>
          <Settings p={prefs} options={options} change={change} />
        </div>
        <section
          className="grid min-w-0 gap-3 rounded-2xl border bg-card p-4 [grid-area:action] sm:p-5"
          aria-label="视频导出"
        >
          {status.result ? (
            <div className="flex flex-wrap gap-2">
              <Button
                size="lg"
                className="min-h-11 grow"
                render={<a href={status.result.url} download={status.result.filename} />}
              >
                <Download />
                下载 MP4 · {status.result.size}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="min-h-11 grow"
                onClick={() => location.reload()}
              >
                <RotateCcw />
                再导出一首
              </Button>
            </div>
          ) : status.phase === "error" && !status.retry ? (
            <Button size="lg" className="min-h-11" onClick={() => location.reload()}>
              <RotateCcw />
              重新加载
            </Button>
          ) : (
            <Button
              size="lg"
              className="min-h-11"
              aria-busy={busy}
              disabled={!canStart || !chart}
              onClick={start}
            >
              <Clapperboard />
              {busy ? phaseName[status.phase] : "开始导出"}
            </Button>
          )}
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted-foreground tabular-nums">
            <Film className="size-3.5" aria-hidden="true" />
            <span>MP4</span>
            <span>·</span>
            <span>{resolutionText}</span>
            <span>·</span>
            <span>{prefs.fps} fps</span>
          </div>
          {(busy || status.phase === "loading") && (
            <Progress max={1} value={status.progress ?? null} aria-label="处理进度" />
          )}
          {status.phase !== "ready" && (
            <div
              className={`rounded-lg bg-accent px-3 py-2.5 whitespace-pre-line text-sm tabular-nums [overflow-wrap:anywhere] ${status.phase === "error" ? "text-destructive-foreground" : "text-muted-foreground"}`}
              role={status.phase === "error" ? "alert" : "status"}
              aria-live={preview ? "off" : "polite"}
            >
              <span>{status.message}</span>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
