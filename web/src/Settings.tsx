import { Card, CardHeader, CardPanel, CardTitle } from "./components/ui/card";
import { OptionSelect } from "./OptionSelect";
import { RadioGroup, Radio } from "./components/ui/radio-group";
import { ChevronRight, RotateCcw } from "lucide-react";
import { Button } from "./components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "./components/ui/dialog";
import type { EncodingQuality, PlayOption } from "./player";
import { DEFAULT_RENDER_SIZE, exportResolutions, getExportResolution } from "./resolutions";

const storeKey = "autoplay-export-options";
export type Preferences = {
  resolution: number;
  fps: number;
  quality: EncodingQuality;
  values: Record<string, number>;
};
const defaults: Preferences = {
  resolution: DEFAULT_RENDER_SIZE,
  fps: 60,
  quality: "medium",
  values: {},
};

const resolutionChoices = exportResolutions.map(({ width, height }) => ({
  value: width,
  label: `${width} × ${height}${width !== height ? "（4K UHD）" : ""}`,
}));

export function readPreferences(): Preferences {
  try {
    const { resolution, fps, quality, ...values } = JSON.parse(
      localStorage.getItem(storeKey) || "{}",
    );
    return {
      resolution: getExportResolution(resolution).width,
      fps: [30, 60, 120].includes(Number(fps)) ? Number(fps) : 60,
      quality: ["low", "medium", "high"].includes(quality) ? quality : "medium",
      values,
    };
  } catch {
    return defaults;
  }
}
export function savePreferences(p: Preferences) {
  localStorage.setItem(
    storeKey,
    JSON.stringify({
      ...p.values,
      resolution: p.resolution,
      fps: p.fps,
      quality: p.quality,
    }),
  );
}
export function optionValue(option: PlayOption, p: Preferences) {
  const value = p.values[option.key];
  return Number.isInteger(value) && value >= 0 && value < option.values.length
    ? value
    : option.default;
}

function Choices<T extends string | number>({
  label,
  items,
  value,
  change,
}: {
  label: string;
  items: readonly (readonly [T, string])[];
  value: T;
  change: (value: T) => void;
}) {
  return (
    <fieldset className="grid min-w-0 gap-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <RadioGroup
        className="grid grid-cols-3 gap-1.5 sm:gap-2"
        aria-label={label}
        name={label}
        value={value}
        onValueChange={change}
      >
        {items.map(([key, text]) => (
          <label
            key={key}
            className="flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-1 py-2 text-sm whitespace-nowrap min-h-11 hover:bg-accent has-data-checked:border-primary/45 has-data-checked:bg-secondary has-data-checked:text-secondary-foreground sm:px-2"
          >
            <Radio value={key} />
            {text}
          </label>
        ))}
      </RadioGroup>
    </fieldset>
  );
}

export function Settings({
  p,
  options,
  change,
}: {
  p: Preferences;
  options: PlayOption[];
  change: (p: Preferences) => void;
}) {
  const groups = [...new Set(options.map((o) => o.group))];
  return (
    <Card className="min-w-0" render={<section />}>
      <CardHeader className="px-4 max-sm:pt-4 sm:px-6">
        <CardTitle render={<h2 />}>导出设置</CardTitle>
      </CardHeader>
      <CardPanel className="grid gap-4 px-4 max-sm:pb-4 sm:px-6">
        <div className="grid min-w-0 gap-2">
          <OptionSelect
            label="分辨率"
            items={resolutionChoices}
            value={p.resolution}
            onChange={(resolution) => change({ ...p, resolution })}
          />
          {p.resolution === 3840 && (
            <p className="text-sm text-muted-foreground">游玩画面居中，两侧留黑。</p>
          )}
        </div>
        <Choices
          label="帧率"
          value={p.fps}
          items={[
            [30, "30 fps"],
            [60, "60 fps"],
            [120, "120 fps"],
          ]}
          change={(fps) => change({ ...p, fps })}
        />
        <Choices
          label="画质"
          value={p.quality}
          items={[
            ["low", "低"],
            ["medium", "中"],
            ["high", "高"],
          ]}
          change={(quality) => change({ ...p, quality })}
        />
        <Dialog>
          <DialogTrigger
            disabled={!options.length}
            render={<Button variant="outline" className="min-h-11 justify-between" />}
          >
            游玩设置
            <ChevronRight className="size-4" aria-hidden="true" />
          </DialogTrigger>
          <DialogPopup closeProps={{ "aria-label": "关闭" }}>
            <DialogHeader>
              <DialogTitle>游玩设置</DialogTitle>
            </DialogHeader>
            <DialogPanel>
              {groups.map((group) => (
                <fieldset className="mb-5 grid gap-3 sm:grid-cols-2" key={group}>
                  <legend className="mb-3 font-medium">{group}</legend>
                  {options
                    .filter((o) => o.group === group)
                    .map((o) => (
                      <OptionSelect
                        key={o.key}
                        label={o.label}
                        value={optionValue(o, p)}
                        items={o.values.map((label, value) => ({ label, value }))}
                        onChange={(value) =>
                          change({ ...p, values: { ...p.values, [o.key]: value } })
                        }
                      />
                    ))}
                </fieldset>
              ))}
            </DialogPanel>
            <DialogFooter className="max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_minmax(5.25rem,0.7fr)] max-sm:px-4">
              <Button variant="ghost" className="min-h-11" onClick={() => change(defaults)}>
                <RotateCcw />
                恢复默认设置
              </Button>
              <DialogClose render={<Button className="min-h-11" />}>完成</DialogClose>
            </DialogFooter>
          </DialogPopup>
        </Dialog>
      </CardPanel>
    </Card>
  );
}
