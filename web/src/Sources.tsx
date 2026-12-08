import { Card, CardHeader, CardPanel, CardTitle } from "./components/ui/card";
import { OptionSelect } from "./OptionSelect";
import { useEffect, useState } from "react";
import { Check, LibraryBig, Search, Upload } from "lucide-react";
import { readChartArchive, type ChartFiles } from "./chartArchive";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./components/ui/tabs";
import {
  difficulties,
  readMaidata,
  searchSongs,
  selectChart,
  shortNames,
  uploadedChart,
  type Chart,
  type Song,
} from "./charts";

type Change = (chart: Chart | null) => void;

function Library({ selected, choose }: { selected: Chart | null; choose: Change }) {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState<Song[]>([]);
  const [message, setMessage] = useState("");
  const search = query.trim();
  useEffect(() => {
    setSongs([]);
    if (!search) {
      setMessage("");
      return;
    }
    setMessage("正在搜索…");
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const { items, total } = await searchSongs(search, 40);
        if (cancelled) return;
        setSongs(items);
        setMessage(
          !total
            ? "没有找到曲目"
            : total > items.length
              ? `显示前 ${items.length} 首，共 ${total} 首`
              : "",
        );
      } catch (error) {
        if (!cancelled) setMessage(`搜索失败 · ${error instanceof Error ? error.message : error}`);
      }
    }, 220);
    return () => {
      clearTimeout(timer);
      cancelled = true;
    };
  }, [search]);
  return (
    <>
      <search className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute start-3.5 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          className="bg-card [&>input]:min-h-11 [&>input]:ps-9 [&>input]:placeholder:text-muted-foreground"
          type="search"
          name="search"
          aria-label="搜索曲名、曲师或 ID"
          placeholder="搜索曲名、曲师或 ID"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </search>
      {songs.length > 0 && (
        <ul className="mt-2 grid max-h-72 divide-y overflow-y-auto px-0.5">
          {songs.map((song) => (
            <li
              key={song.id}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2.5 py-3"
            >
              <img
                src={song.cover}
                alt=""
                loading="lazy"
                width="44"
                height="44"
                className="aspect-square rounded-md bg-muted object-cover"
              />
              <div className="min-w-0">
                <p className="text-sm font-medium [overflow-wrap:anywhere]">{song.title}</p>
                <small className="text-muted-foreground">
                  {song.artist} · {song.id}
                </small>
              </div>
              <div className="col-span-full flex flex-wrap gap-1.5">
                {song.difficulties.map((level) => {
                  const active =
                    selected?.kind === "library" &&
                    selected.musicId === song.musicId &&
                    selected.difficulty === level.diff;
                  return (
                    <Button
                      key={level.diff}
                      variant={active ? "default" : "outline"}
                      size="sm"
                      className="min-h-8 max-sm:min-h-11 pointer-coarse:min-h-11"
                      aria-pressed={active}
                      disabled={!level.notes}
                      title={level.notes ? level.designer : "没有可用谱面"}
                      onClick={() => choose(selectChart(song, level))}
                    >
                      {active && <Check className="size-3" aria-hidden="true" />}
                      {shortNames[level.diff]} {level.displayLevel}
                    </Button>
                  );
                })}
              </div>
            </li>
          ))}
        </ul>
      )}
      {message && (
        <p className="mt-2 text-sm text-muted-foreground" role="status">
          {message}
        </p>
      )}
    </>
  );
}

function FileField({
  label,
  accept,
  onFile,
}: {
  label: string;
  accept: string;
  onFile: (file?: File) => void;
}) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium">
      {label}
      <Input
        className="min-w-0 bg-card [&>input]:min-h-11 [&>input]:leading-[2.75rem]"
        nativeInput
        type="file"
        accept={accept}
        onChange={(e) => onFile(e.target.files?.[0])}
      />
    </label>
  );
}

function UploadSource({ choose }: { choose: Change }) {
  const [chartFile, setChartFile] = useState<File>();
  const [manual, setManual] = useState<ChartFiles>({});
  const [imported, setImported] = useState<ChartFiles>({});
  const [inputVersion, setInputVersion] = useState(0);
  const [data, setData] = useState<ReturnType<typeof readMaidata>>();
  const [slot, setSlot] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [jacket, setJacket] = useState<string>();
  const audio = manual.audio ?? imported.audio;
  const cover = manual.cover ?? imported.cover;
  const movie = manual.movie ?? imported.movie;
  const archive = !!chartFile && /\.zip$/i.test(chartFile.name);
  useEffect(() => {
    if (!cover) {
      setJacket(undefined);
      return;
    }
    const url = URL.createObjectURL(cover);
    setJacket(url);
    return () => URL.revokeObjectURL(url);
  }, [cover]);
  useEffect(() => {
    let active = true;
    setData(undefined);
    setImported({});
    setError("");
    setSlot(0);
    setLoading(!!chartFile);
    if (chartFile) {
      const content = archive
        ? readChartArchive(chartFile)
        : chartFile.text().then((text) => ({ text }));
      void content
        .then(
          ({ text, ...files }) => {
            if (!active) return;
            const parsed = readMaidata(text);
            setData(parsed);
            setImported(files);
            setSlot(parsed.slots.at(-1) ?? 0);
            if (!parsed.slots.length) setError("没有找到 BASIC 至 Re:MASTER 的谱面");
          },
          (error) => {
            if (active) setError(error instanceof Error ? error.message : "无法读取谱面文件");
          },
        )
        .finally(() => {
          if (active) setLoading(false);
        });
    }
    return () => {
      active = false;
    };
  }, [chartFile, archive]);
  useEffect(() => {
    choose(
      !loading && data && slot && audio
        ? uploadedChart(data, slot, audio, cover, jacket, movie)
        : null,
    );
  }, [data, slot, audio, cover, jacket, movie, loading, choose]);
  return (
    <div className="grid gap-3">
      <FileField
        label="谱面或 ZIP"
        accept=".txt,.zip,text/plain,application/zip"
        onFile={(file) => {
          setData(undefined);
          setChartFile(file);
          if (file && /\.zip$/i.test(file.name)) {
            setManual({});
            setInputVersion((version) => version + 1);
          }
        }}
      />
      <fieldset key={inputVersion} className="grid min-w-0 gap-3 border-t pt-3">
        <legend className="sr-only">谱面资源</legend>
        <FileField
          label="音频文件"
          accept="audio/*,.mp3,.ogg,.wav,.m4a"
          onFile={(audio) => setManual((files) => ({ ...files, audio }))}
        />
        <FileField
          label="曲绘（可选）"
          accept="image/png,image/jpeg"
          onFile={(cover) => setManual((files) => ({ ...files, cover }))}
        />
        <FileField
          label="背景视频（可选）"
          accept="video/*,.mp4,.webm,.m4v,.mkv"
          onFile={(movie) => setManual((files) => ({ ...files, movie }))}
        />
      </fieldset>
      {archive && !error && (
        <p
          role="status"
          className="rounded-lg bg-accent px-3 py-2 text-sm text-accent-foreground [overflow-wrap:anywhere]"
        >
          {loading
            ? "正在读取 ZIP…"
            : [
                audio ? `音频 ${audio.name}` : "请补充音频文件",
                ...(cover ? [`曲绘 ${cover.name}`] : []),
                ...(movie ? [`背景视频 ${movie.name}`] : []),
              ].join(" · ")}
        </p>
      )}
      {data && slot > 0 && (
        <OptionSelect
          label="谱面难度"
          value={slot}
          onChange={setSlot}
          items={data.slots.map((n) => ({
            value: n,
            label: `${difficulties[n - 2]} ${data.fields[`lv_${n}`] ?? ""}`,
          }))}
        />
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive-foreground">
          {error}
        </p>
      )}
    </div>
  );
}

export function Sources({ onPick }: { onPick: Change }) {
  const [tab, setTab] = useState("library");
  const [library, setLibrary] = useState<Chart | null>(null);
  const [upload, setUpload] = useState<Chart | null>(null);
  useEffect(() => {
    onPick(tab === "library" ? library : upload);
  }, [tab, library, upload, onPick]);
  return (
    <Card className="min-w-0" render={<section />}>
      <CardHeader className="px-4 max-sm:pt-4 sm:px-6">
        <CardTitle render={<h2 />}>谱面来源</CardTitle>
      </CardHeader>
      <CardPanel className="px-4 max-sm:pb-4 sm:px-6">
        <Tabs className="gap-3" value={tab} onValueChange={(value) => setTab(String(value))}>
          <TabsList className="w-full bg-secondary text-muted-foreground" aria-label="谱面来源">
            <TabsTab className="min-h-11 basis-0 text-sm data-active:text-primary" value="library">
              <LibraryBig aria-hidden="true" />
              落雪曲库
            </TabsTab>
            <TabsTab className="min-h-11 basis-0 text-sm data-active:text-primary" value="upload">
              <Upload aria-hidden="true" />
              本地上传
            </TabsTab>
          </TabsList>
          <TabsPanel value="library" keepMounted>
            <Library selected={library} choose={setLibrary} />
          </TabsPanel>
          <TabsPanel value="upload" keepMounted>
            <UploadSource choose={setUpload} />
          </TabsPanel>
        </Tabs>
      </CardPanel>
    </Card>
  );
}
