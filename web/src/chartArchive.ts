import type { FileEntry } from "@zip.js/zip.js";

export type ChartFiles = {
  audio?: File;
  cover?: File;
  movie?: File;
};

const audioPattern = /\.(mp3|ogg|opus|wav|m4a|aac|flac)$/i;
const coverPattern = /\.(png|jpe?g)$/i;
const moviePattern = /\.(mp4|webm|mov|m4v|mkv)$/i;

type ArchiveFile = { entry: FileEntry; name: string; folder: string };

function findAsset(files: ArchiveFile[], folder: string, extension: RegExp, names: string[]) {
  const candidates = files.filter((file) => extension.test(file.name));
  const adjacent = candidates.filter((file) => file.folder === folder);
  const related = candidates.filter((file) => file.folder.startsWith(folder));
  for (const group of [adjacent, related]) {
    for (const name of names) {
      const matches = group.filter(
        (file) => file.name.toLowerCase().replace(extension, "") === name,
      );
      if (matches.length === 1) return matches[0];
    }
    if (group.length === 1) return group[0];
  }
  return candidates.length === 1 ? candidates[0] : undefined;
}

export async function readChartArchive(archive: File) {
  const { BlobReader, BlobWriter, ZipReader } = await import("@zip.js/zip.js");
  const reader = new ZipReader(new BlobReader(archive));
  try {
    const files = (await reader.getEntries()).flatMap((entry) => {
      if (entry.directory) return [];
      const path = entry.filename.replaceAll("\\", "/");
      const parts = path.split("/").filter((part) => part && part !== ".");
      if (
        !parts.length ||
        parts.some((part) => part === ".." || part.startsWith(".") || part === "__MACOSX")
      )
        return [];
      const name = parts.pop()!;
      return [{ entry, name, folder: parts.length ? parts.join("/") + "/" : "" }];
    });
    const namedCharts = files.filter((file) => /^(maidata|majdata)\.txt$/i.test(file.name));
    const charts = namedCharts.length
      ? namedCharts
      : files.filter((file) => /\.txt$/i.test(file.name) && !/^readme\./i.test(file.name));
    if (charts.length !== 1) {
      throw new Error(
        charts.length ? "ZIP 内有多份谱面，请每次导入一首" : "ZIP 内没有找到 maidata.txt",
      );
    }
    const [chart] = charts;
    const extract = async (file?: ArchiveFile) => {
      if (!file) return undefined;
      return new File([await file.entry.getData(new BlobWriter())], file.name);
    };
    const data = await chart.entry.getData(new BlobWriter());
    const audio = await extract(
      findAsset(files, chart.folder, audioPattern, ["track", "music", "audio"]),
    );
    const cover = await extract(
      findAsset(files, chart.folder, coverPattern, ["bg", "cover", "jacket", "background"]),
    );
    const movie = await extract(
      findAsset(files, chart.folder, moviePattern, [
        "pv",
        "bg",
        "mv",
        "movie",
        "video",
        "background",
      ]),
    );
    return { text: await data.text(), audio, cover, movie };
  } finally {
    await reader.close();
  }
}
