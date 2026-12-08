export const difficulties = ["BASIC", "ADVANCED", "EXPERT", "MASTER", "Re:MASTER"];
export const shortNames = ["BAS", "ADV", "EXP", "MAS", "ReM"];

const LXNS = "https://maimai.lxns.net/api/v0/maimai";
const ASSETS = "https://assets2.lxns.net/maimai";

type NoteCounts = Record<"total" | "tap" | "hold" | "slide" | "touch" | "break", number>;
type Music = {
  title: string;
  artist: string;
  bpm: number;
  designer: string;
  level: number;
  levelDecimal: number;
};
export type Chart = {
  music: Music;
  difficulty: number;
  displayLevel: string;
  jacket?: string;
} & (
  | { kind: "library"; musicId: number; notes: NoteCounts }
  | { kind: "upload"; text: string; audio: File; cover?: File; movie?: File }
);

type Level = {
  diff: number;
  displayLevel: string;
  designer: string;
  level: number;
  levelDecimal: number;
  notes?: NoteCounts;
};
export type Song = {
  id: string;
  musicId: number;
  title: string;
  artist: string;
  cover: string;
  bpm: number;
  difficulties: Level[];
};
type LxnsLevel = {
  difficulty: number;
  level: string;
  level_value: number;
  note_designer?: string;
  is_buddy?: boolean;
  notes?: NoteCounts;
};
type LxnsSong = {
  id: number;
  title: string;
  artist: string;
  bpm: number;
  difficulties: Record<string, LxnsLevel[] | undefined>;
};

// Standard and DX charts share LXNS song IDs. The game numbers DX charts from 10000 and
// shares the audio, jacket and video of the standard chart.
export const lxnsMedia = (musicId: number) => {
  const resource = musicId % 10000;
  return {
    chart: `${ASSETS}/chart/${musicId}.txt`,
    audio: `${ASSETS}/music/${resource}.mp3`,
    jacket: `${ASSETS}/jacket/${resource}.png`,
    movie: `https://maimai-video.lxns.net/${resource}.mp4`,
  };
};

async function loadCatalogue() {
  const response = await fetch(`${LXNS}/song/list?notes=true`);
  if (!response.ok) throw new Error(`落雪曲库 HTTP ${response.status}`);
  const { songs }: { songs: LxnsSong[] } = await response.json();
  return songs
    .flatMap((song) =>
      (["standard", "dx"] as const).flatMap((kind) => {
        const levels = song.difficulties[kind];
        if (!levels?.length) return [];
        const musicId = kind === "dx" ? song.id + 10000 : song.id;
        return [
          {
            id: String(musicId).padStart(6, "0"),
            musicId,
            title: song.title,
            artist: song.artist,
            bpm: song.bpm,
            cover: lxnsMedia(musicId).jacket,
            difficulties: levels.map((level) => {
              const value = Math.round(level.level_value * 10);
              return {
                diff: level.difficulty,
                displayLevel: level.level,
                designer: level.note_designer || "",
                level: value ? Math.floor(value / 10) : parseInt(level.level),
                levelDecimal: value % 10,
                // Buddy charts need two players. Published counts verify the converted chart.
                notes: !level.is_buddy && level.notes && "total" in level.notes ? level.notes : undefined,
              };
            }),
          },
        ];
      }),
    )
    .sort((a, b) => a.musicId - b.musicId);
}

let catalogue: Promise<Song[]> | undefined;

export async function searchSongs(query: string, limit: number) {
  catalogue ??= loadCatalogue().catch((error) => {
    catalogue = undefined;
    throw error;
  });
  const needle = query.toLowerCase();
  const items = (await catalogue).filter((song) =>
    [song.id, song.title, song.artist].some((field) => field.toLowerCase().includes(needle)),
  );
  return { total: items.length, items: items.slice(0, limit) };
}

export function selectChart(song: Song, level: Level): Chart {
  return {
    kind: "library",
    musicId: song.musicId,
    notes: level.notes!,
    jacket: song.cover,
    difficulty: level.diff,
    displayLevel: level.displayLevel,
    music: {
      title: song.title,
      artist: song.artist,
      bpm: Math.round(Number(song.bpm)) || 120,
      level: level.level,
      levelDecimal: level.levelDecimal,
      designer: level.designer,
    },
  };
}

function noteCounts(ma2: string) {
  const counts: NoteCounts = { total: 0, tap: 0, hold: 0, slide: 0, touch: 0, break: 0 };
  const tags = new Map<string, number>();
  for (const line of ma2.split(/\r?\n/)) {
    const tag = line.split("\t", 1)[0];
    tags.set(tag, (tags.get(tag) ?? 0) + 1);
  }
  const kinds: Record<string, keyof NoteCounts> = {
    TAP: "tap",
    STR: "tap",
    HLD: "hold",
    THO: "hold",
    TTP: "touch",
  };
  for (const [tag, count] of tags) {
    const prefix = tag.slice(0, 2);
    // CN slide continuations share the judgement of their parent slide.
    if (prefix === "BR" || prefix === "BX") counts.break += count;
    else if (prefix === "NM" || prefix === "EX") counts[kinds[tag.slice(2)] ?? "slide"] += count;
    else continue;
    counts.total += count;
  }
  return { counts, tags };
}

// Converts simai with the client's chart converter, shipped next to the WebGL player.
export async function convertSimai(text: string, difficulty: number) {
  const url = new URL("chart-input.mjs", document.baseURI).href;
  const { prepare } = await import(/* @vite-ignore */ url);
  const data: {
    ma2Text: string;
    metadata: { chartOffsetMs: number; firstMs: number };
    noteOverrides: { hiSpeed: number; starSpin?: unknown; headlessMode?: number }[];
  } = await prepare({ format: "simai", chart: text, difficulty: difficulty + 2, resolution: 1920 });
  const { counts, tags } = noteCounts(data.ma2Text);
  // NotesReader reads the touch and note totals from these records. The converter omits them.
  const ma2 = [
    data.ma2Text.replace(/\n?$/, "\n"),
    `T_REC_TTP\t${tags.get("NMTTP") ?? 0}\n`,
    `T_REC_THO\t${tags.get("NMTHO") ?? 0}\n`,
    `T_NUM_ALL\t${counts.total}\n`,
  ].join("");
  return { ma2, counts, ...data };
}

export function sameCounts(a: NoteCounts, b: NoteCounts) {
  return (Object.keys(a) as (keyof NoteCounts)[]).every((key) => a[key] === b[key]);
}

// Read the simai headers for the picker. The converter parses the actual notes at export.
export function readMaidata(text: string) {
  const fields: Record<string, string> = {};
  for (const line of text.split(/\r?\n/)) {
    const match = /^&([^=]+)=(.*)$/.exec(line.split("||", 1)[0].trim());
    if (match) fields[match[1].trim().toLowerCase()] = match[2].trim();
  }
  const slots = [2, 3, 4, 5, 6].filter((n) => `inote_${n}` in fields || `inotes_${n}` in fields);
  return { text, fields, slots };
}

export function uploadedChart(
  data: ReturnType<typeof readMaidata>,
  slot: number,
  audio: File,
  cover?: File,
  jacket?: string,
  movie?: File,
): Chart {
  const { fields, text } = data;
  const displayLevel = fields[`lv_${slot}`] || "";
  const level = /^(\d+)(?:\.(\d))?(\+)?/.exec(displayLevel);
  return {
    kind: "upload",
    text,
    audio,
    cover,
    jacket,
    movie,
    difficulty: slot - 2,
    displayLevel,
    music: {
      title: fields.title || "未命名",
      artist: fields.artist || "",
      bpm: Math.round(Number(fields.wholebpm)) || 120,
      designer: fields[`des_${slot}`] || fields.des || "",
      level: Number(level?.[1] ?? 0),
      levelDecimal: level?.[2] ? Number(level[2]) : level?.[3] ? 7 : 0,
    },
  };
}
