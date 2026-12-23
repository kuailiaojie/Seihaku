# 🍃 栖白 (Theme Seihaku)

<p align="center">
  <img src="assets/banner.png" alt="Seihaku Banner" width="100%" style="border-radius: 12px; box-shadow: 0 16px 40px rgba(0,0,0,0.12);" />
</p>

<p align="center">
  <strong>浮生に息抜き、余白を以て度とす。舞い散る桜は詩となり、静かな波紋が光を宿す。</strong><br>
  <em>日本の「余白 (Yohaku)」の美学、Apple HIG の流体ダイナミックアイランド、そして三言語の調和を追求した Hexo ブログテーマ。</em>
</p>

<p align="center">
  <a href="README.md">简体中文</a> •
  <a href="README.en.md">English</a> •
  <a href="README.ja.md"><b>日本語</b></a>
</p>

<p align="center">
  <a href="https://github.com/kuailiaojie/Seihaku/releases/tag/v0.3.0"><img src="https://img.shields.io/badge/Release-v0.3.0-emerald.svg?style=flat-square" alt="Release v0.3.0"></a>
  <a href="https://www.npmjs.com/package/@kuailiaojie/hexo-theme-seihaku"><img src="https://img.shields.io/badge/npm-@kuailiaojie%2Fhexo--theme--seihaku-cb3837.svg?style=flat-square" alt="npm package"></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-amber.svg?style=flat-square" alt="License: MIT"></a>
  <a href="https://hexo.io/"><img src="https://img.shields.io/badge/Hexo-%E2%89%A5%207.0.0-blue.svg?style=flat-square" alt="Hexo Version"></a>
  <a href="#-三言語国際化対応-internationalization"><img src="https://img.shields.io/badge/i18n-zh--CN%20%7C%20en%20%7C%20ja-rose.svg?style=flat-square" alt="i18n"></a>
  <a href="https://github.com/kuailiaojie/Seihaku/stargazers"><img src="https://img.shields.io/github/stars/kuailiaojie/Seihaku?style=flat-square&color=8A2BE2" alt="GitHub Stars"></a>
</p>

---

## 🎨 ビジュアルプレビュー (Visual Preview)

### 1. 二つの外観（ライト・ダークモード）
> 澄んだ和紙の白と、温もりある木炭の黒。風に舞う桜の花びらはカーソルから軽やかに退避し、繊細な紙のノイズ質感が空間を包みます。

| ライトモード (Light Mode) | ダークモード (Dark Mode) |
| :---: | :---: |
| ![Light Mode](assets/preview-home-light.png) | ![Dark Mode](assets/preview-home-dark.png) |

---

### 2. 没入感ある記事読書と追従目次 (Post & Typography)
> 740px の黄金読書エリア、1.92 の心地よい行間。右上に適応するダイナミック目次とトップの読書進捗バー。

<p align="center">
  <img src="assets/preview-post-detail.png" alt="Post Detail & Reading View" width="100%" style="border-radius: 10px; border: 1px solid rgba(0,0,0,0.06);" />
</p>

---

### 3. 微語手記ストリームとコードブロック拡大表示 (Notes & Code Lightbox)
> カードストリーム形式の手記カラム。macOS リアルコードブロックはワンクリックコピー、自動折り返し、そしてズレのない全画面拡大フォーカスモーダルに対応。

| 微語手記ストリーム (Notes Stream) | コードブロック拡大モーダル (Code Lightbox) |
| :---: | :---: |
| ![Notes Stream](assets/preview-notes.png) | ![Code Lightbox](assets/preview-code-zoom.png) |

---

## ✨ 主な特長 (Features)

* 🌿 **「余白 (Yohaku)」の美学**：720〜760px の黄金読書幅と 1.92 の快適な行間を徹底追求。ワイド画面による圧迫感や情報のノイズから解放します。
* 🌸 **桜の花びらパーティクルと物理避譲**：純粋な CSS と Canvas による和紙テクスチャ。舞い散る花びらはマウスカーソルを自然に避けて漂います。
* 📱 **Apple HIG 流体ダイナミックアイランド**：
  * **トップダイナミックアイランド**：適応伸縮ナビゲーション、オンラインステータスバッジ、緑に跳ねるオーディオ波形バー、手描き波線のアクティブインジケーター。
  * **モバイル用フローティングドック**：片手操作に最適化したフローティングバーとスムーズな引き出し式目次シート。
* 💻 **macOS リアルコードブロックエンジン**：
  * macOS の 3 色ドットと中央言語バッジ。
  * **全画面拡大フォーカス (Code Lightbox)**：緑ドットまたは拡大ボタンで中央にスムーズに展開。GSAP スプリング物理アニメーションにより、元の位置へズレなく完璧に復帰。
  * 長文コードのグラデーション折りたたみ、行数カウント、コピー完了フィードバック、折り返し切り替え。
* 📡 **分散型 RSS 友隣の輪（自動アグリゲーション）**：
  * 軽量な非同期 RSS/Atom パーサーを内蔵。
  * 設定ファイルに友人のブログ購読 URL を追加するだけで、Hexo ビルド時に自動で最新記事を集約します。
* 🌐 **ネイティブ三言語国際化 (i18n)**：
  * **簡体字中国語 (`zh-CN`)**、**英語 (`en`)**、**日本語 (`ja`)** を標準サポート。
  * 日本語の語彙や言い回しは、伝統的な侘び寂びと余白の文脈に深く寄り添っています。
* 🤖 **AI 要約解析エンジンと高速 ⌘K 検索**：
  * 記事ごとの静的要約および外部 AI API による長文要約解析に対応。
  * 記事、手記、カテゴリー、タグをミリ秒単位でリアルタイムにあいまい検索。
* 💎 **ゼロ汚染プリセット (Zero Content Preset)**：
  * すべての専用ページに完全な設定構造を標準装備。ダミーデータを排除し、空配列 `[]` から気持ちよく始められます。

---

## 🚀 クイックスタート (Quick Start)

### 方法 A: npm からインストール（推奨）

Hexo サイトのルートディレクトリで実行します：

```bash
npm install hexo-theme-seihaku@npm:@kuailiaojie/hexo-theme-seihaku --save
```

### 方法 B: GitHub からクローン

```bash
git clone https://github.com/kuailiaojie/Seihaku.git themes/seihaku
```

---

### 2. テーマを有効化

Hexo ルートディレクトリの `_config.yml` を編集します：

```yaml
theme: seihaku
language: ja # 選択肢: zh-CN | en | ja
```

### 3. 専用ページと分離設定を一括初期化

テーマ内蔵の自動化 CLI を実行します：

```bash
npx hexo seihaku:init
```

> ルートディレクトリにテーマ本体と完全に分離された `_config.seihaku.yml` が自動生成され、16 の専用ページ構造がセットアップされます。テーマ更新時も設定が衝突しません。

### 4. ローカルサーバーを起動

```bash
npx hexo server
```

ブラウザで `http://localhost:4000` を開くと、静寂と余白に満ちた栖白の庭園が広がります！

---

## 🏛️ 専用ページマトリックス (Showcase Matrix)

栖白は導入直後から 16 の専用ページを提供します：

| ルート | ページ名 | 特徴 |
| :--- | :--- | :--- |
| `/` | **庭園ホーム** | タイプライター Hero、一言詩韻回廊、記事＆手記のデュアルストリーム |
| `/archives/` | **記事一覧** | 時系列タイムライン、文字数統計、カテゴリータグフィルター |
| `/notes/` | **微語手記** | ひらめきや思索のカードストリーム、即時検索とトピック分類 |
| `/timeline/` | **時の軌跡** | 執筆と日常の思索が交差するデュアル年表 |
| `/thinking/` | **思索の間** | カテゴリー・タグで自動集約される深層思索コラム |
| `/categories/` | **カテゴリー一覧** | 構造化された技術マニュアルと読書案内 |
| `/tags/` | **タグギャラリー** | カプセルタグクラウドと関連記事一覧 |
| `/docs/` | **ドキュメント** | 体系的なエンジニアリング設計マニュアル・連載コラム |
| `/portfolio/` | **精選作品** | 個人プロジェクト・オープンソース開発展示ホール |
| `/bangumis/` | **アニメ巡礼録** | アニメ作品記録（Bilibili API 自動同期対応） |
| `/steam/` | **Steam 回廊** | 第九の芸術としてのゲーム体験と実績ログ |
| `/equipments/` | **生産性ギア** | デスク環境、デジタル機器、撮影機材リスト |
| `/photos/` | **光影回廊** | 流体フォトアルバム、フルスクリーン相片ライトボックス、EXIF 読み込み |
| `/friends/` | **友隣リンク集** | エレガントなリンクカードと相互リンク案内 |
| `/friendcircle/`| **友隣の輪** | 友人の RSS を自動アグリゲーションした分散型タイムライン |
| `/guestbook/` | **芳名帳** | 余白の木霊板。Waline / Twikoo / Giscus コメントシステムに対応 |
| `/about/` | **このブログについて** | プロフィール、サイト指標、ソーシャルバッジ群 |

---

## ⚙️ 設定の分離仕様 (`_config.seihaku.yml`)

テーマのデフォルト値は汎用サンプルです（個人ブランドや専用 Hero 画像は含みません）。`npx hexo seihaku:init` 実行後は、サイトルートの `_config.seihaku.yml` に設定をまとめておくとテーマ更新時も上書きされません：

```yaml
# 1. ブランドと外観
author:
  name: ""                  # 空ならサイト _config.yml の author を使用
  title: "Writer & Creator"
  avatar: "/images/avatar.svg"
  description: "A calm personal blog for essays, notes and ideas."
slogan:
  primary: "Write quietly. Think deeply."   # 空なら非表示
  sub: "Essays, notes and small experiments."
style:
  accent_color: ""          # 空ならプリセット色を使用
  preset: "sakura"          # sakura | bamboo | indigo | charcoal

# 2. ヘッダーとフッター
header:
  hero_transparent: true
  cinema_hide_on_hero: false
footer:
  since: 2024
  start_date: ""            # 空なら since 年から経過日数を計算
  custom_text: ""           # 空なら slogan.primary を再利用
  icp: ""

# 3. フルスクリーン 2.5D パララックス Hero
hero:
  enable: true
  fullscreen: true
  layout: "editorial"       # editorial | centered | split
  watermark: ""             # 空なら著者名を使用
  watermark_opacity: 0.085
  parallax: true
  parallax_intensity: 1.0
  show_portrait: true
  scroll_cue: true
  h1_prefix: ""             # 空なら現在言語のデフォルト文案
  h1_italic: ""
  h1_suffix: ""
  badge_words: []           # 空なら現在言語のデフォルト語彙
  badge_delay: 2400
  quote: ""                 # 空なら slogan.primary
  orbital_text: ""          # 空なら現在言語のデフォルト装飾文字
  show_orbital: true
  seal_text: ""             # 縦書き印章テキスト。空なら非表示
  show_stats: true
  layers:
    scene: ""               # 任意：不透明 16:9 の背景画像（WebP/PNG、300KB 以下推奨）
    near: ""                # 任意：透過 PNG/WebP の前景レイヤー
    dark_invert: true       # ダークモードで自動反転。カラー画像や暗色画像は false
  social: []                # 例: [{ name: "GitHub", icon: "fab fa-github", link: "https://github.com/you" }]

# 4. ページヘッダー・記事・ギャラリー
pages:
  masthead_style: "editorial" # editorial | centered | minimal
  masthead_watermark: true
  show_eyebrow: false
post:
  default_cover: ""         # 関連記事の予備カバー。空なら非表示
  cover_parallax: true
  drop_cap: false
  copyright:
    enable: true
    copy_attribution: false # 長文コピー時に著者・出典を追記（デフォルト無効）
ai_summary:
  enable: false             # デフォルト無効。有効にすると要約カードを表示
  model_label: "AI"
  api_url: ""               # 安全なプロキシ URL。空ならローカル要約のみ
portfolio:
  featured_first: true
photos:
  layout: "masonry"         # masonry | grid

# 5. 機能スイッチ
features:
  preloader:
    enable: false           # デフォルト無効。初回表示を遮らない
  petal_breeze:
    enable: true
    petal_count: 10
  scroll_reveal:
    enable: true
  offline_file_protocol: true # 相対パス出力。サブディレクトリ配備や file:// に対応
  code_block:
    mac_dots: true
    copy_button: true
    word_wrap: true
    height_limit: 380

# 6. 友隣の輪 RSS 自動集約
friendcircle:
  enable: true
  auto_sync: true
  limit: 25
  sources: []
```

### 🖼️ カスタム Hero レイヤー（任意・デフォルトでは画像不要）

デフォルトの Hero はテーマ内蔵のインライン SVG と CSS グラデーションだけで構成され、**専用画像を同梱せず、画像リクエストも発生しません**。独自のビジュアルにしたい場合：

1. Midjourney、DALL·E、GPT Image、Nano Banana、Stable Diffusion、Figma など任意の画像ツールで 16:9（推奨 2560×1440）の画像を生成し、左側にテキスト用の余白を確保します。WebP（300KB 以下）でサイトの `source/images/hero-scene.webp` に保存します。
2. 必要なら同じキャンバスサイズの**透過**PNG/WebP（右上に枝葉や幾何学装飾など）を作成し、`source/images/hero-near.webp` に保存します。
3. `_config.seihaku.yml` で有効化します：

```yaml
hero:
  layers:
    scene: "/images/hero-scene.webp"
    near: "/images/hero-near.webp"
    dark_invert: true   # 水墨・モノクロ画は true、カラー画や暗色専用画は false
```

- `scene` は不透明 16:9 の背景画像です。読み込みに失敗しても内蔵の水墨 SVG が表示されるため、破損や空白にはなりません。
- `near` は任意の透過前景レイヤーです。右上寄りの構図がおすすめで、空なら描画されません。
- `dark_invert: true` はダークモードで `scene` を自動反転・色相補正します。フルカラーまたは暗色前提の画像では `false` にすると、わずかな減光のみで元の色を保ちます。
- 外部画像 URL も利用できます。画像は圧縮し、大きな原本をテーマリポジトリへコミットしないでください。

## 🛠️ テーマ CLI コマンド

```bash
# 全ページと分離設定を一括初期化
npx hexo seihaku:init

# デフォルトページ構造を強制上書きリセット
npx hexo seihaku:init --force

# 友隣 RSS と外部プラットフォームの手動同期
npx hexo seihaku:sync

# 実行環境、依存関係、ルーティングの健全性チェック
npx hexo seihaku:doctor
```

---

## 🙏 謝辞と敬意 (Acknowledgements)

本テーマのデザイン思想、ダイナミックアイランドのインタラクション、そして余白の呼吸感は、オープンソースコミュニティの偉大なクリエイターたちから多大なインスピレーションを受けています：

* **[Innei](https://innei.in) ([innei.dev](https://innei.dev))**：極上のデザインパラダイム（[Shiro](https://github.com/innei/shiro) や [Kami](https://github.com/innei/kami) など）を切り拓いた Innei に心からの敬意と感謝を捧げます。ミニマリズムのデジタルクラフトマンシップ、トップナビゲーションのダイナミックな触感、手描き波線インジケーターへのこだわりは、「栖白」の設計思想における最大のインスピレーション源となりました。
* **[Hexo](https://hexo.io/)**：高速でシンプル、拡張性に優れた静的サイトジェネレーター。
* **[GSAP](https://greensock.com/gsap/)**：流れるような物理スプリングアニメーションを提供する最高峰の動効エンジン。

---

## 📄 ライセンス (License)

本プロジェクトは [MIT License](LICENSE) のもとで公開されています。自由なカスタマイズや開発をお楽しみください！

<p align="center">
  Made with 🍃 and tranquility by <a href="https://github.com/kuailiaojie">kuailiaojie</a>.
</p>
