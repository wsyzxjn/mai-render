# MaiRender

在浏览器中将舞萌单人谱面导出为 MP4。从落雪曲库选曲，或导入本地 simai 谱面和音频。使用 SDEZ 1.70 WebGL 播放器渲染 Critical 自动游玩，包含开场和结束特效，无需后端。

## 运行网页

`web/public` 已包含播放器、谱面转换器和运行资源。构建后用静态服务器托管 `web/dist`。

```sh
pnpm --dir web install --frozen-lockfile
pnpm --dir web build
python3 -m http.server -d web/dist -b 127.0.0.1 4178
```

用支持 WebCodecs 音视频编码的浏览器打开[导出页面](http://127.0.0.1:4178/)。

## 使用说明

- 从落雪曲库选谱，或上传本地 simai 谱面和音频。也可导入 ZIP，内含一份 `maidata.txt` 和 `track.mp3`（或其他受支持的音频），可选 `bg.jpg`、`bg.png` 和 `pv.mp4`。
- 设置分辨率和帧率（30、60 或 120 fps），点击「开始导出」。默认 1080 × 1080，4K UHD 会将 2160 × 2160 方形画面居中。可用规格取决于浏览器编码器。
- 支持单人标准谱和 DX 谱。没有背景视频时使用黑色背景。
- MA2 无法表示单音符变速或星星转速覆盖。需要这些效果的落雪谱面会被拒绝，本地谱面会忽略这些效果。

请使用有权使用的游戏资源。Mediabunny 使用 MPL-2.0 许可，谱面转换器使用 MIT 许可。
