export const DEFAULT_RENDER_SIZE = 1080;

export const exportResolutions = [
  { width: 720, height: 720 },
  { width: DEFAULT_RENDER_SIZE, height: DEFAULT_RENDER_SIZE },
  { width: 1440, height: 1440 },
  { width: 2160, height: 2160 },
  { width: 3840, height: 2160 },
] as const;

export type ExportResolution = (typeof exportResolutions)[number];

export function getExportResolution(width: number): ExportResolution {
  return exportResolutions.find((resolution) => resolution.width === width) ?? exportResolutions[1];
}
