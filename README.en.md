# 🍃 Seihaku (栖白)

<p align="center">
  <img src="assets/banner.png" alt="Seihaku Banner" width="100%" style="border-radius: 12px; box-shadow: 0 16px 40px rgba(0,0,0,0.12);" />
</p>

<p align="center">
  <strong>Find tranquility in negative space; let drifting sparks dwell in clarity.</strong><br>
  <em>A calm, typography-first Hexo theme blending Japanese Yohaku (余白) minimalism, Apple HIG fluid dynamic island interactions, and tri-lingual aesthetic typography.</em>
</p>

<p align="center">
  <a href="README.md">简体中文</a> •
  <a href="README.en.md"><b>English</b></a> •
  <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/kuailiaojie/Seihaku/releases/tag/v0.3.0"><img src="https://img.shields.io/badge/Release-v0.3.0-emerald.svg?style=flat-square" alt="Release v0.3.0"></a>
  <a href="https://www.npmjs.com/package/@kuailiaojie/hexo-theme-seihaku"><img src="https://img.shields.io/badge/npm-@kuailiaojie%2Fhexo--theme--seihaku-cb3837.svg?style=flat-square" alt="npm package"></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-amber.svg?style=flat-square" alt="License: MIT"></a>
  <a href="https://hexo.io/"><img src="https://img.shields.io/badge/Hexo-%E2%89%A5%207.0.0-blue.svg?style=flat-square" alt="Hexo Version"></a>
  <a href="#-native-tri-lingual-internationalization-i18n"><img src="https://img.shields.io/badge/i18n-zh--CN%20%7C%20en%20%7C%20ja-rose.svg?style=flat-square" alt="i18n"></a>
  <a href="https://github.com/kuailiaojie/Seihaku/stargazers"><img src="https://img.shields.io/github/stars/kuailiaojie/Seihaku?style=flat-square&color=8A2BE2" alt="GitHub Stars"></a>
</p>

---

## 🎨 Visual Preview

### 1. Dual Aesthetics (Light & Dark Mode)
> Pure washi paper white and warm charcoal paper texture, complemented by physics-driven cursor-repelling cherry blossom petal particles and subtle organic grain.

| Light Mode | Dark Mode |
| :---: | :---: |
| ![Light Mode](assets/preview-home-light.png) | ![Dark Mode](assets/preview-home-dark.png) |

---

### 2. Immersive Reading & Floating Table of Contents
> 740px golden reading width, 1.92 humanistic line height, responsive table of contents, and a top dynamic reading progress bar.

<p align="center">
  <img src="assets/preview-post-detail.png" alt="Post Detail & Reading View" width="100%" style="border-radius: 10px; border: 1px solid rgba(0,0,0,0.06);" />
</p>

---

### 3. Tranquil Notes & Code Lightbox Modal
> Card-stream musings column; macOS realistic code blocks supporting one-click copy, word wrap, and full-screen lightbox zoom modal with zero pixel offset.

| Tranquil Notes Column | Code Block Lightbox Zoom |
| :---: | :---: |
| ![Notes Stream](assets/preview-notes.png) | ![Code Lightbox](assets/preview-code-zoom.png) |

---

## ✨ Highlights

* 🌿 **Yohaku (余白) Negative Space Philosophy**: Strict adherence to a 720~760px golden reading viewport and 1.92 comfortable line height, banishing wide-screen claustrophobia and digital clutter.
* 🌸 **Petal Breeze Particle Physics**: Delicate washi grain canvas overlay with gently drifting cherry blossom petals that smoothly repel away from the mouse cursor.
* 📱 **Apple HIG Fluid Dynamic Island**:
  * **Top Island Capsule**: Adaptive contracting navigation bar, online status badge, live jumping green audio visualizer bars, and hand-drawn wave underline indicators.
  * **Mobile Floating Island**: Ergonomic one-handed floating control dock and fluid sheet drawer for table of contents.
* 💻 **macOS Realistic Code Block Engine**:
  * macOS tri-color microcrystalline window dots with centered language badge.
  * **Full-Screen Lightbox Zoom**: Click the green dot or fullscreen button to pop the code block into a smooth modal with GSAP spring physics; restored with exact pixel precision and zero layout jump.
  * Height-limit glassmorphism gradient fold, code line counts, instant copy feedback, and word-wrap toggle.
* 📡 **Decentralized Friend Circle RSS Live Aggregation**:
  * Built-in asynchronous RSS/Atom feed parser.
  * Add friends' feed URLs to your config; Hexo fetches and compiles the latest musings automatically at build time.
* 🌐 **Native Tri-lingual Internationalization (i18n)**:
  * Out-of-the-box support for **Simplified Chinese (`zh-CN`)**, **English (`en`)**, and **Japanese (`ja`)**.
  * Japanese typography and wording carefully aligned with traditional Wabi-Sabi and Yohaku aesthetics.
* 🤖 **AI Summary Engine & Instant ⌘K Search**:
  * Support for static Front-matter summaries and external AI API analysis of core article viewpoints.
  * Sub-millisecond fuzzy search indexing across all posts, musings, categories, and tags.
* 💎 **Zero Content Preset**:
  * Complete structural templates for all showcase pages with clean empty arrays `[]`—free from fake dummy data pollution.

---

## 🚀 Quick Start (3 Minutes)

### Method A: Install via npm (Recommended)

In your Hexo root directory:

```bash
npm install hexo-theme-seihaku@npm:@kuailiaojie/hexo-theme-seihaku --save
```

### Method B: Clone from GitHub

```bash
git clone https://github.com/kuailiaojie/Seihaku.git themes/seihaku
```

---

### 2. Enable Theme in Hexo Config

Edit `_config.yml` in your Hexo root:

```yaml
theme: seihaku
language: en # Options: zh-CN | en | ja
```

### 3. Initialize Pages & Decoupled Configuration

Run the theme's built-in scaffold CLI:

```bash
npx hexo seihaku:init
```

> This automatically creates `_config.seihaku.yml` in your site root (safely decoupled from theme updates) and sets up all 16 specialized showcase pages.

### 4. Start Local Development Server

```bash
npx hexo server
```

Open `http://localhost:4000` in your browser to enter your tranquil Seihaku sanctuary!

---

## 🏛️ Specialized Showcase Matrix

Seihaku provides 16 dedicated showcase pages out of the box:

| Route | Page Name | Features |
| :--- | :--- | :--- |
| `/` | **Home Sanctuary** | Hero typewriter, Hitokoto poetic strip, Recent Writing & Musings dual stream |
| `/archives/` | **Archives** | Chronological timeline, total word count metrics, category pills |
| `/notes/` | **Tranquil Notes** | Micro-blogging inspiration stream with instant search and topics |
| `/timeline/` | **Timeline** | Dual-track milestones combining writings and life reflections |
| `/thinking/` | **Deep Thinking** | Auto-aggregated long-form essays and notes filtered by categories/tags |
| `/categories/` | **Categories** | Structured knowledge manuals and reading guides |
| `/tags/` | **Tags Gallery** | Glowing capsule tag cloud with article linkages |
| `/docs/` | **Docs Center** | In-depth engineering manuals and documentation columns |
| `/portfolio/` | **Creations** | Independent products and open-source project showroom |
| `/bangumis/` | **Anime Journey** | Animation tracker with optional automatic Bilibili API sync |
| `/steam/` | **Steam Cosmos** | Gaming as the ninth art, achievements, and play logs |
| `/equipments/` | **Productivity Gears**| Desktop, digital, audio, and camera gear inventory |
| `/photos/` | **Light & Shadow** | Fluid photography album, full-screen lightbox, and EXIF metadata |
| `/friends/` | **Kindred Spirits** | Elegant link cards with link exchange guidelines |
| `/friendcircle/`| **Friend Circle** | Decentralized RSS live stream automatically aggregated from friends' feeds |
| `/guestbook/` | **Guestbook** | Negative space echoes board with Waline / Twikoo / Giscus support |
| `/about/` | **About** | Personal profile, site metrics, and social badges |

---

## ⚙️ Decoupled Configuration (`_config.seihaku.yml`)

Theme defaults are generic examples (no personal branding and no bundled hero artwork). After running `npx hexo seihaku:init`, keep your preferences in `_config.seihaku.yml` in your site root so theme updates never conflict:

```yaml
# 1. Identity & Style
author:
  name: ""                  # Empty uses site _config.yml author; set here to override
  title: "Writer & Creator"
  avatar: "/images/avatar.svg"
  description: "A calm personal blog for essays, notes and ideas."
slogan:
  primary: "Write quietly. Think deeply."   # Leave empty to hide
  sub: "Essays, notes and small experiments."
style:
  accent_color: ""          # Leave empty for preset; or set "#10b981"
  preset: "sakura"          # sakura | bamboo | indigo | charcoal

# 2. Header & Footer
header:
  hero_transparent: true
  cinema_hide_on_hero: false
footer:
  since: 2024
  start_date: ""            # Leave empty to compute days from since year
  custom_text: ""           # Falls back to slogan.primary
  icp: ""

# 3. Full-Screen 2.5D Parallax Hero
hero:
  enable: true
  fullscreen: true
  layout: "editorial"       # editorial | centered | split
  watermark: ""             # Falls back to author name
  watermark_opacity: 0.085
  parallax: true
  parallax_intensity: 1.0
  show_portrait: true
  scroll_cue: true
  h1_prefix: ""             # Leave empty for localized defaults
  h1_italic: ""
  h1_suffix: ""
  badge_words: []           # Leave empty for localized default words
  badge_delay: 2400
  quote: ""                 # Falls back to slogan.primary
  orbital_text: ""          # Leave empty for localized default
  show_orbital: true
  seal_text: ""             # Vertical seal text; leave empty to hide
  show_stats: true
  layers:
    scene: ""               # Optional custom scene image (opaque 16:9 WebP/PNG, <= 300 KB)
    near: ""                # Optional transparent foreground layer (PNG/WebP)
    dark_invert: true       # Auto invert scene in dark mode; set false for colored/dark art
  social: []                # e.g. [{ name: "GitHub", icon: "fab fa-github", link: "https://github.com/you" }]

# 4. Page Mastheads, Posts & Gallery
pages:
  masthead_style: "editorial" # editorial | centered | minimal
  masthead_watermark: true
  show_eyebrow: false
post:
  default_cover: ""         # Fallback cover for related posts; empty hides it
  cover_parallax: true
  drop_cap: false
  copyright:
    enable: true
    copy_attribution: false # Append author/source when copying long text (default off)
ai_summary:
  enable: false             # Off by default; enable to show summary cards
  model_label: "AI"
  api_url: ""               # Secure proxy endpoint; empty uses local summary only
portfolio:
  featured_first: true
photos:
  layout: "masonry"         # masonry | grid

# 5. Feature Toggles
features:
  preloader:
    enable: false           # Off by default so first visit is never blocked
  petal_breeze:
    enable: true
    petal_count: 10
  scroll_reveal:
    enable: true
  offline_file_protocol: true # Relative URLs for subpath deploys and file:// preview
  code_block:
    mac_dots: true
    copy_button: true
    word_wrap: true
    height_limit: 380

# 6. Friend Circle RSS Aggregation
friendcircle:
  enable: true
  auto_sync: true
  limit: 25
  sources: []
```

### 🖼️ Custom Hero Layers (Optional — No Images Required by Default)

The default hero is built entirely from inline SVG and CSS gradients, with **no bundled hero artwork and no image requests**. If you want your own visual:

1. Generate a 16:9 image with any image tool (Midjourney, DALL·E, GPT Image, Nano Banana, Stable Diffusion, Figma, etc.), ideally 2560×1440, keeping the left side calm for text. Export as WebP (<= 300 KB) to your site at `source/images/hero-scene.webp`.
2. Optionally create a transparent foreground layer on the same canvas (e.g. branches or geometric shapes anchored top-right) and save it as `source/images/hero-near.webp`.
3. Enable them in `_config.seihaku.yml`:

```yaml
hero:
  layers:
    scene: "/images/hero-scene.webp"
    near: "/images/hero-near.webp"
    dark_invert: true   # true for monochrome ink art; false for colored or dark-native artwork
```

- `scene` is an opaque 16:9 backdrop; if it fails to load, the built-in ink SVG remains visible as a graceful fallback.
- `near` is an optional transparent PNG/WebP layer, best weighted toward the top-right; leave empty to omit.
- `dark_invert: true` automatically inverts and hue-rotates `scene` in dark mode. Set it to `false` for full-color or dark-native artwork; the theme then only dims it slightly.
- External image URLs are supported too. Compress your images and avoid committing large originals to the theme repository.

## 🛠️ CLI Commands

```bash
# Initialize all showcase pages and decoupled config
npx hexo seihaku:init

# Force overwrite and reset default page structure
npx hexo seihaku:init --force

# Manually trigger RSS feed and platform data sync
npx hexo seihaku:sync

# Run environment and dependency integrity diagnostics
npx hexo seihaku:doctor
```

---

## 🙏 Acknowledgements & Tribute

The aesthetic philosophy, fluid dynamic island interactions, and tranquil breathing space of this theme are deeply inspired by brilliant creators in the open-source community:

* **[Innei](https://innei.in) ([innei.dev](https://innei.dev))**: Sincere tribute and gratitude to Innei for pioneering exceptional design paradigms (including [Shiro](https://github.com/innei/shiro) and [Kami](https://github.com/innei/kami)). The minimalist digital craftsmanship, dynamic top navigation island, hand-drawn wave underline indicators, and relentless attention to interface tactility served as the foundational inspiration for Seihaku.
* **[Hexo](https://hexo.io/)**: Fast, simple, and powerful static site framework.
* **[GSAP](https://greensock.com/gsap/)**: Industry-leading animation engine powering our fluid spring physics.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE). Feel free to customize, fork, and share!

<p align="center">
  Made with 🍃 and tranquility by <a href="https://github.com/kuailiaojie">kuailiaojie</a>.
</p>
