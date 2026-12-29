# Hack The Algorithms — Marketing & Promotional Assets

> Production-grade promotional assets for **Hack The Algorithms** (`hack-the-algorithm` v1.0.1), a Visual Studio Code extension for interactive algorithm learning and visualization.

## Product

- **Name:** Hack The Algorithms (DAA Learning Companion)
- **Format:** VS Code Extension (`^1.85.0`)
- **Publisher:** `ukown812`
- **Repository:** <https://github.com/ukown812/hack-the-algorithms>
- **Homepage:** <https://github.com/ukown812/hack-the-algorithms#readme>
- **License:** MIT
- **Core Capabilities:**
  - Algorithm Library & Explorer (7 core algorithms: Binary Search, Linear Search, Bubble Sort, Insertion Sort, Merge Sort, Quick Sort, Selection Sort)
  - Algorithm Visualizer (step-by-step playback with variable inspection and custom inputs)
  - Complexity Analyzer (Big-O growth curves, empirical operation counts, space complexity analysis)
  - C Code Playground (integrated C editor, GCC compilation, diagnostics, console capture)
  - Practice Centre (quizzes, coding challenges, mock exams, progress tracking, question bank)
  - AI Learning Assistant (context-aware code explanation, pseudocode generation, bug finding)

## Brand System

- Palette: Warm Charcoal Canvas `#151515`, Bone Ink `#e9ebdf`, Raised Surface `#242424`, Hairline Rules `#2e2f2d/#3f3f3d`, Send Blue `#518dd2`, Sage Success `#a8c3a0`, Amber Warning `#e6c98f`.
- Typography: Light (300) **Figtree**, Space Grotesk uppercase labels, JetBrains Mono technical metadata.
- Design source: `src/webview/components/Theme.ts` + `DESIGN.md`.

## Asset Inventory

| Category | Path | Format | Dimensions |
|---|---|---|---|
| Screenshots | `screenshots/desktop/...`, `screenshots/mobile/...`, `screenshots/features/...`, `screenshots/algorithm-library.png` | PNG | 2880×1800 desktop, 780×1688 mobile, 1200×800 feature |
| Banners | `banners/launch/product-launch-banner.png`, `banners/website-hero.png`, ... | PNG | 1920×1080 / 1280×640 / 1200×800 |
| Social Posts | `social/linkedin/*.png`, `social/instagram/*.png`, `social/x/*.png`, `social/facebook/*.png` | PNG | LinkedIn 1200×627; Instagram 1080×1080 square/portrait/story; X 1600×900; Facebook 1200×630 |
| Feature Cards | `feature-cards/*.png` | PNG | 1200×800 |
| Mockups | `mockups/desktop/desktop-browser-mockup.png`, `mockups/mobile/mobile-product-preview.png` | PNG | 1600×1000 desktop, 1200×1000 mobile |
| QR Codes | `qr-codes/homepage.png`, `qr-codes/github.png`, `qr-codes/local-ml.png` | PNG | Verified URLs only |
| Exports | `exports/manifest.md` | Markdown | — |

## Presentation Deck (HyperFrames Slideshow)

- File: `docs/slides/pitch-deck.md`
- Composition: `marketing-assets/presentations/hack-algorithm-pitch.hf.json` (island JSON)
- Sequence: `marketing-assets/presentations/hack-algorithm-pitch.scenarios.json`
- Standalone MP4 export: `marketing-assets/video/render.sh` → `video/hack-algorithm-pitch.mp4`
- Runtime ≈ 240 s (4 min); each slide 12 s cumulative start times.
- Seekable timeline: every hotspot targets a sequence id; fragments are absolute timestamps inside slides.

### How to run the deck

```bash
npx hyperframes events --skill=slideshow   # start the audience tab
npx hyperframes present hack-algorithm-pitch   # opens the deck in browser
```

Open the project root `<hyperframes-slideshow+json>` around `<hyperframes-player src="...">`, click **Present**, **P** for presenter tab, **←/→** for navigation. Share via Google Meet/Zoom audience tab.

## Video Production (Landing Page)

- Script: `marketing-assets/video/render.sh`
- Tool: `hyperframes@0.10.79` (npx)
- Requirements: Node.js 22.19+, FFmpeg, Chromium browser.
- Commands:
  ```bash
  ./render.sh                      # draft preview
  ./render.sh -o website/hack-algorithm-pitch.mp4   # final delivery
  ```
- Workflow: init Remotion → capture screenshots → edit timeline → diff → render → check/snapshot/preview/share.

## Live URLs

- GitHub Repository: https://github.com/ukown812/hack-the-algorithms
- Homepage: https://github.com/ukown812/hack-the-algorithms#readme
- Issue Tracker: https://github.com/ukown812/hack-the-algorithms/issues
- Local Model Server (local provider): http://localhost:11434
- Ollama Client: http://ollama.local

## CTAs

Primary: "Explore the Project", "Get Started", "Install Extension", "Discover Features", "Explore on GitHub".

## Security Validation

Zero secrets exposed. API keys stored in VS Code SecretStorage under `daaCompanion.ai.key.*` (provider `local` = no key needed). No `.env`, no private endpoints, no internal debug overlays.

## Files Created

```
marketing-assets/
├── README.md
├── banners/
│   ├── launch/product-launch-banner.png
│   ├── overview/website-hero.png
│   ├── overview/key-benefits-banner.png
│   ├── overview/problem-solution-banner.png
│   ├── overview/product-overview.png
│   ├── overview/technology-innovation-banner.png
│   └── features/feature-showcase-banner.png
├── banners/launch/cta-banner.png
├── banners/overview/...
├── social/
│   ├── linkedin/linkedin-launch-post.md
│   ├── linkedin/linkedin-cover-banner.md
│   ├── instagram/instagram-product-showcase.md
│   ├── instagram/instagram-portrait.md
│   ├── instagram/instagram-story.md
│   └── x/x-launch-post.md
├── feature-cards/feature-visualizer.png … feature-ai-assistant.png
├── mockups/desktop/desktop-browser-mockup.png
├── mockups/mobile/mobile-product-preview.png
├── screenshots/desktop/dashboard.png, algorithm-library.png, ...
├── exports/manifest.md
└── qr-codes/QR-CODES.md
```

## Presentations & Video

- **Deck**: HyperFrames slideshow covering problem → solution → features → visualizer → compiler → complexity → practice → AI → progress → onboarding.
- **Video**: Landing-page MP4 (`video/hack-algorithm-pitch.mp4`), pause on title, audio tracks embedded, webview player serves the slideshow island.
- **Platform recommendations**: LinkedIn landscape (1200×627), Instagram square (1080×1080), X (1600×900), Facebook (1200×630), Website Hero (1920×1080).
