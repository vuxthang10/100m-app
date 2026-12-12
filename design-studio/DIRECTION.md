# Blazzie — Design Direction (DIRECTION.md)

## Brief

- **What it is:** Full UI redesign of **Blazzie** — a 100-mile trail running preparation web app (Next.js 16 + React 19 + TypeScript + Tailwind CSS v4) built around a closed 3-tab loop: **Dashboard** ("Mình đang ở đâu?") · **Training** ("Hôm nay tập gì?") · **Races** ("Sắp đối mặt với gì?").
- **Scope:** Redesign the entire visual craft and information hierarchy while keeping the core 3-tab layout structure, eliminating all AI/template slop.
- **The one job (first 5 seconds):** Every morning before lacing up, a 100M runner opens Blazzie to immediately see:
  1. **Cumulative mileage & D+ chart** (Planned vs Actual — how far behind/ahead they are, including real deload dips),
  2. **This week's training schedule** (what is done, what is today, what is coming on Sunday's Long Run, with Human-in-the-loop Approve/Log/Swap),
  3. **Countdown to Race Day** (`72 ngày` to UTMB Mont-Blanc 171km + current Build phase).
- **Feel & outside-web inspiration:** **Bền bỉ (enduring), kỷ luật (disciplined)** — inspired by **núi non hùng vĩ (majestic high-altitude mountains)**.
- **Existing assets & preferences:** Keep **Alpine Forest** heritage (`#012D1D` deep pine, glacier light, terracotta blaze), existing Next.js/Tailwind stack, and 4 art-directed trail & anatomy assets (`race_utmb_chamonix.jpg`, `race_vmm_sapa.jpg`, `race_doi_inthanon.jpg`, `anatomy_lower_limb.jpg`).

## Current Audit (Before)

- **Captured:** `design-studio/shots/before/1440.png` and `390.png` via `shoot.mjs --app`.
- **Slop face worn:** **Face #3 ("The shadcn / Material You Dashboard")** — 7 uniform rounded-16px white boxes sitting on a pale green background, pastel pink/peach/mint pills scattered everywhere, default-reach fonts (`Plus Jakarta Sans` + `JetBrains Mono`), 19–20 text elements at `11px` (below the 12px legibility floor), flat straight-line triangular charts with zero real build/deload rhythm, and **missing the weekly training strip** on the first screen.
- **Keep list (contract):**
  - [x] 3-tab loop: Dashboard, Training, Races (Top bar Desktop, Bottom bar Mobile)
  - [x] Target Race UTMB Mont-Blanc 171km, `72` days countdown, `BUILD` Week 14/24 phase progression (`Base / Build / Peak / Taper`)
  - [x] Cumulative Distance (`1,142 / 1,280 km`, `-138 km`) & Elevation Gain (`+48,600 / +54,000 m D+`, `-5,400 m`) from Coros MCP (Strava-free AI policy)
  - [x] Weekly training schedule with Human-in-the-loop (`AI đề xuất` -> Duyệt / Log / Đổi / Bỏ) + 5 AI scheduling constraints + Volume spike `+18%` warning
  - [x] Interactive Anatomy lower-limb map (`1` Quads, `2` ITB, `3` Achilles) + strictly non-diagnostic Injury tracking with Red Flags
  - [x] Race directory (`UTMB`, `VMM 100M`, `Doi Inthanon 100M`), GPX elevation profile, Terrain/Weather, 4-card Manual Review Parser, AI difficulty verdict
  - [x] Loading Skeleton, Empty, and Error states reachable cleanly without cluttering the header

## Category Default Refused

- **Competitor clichés refused:** Strava's orange-on-white social feed cards; TrainingPeaks's cluttered 2008 calendar boxes; generic dark-mode SaaS fitness dashboards with neon cyan/purple glows and 4 KPI sparkline cards at the top.
- **Slop faces refused:** Face #1 (Paper Edition — warm paper + serif italic green word), Face #3 (shadcn boxed KPI dashboard), and Overcorrection (sterile wireframe with no mountain presence).

## Three Directions Explored (`explore/`)

1. **Direction A (`explore/a.html`) — "Summit Ridge" (Alpine Forest Photographic Horizon)** — **CHOSEN (Light Base & Shell)**
   - Image-led Alpine Forest horizon (`race_utmb_chamonix.jpg` with deep `#012D1D` pine scrim) flowing into hairline-divided glacier surface `#F5FBF5` (zero boxes-in-boxes), `Archivo` + `IBM Plex Mono`, self-drawing 14-week cumulative curve + pointer scrubber, `topbar` shell.
2. **Direction B (`explore/b.html`) — "Night-Stage Chronometer" (Obsidian Pine Expedition Instrument)** — **MERGED (Dark Mode Palette + Races Dot-Matrix Canvas)**
   - Deep obsidian pine `#09130F` + headlamp amber `#E59A28` adopted as Blazzie's first-class Dark Mode; live 2D `<canvas>` dot-matrix mountain relief adopted as Races' signature elevation visualization.
   - *Why its full-page layout was not chosen as default:* User wanted Alpine Forest daylight heritage on first load and familiar topbar navigation rather than an always-dark rail.
3. **Direction C (`explore/c.html`) — "IGN Topo Folio" (Alpine Survey Map Ledger)** — *Not chosen*
   - Slate-and-stone topographic survey aesthetic lost the unmistakable Alpine Forest pine heritage the user wanted to keep.

---

## Final Merged Direction: "Summit Ridge × Night-Stage"

- **Concept:** "Blazzie is a high-altitude mountaineering logbook laid over the ridge you are training to climb — crisp Alpine Forest by day, Obsidian Pine & Headlamp Amber by night."
- **Shell:** Sticky Alpine Forest `topbar` on Desktop (max-width `1280px`) with brand mark, 3-tab navigation, Light/Dark theme switch, and Coros MCP sync pill; full-width fixed bottom tab bar on Mobile (`env(safe-area-inset-bottom)` safe).
- **Anti-slop discipline:** Hairline-divided sections (`1px solid var(--rule)`) on a continuous ground — never stacked uniform white rounded boxes inside gray/green containers.

### Color Role Tokens (Light & Dark)

| Role | Light ("Summit Ridge") | Dark ("Night-Stage") | Contrast / Usage |
|---|---|---|---|
| `--ground` | `#F5FBF5` | `#09130F` | Page canvas |
| `--surface` | `#FFFFFF` | `#0F1D17` | Focused active row, modal surface |
| `--surface-tint` | `#EAF3EB` | `#152820` | Segmented control wells, subtle bands |
| `--ink` | `#111A15` | `#EDF5F0` | Primary text (>13:1 on ground) |
| `--ink-2` | `#3B4A41` | `#A2B9AC` | Secondary text, labels (>6.5:1 on ground) |
| `--rule` | `#C5D1C8` | `#233B31` | Structural `1px` hairlines |
| `--accent` | `#012D1D` (Pine) | `#E59A28` (Headlamp Amber) | Primary actions, active indicators |
| `--accent-ink` | `#FFFFFF` | `#171005` | Text on `--accent` (>10:1) |
| `--accent-soft` | `#D7F1E2` | `rgba(229,154,40,0.16)` | Active selection wash |
| `--blaze` | `#A73918` (Terracotta) | `#F08A5D` (Warm Ember) | Elevation D+, deficit figures, trail markers |
| `--blaze-soft` | `#FBE4DC` | `rgba(240,138,93,0.16)` | AI proposal wash |
| `--blaze-ink` | `#6E1C06` | `#FFC3A8` | Text on `--blaze-soft` |
| `--warn-bg` | `#FFF1E3` | `rgba(229,154,40,0.14)` | Volume spike / injury warning strip |
| `--warn-ink` | `#5A2E00` | `#F9D89C` | Text on warning strip |
| `--ok-bg` | `#D5F5D4` | `rgba(88,214,141,0.16)` | Completed / Coros MCP synced |
| `--ok-ink` | `#073812` | `#7EE8A8` | Text on `--ok-bg` |
| `--danger` | `#B3261E` | `#F28B82` | Dismiss / error states |

### Type Scale & Font Families (Zero `<12px` Floor)

- **Display & UI:** `Archivo` (Google Fonts via `next/font/google`, weights `400, 500, 600, 700, 800`, Vietnamese subset). Tight tracking `-0.025em` on display headers.
- **Telemetry & Data:** `IBM Plex Mono` (`400, 500, 600, 700`, Vietnamese subset, `font-variant-numeric: tabular-nums`).
- **Scale:**
  - Countdown numeral: `clamp(42px, 5vw, 60px)` / `0.94` (IBM Plex Mono 700)
  - Hero Race H1: `clamp(24px, 3vw, 38px)` / `1.08` (Archivo 800)
  - Section H2: `18px–20px` / `1.25` (Archivo 700)
  - Big Stat Readout: `24px–28px` / `1.1` (IBM Plex Mono 700)
  - Body / Row Title: `14px` / `1.45` (Archivo 400/700)
  - Metadata / Labels / Badges / SVG Axis: **`12px` minimum** (`0.75rem`) — strictly zero `11px` or `10px`.

### Spacing & Radius Family

- **Spacing scale:** `4 / 8 / 12 / 16 / 24 / 32px`. Max container `1280px`, `24px` desktop horizontal padding, `16px` mobile padding.
- **Radius family:** Architectural alpine — `6px` small buttons/tabs, `8px` controls & alert edges, `10px` panels/modals, `999px` status pills only.

### Motion & Signature Storyboards

1. **Signature 1 (Dashboard — Self-Drawing Cumulative Telemetry Curve + Pointer Scrubber):**
   - *Mount (0–1.2s):* The actual cumulative curve draws cleanly from Week 1 through deload dips `T4↓, T8↓, T12↓` to Week 14 via CSS `stroke-dashoffset` (`cubic-bezier(0.2, 0.8, 0.2, 1)`). Under `prefers-reduced-motion: reduce`, renders instantly at `dashoffset: 0`.
   - *Interaction:* Hovering, dragging, or keyboard-stepping (`ArrowLeft`/`ArrowRight`) across the chart moves the vertical plumb line & summit dot across all 14 weeks, updating `Thực tế`, `Kế hoạch`, and `Khoảng cách` live without layout shift (`tabular-nums`).
2. **Signature 2 (Races — Interactive Dot-Matrix Mountain Relief `<canvas>`):**
   - *Ambient:* Renders the selected race's authentic elevation profile as a high-contrast alpine dot-matrix field (pine + terracotta crest in Light mode; obsidian pine + headlamp amber crest in Dark mode) with a calm breathing topographic shimmer.
   - *Interaction:* Moving pointer across the canvas illuminates the corresponding mountain ridge column and updates live `KM` + altitude (`m`) + named pass readout. Pauses automatically via `IntersectionObserver` when scrolled off-screen; renders a crisp static dot-matrix frame under `prefers-reduced-motion: reduce`.

### Voice Line

- Disciplined, sparse, Vietnamese alpine field-log tone: concrete numbers (`1,142 km`, `+48,600 m D+`, `T4↓`), zero motivational fluff, clear non-diagnostic safety language on injuries, and explicit Human-in-the-loop labels (`AI đề xuất`, `Duyệt bài`, `Đổi`, `Bỏ`).

---

## Content (All 3 Tabs & States)

### Topbar & Mobile Navigation
- Brand: `Blazzie` (mark `B`)
- 3-Tab Loop: `Dashboard` · `Training` · `Races`
- Right controls: Theme switch (`Tối` / `Sáng`, `aria-label="Chuyển giao diện Sáng/Tối"`) + Coros status (`Coros MCP · 14p`, tooltip: `Coros Vertix 2S · Không dùng Strava API cho AI`).

### Tab 1: Dashboard ("Mình đang ở đâu?")
- **Mountain Horizon Band:**
  - Kicker: `Race mục tiêu · Chamonix, Pháp`
  - H1: `UTMB Mont-Blanc 171km`
  - Specs: `+10,040m D+ · Cut-off 46h30 · Giai đoạn BUILD · Tuần 14/24`
  - Countdown: `72` (`Ngày tới Race Day`) · `58%` (`Chu kỳ 24 tuần`)
  - 4-Phase Bar: `Base (T1–8)` 100% · `Build (T9–16)` 75% (active) · `Peak (T17–21)` 0% · `Taper (T22–24)` 0%
- **Left Column — Tích luỹ đến Tuần 14:**
  - Switcher: `KM` | `m D+`
  - Readouts (T14 default, updates on scrub): `Thực tế (Coros MCP): 1,142 km` / `+48,600 m D+` | `Kế hoạch T14: 1,280 km` / `+54,000 m D+` | `Khoảng cách: -138 km` / `-5,400 m D+`
  - 14-week chart with deload bands `T4↓`, `T8↓`, `T12↓`, current `T14`
  - Footer note: `Rê chuột hoặc bấm ←/→ để soi từng tuần (↓ = giảm tải)` · `Coros Vertix 2S · No Strava AI`
  - Inline Warning Strip: `Cảnh báo tăng volume +18% — Tuần 14 vượt trần an toàn 10%; gợi ý giảm 15% Long Run Chủ Nhật để bảo vệ gân Achilles.` · Link: `Điều chỉnh →`
- **Right Column — Lịch tập Tuần 14 · Build (`90 km · +4,000m D+`):**
  - `T2`: `Phục hồi & Mobility Cổ chân` · `35 phút · Giãn gân Achilles` · `Xong`
  - `T3`: `Chạy Road 12km ngưỡng LT` · `12.2 km · +120m D+ · 56p` · `Coros`
  - `T5 · NAY` (highlighted): `Chạy dốc lặp 8×400m D+` · `14.5 km · +820m D+ · Quads, Achilles` · `AI đề xuất` + Actions: `Duyệt bài` | `Log kết quả` | `Đổi`
  - `T6`: `Core & Thân trên (Tránh chân nặng)` · `Bảo toàn cơ chân 48h trước Long Run` · `Đã duyệt`
  - `CN`: `Back-to-Back Long Run địa hình đá` · `34 km · +1,850m D+ · 70g carb/h` · `Giảm 15%`

### Tab 2: Training ("Hôm nay tập gì?")
- **Header:** `Training · Tuần 14 (Build)` · `Mục tiêu tuần: 90 km · +4,000 m D+ · Tuần giảm tải kế tiếp: T16` · CTA: `Dán bài từ mạng`
- **5 AI Scheduling Rules Strip:** `Phủ đủ nhóm cơ` · `Tăng volume ≤10%` · `Base / Build / Peak / Taper` · `Có tuần giảm tải` · `Không tập chân nặng trước Long Run`
- **Left (Weekly Schedule):** Full interactive list with Human-in-the-loop (`Duyệt bài`, `Log kết quả`, `Đổi`, `Bỏ`) + Modals for Web Workout 4-tag import & Workout Result Log (km, m D+, RPE, note).
- **Right (Shared Anatomy + Non-Diagnostic Injuries):**
  - Lower-limb diagram (`anatomy_lower_limb.jpg`) with clickable pins `1` (Quads), `2` (ITB), `3` (Achilles)
  - 3 muscle sub-tabs: `Bổ trợ` (Strength) | `Phục hồi` (Recovery) | `Chấn thương` (Injuries — symptoms, pain 1–10, Red Flags warning `Đau >5/10, sưng nóng buổi sáng -> dừng chạy dốc & khám bác sĩ thể thao. Blazzie không tự chẩn đoán y khoa.`).

### Tab 3: Races ("Sắp đối mặt với gì?")
- **Header:** `Races · Phân tích giải 100 Mile` · CTA: `Dán review thủ công`
- **Left (Race Ledger):** `UTMB Mont-Blanc 171km` (Target), `Vietnam Mountain Marathon 100M`, `Doi Inthanon 100M`
- **Right (Race Detail):**
  - Cover photography banner + title + location + `Đặt làm mục tiêu` / `Đang là mục tiêu`
  - **Dot-Matrix Mountain Elevation Canvas** (interactive km/elevation pointer scrubber) + Peak readout
  - Terrain & Weather hairline columns
  - Manual Review Breakdown (4 structured cells: `Bùn lầy`, `Độ kỹ thuật`, `Nhiệt độ`, `Điểm hay DNF` + Source & Year) + Modal
  - AI Difficulty Verdict (`4.5/5` / `4.6/5` / `4.7/5`)

### Reachable States (`?state=ready|loading|empty|error` + subtle footer switcher)
- **Loading:** Shimmer skeletons matching exact hairline layout proportions.
- **Empty:** Crisp zero-state per tab with single clear recovery CTA + restore sample data.
- **Error:** Honest Coros MCP sync error state with offline/local-log fallback and Retry CTA.
