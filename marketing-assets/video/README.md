# Video Production (Landing Page)

**Script:** `marketing-assets/video/render.sh`
**Tool:** `hyperframes@0.10.79` (npx)
**Requirements:** Node.js 22.19+, FFmpeg, Chromium browser.

## Commands

```bash
./render.sh                      # renders to video/hack-algorithm-pitch.mp4 (draft preview)
./render.sh -o website/hack-algorithm-pitch.mp4   # final delivery
```

## Workflow

1. **Init project** (once): `npx hyperframes events --skill=remotion-to-hyperframes` — bring Remotion code into the composition.
2. **Capture screenshots** of key pages (`capture <url>` or `rea_capture_web_screenshot`).
3. **Edit timeline**: move clips, split scenes, add fragments at absolute times.
4. **Diff / compare**: `npx hyperframes diff original.mp4 hf.mp4` → SSIM + worst cell per frame.
5. **Render**:
   - Draft: `npx hyperframes render --quality looks -o out.mp4`
   - Final: `npx hyperframes render --quality looks -o website/hack-algorithm-pitch.mp4`
6. **Check & snapshot**: `npx hyperframes check --json`, `npx hyperframes snapshot --at 0 --range START,END`.
7. **Preview**: `npx hyperframes preview --background` (opens Studio first time).
8. **Share**: `npx hyperframes share --format mp4 -o website/hack-algorithm-pitch.mp4`.

## Output

- Root video: `video/hack-algorithm-pitch.mp4` (~240 s, 1080×1920, pause on title).
- Web view panel serves `<hyperframes-slideshow+json>` around `<hyperframes-player src="...">`; click **Present**, **P** for presenter tab, **←/→** for navigation.
- Audio tracks embedded (bgm, vo01–07, sfx01–06) with data-start/duration metadata.
