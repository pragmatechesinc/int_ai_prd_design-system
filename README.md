# Pragmateches Design System — docs site

[Claude Design](https://claude.ai/design) のハンドオフバンドルから実装した、Pragmateches デザインシステムのドキュメントサイト（デジタル庁 DS 型）。

**公開先（GitHub Pages）**: https://pragmatechesinc.github.io/int_ai_prd_design-system/

## 構成

ランディング + 9 ページのドキュメントサイト。左サイドバー固定ナビ。

```
pragmateches-ds/
├── index.html             ランディング（ヒーロー + 8 ナビカード）
├── colors_and_type.css    97 トークン（コア 86 + セマンティックエイリアス 11）+ .type-* ユーティリティ
├── components.css         22 コンポーネントのリファレンス実装 CSS
├── .nojekyll              Jekyll を無効化（_styles.css 等 _ 始まりを配信するため必須）
├── docs/
│   ├── _styles.css        サイト共有レイアウト（@import ../colors_and_type.css）
│   ├── _chrome.js         共有ヘッダー + サイドバーを注入（全ページの nav 正本）
│   ├── getting-started.html   01 はじめに
│   ├── principles.html        02 デザイン原則
│   ├── colors.html            03 カラー
│   ├── typography.html        04 タイポグラフィ
│   ├── spacing.html           05 スペーシング・形
│   ├── iconography.html       06 アイコン（Lucide）
│   ├── components.html        07 コンポーネント（22 種）
│   ├── voice.html             08 声と調子
│   └── changelog.html         09 変更履歴
└── assets/
    ├── pragmateches-logo.png  ヘッダー / ヒーローのワードマーク
    └── jitsu-mark.svg         favicon
```

## ローカルで開く

CSS の `@import` と相対パスを使うため、`file://` ではなく簡易サーバ経由で:

```bash
cd pragmateches-ds
python -m http.server 8000   # → http://localhost:8000/
```

## プロトタイプからの実装上の判断

- **共有クロームは `docs/_chrome.js` に一本化**。ヘッダー + サイドバーを全ページに注入し、nav 定義はこの 1 ファイルが正本。ランディングも同じ仕組みを使う（ページ追加時の二重管理を避けるため）。
- **アクセシビリティ**: skip link、`aria-current="page"`、サイドバーの `aria-label`、キーボード focus リング（crimson）を `_chrome.js` / `_styles.css` で全ページに付与。各ページ head に preconnect / theme-color。
- **公開用にデモデータを汎用化**（GitHub Pages は public のため）:
  - 金額 → 明らかなダミー（例: `¥ 12,345,678` / `¥ 5.0 億`）。同一カード内の整合（売上−原価=粗利、内訳合計=総額）は保持。
  - 売上に紐づく実績パーセント（前年比・粗利率）→ 丸めたダミー値。
  - 内部参照（private リポ名・社内ツール名/パス）→ 中立的な記述に置換。
  - クライアント名（ABC商事 等）・メンバー名（山田太郎 等）・ID（proj-04f3a 等）・日付は元から明確なプレースホルダーのため据え置き。
- **基盤への純化（v0.3.0）**: 個別ソリューション（AI Team Dashboard）固有のトークン・コンポーネント・製品マークを削除し、汎用パターンはデモを中立化。コンポーネント 23 → 17、トークン 49 → 39。
- **アクセシビリティと配布性（v0.4.0）**: Google Fonts の `@import` 自動読み込みを廃止し、各ページ `<head>` での `<link>` 読み込みに変更。モバイル（900px 未満）はドロワーナビゲーション（ハンバーガー + オーバーレイ）。アイコンは Lucide 一本化。
- **コンポーネント拡充とチャート規範（v0.5.0）**: フォームコントロール 5 種（チェックボックス / ラジオ / トグル / ページネーション / ツールチップ）を追加し 17 → 22 種に。チャートカラー規範（既存トークンのみで系列色を定義）を追加し、コードコピー・ページ内目次・HEX コピー等のドキュメント UX を強化。

## ブランド資産の注意

公式ロゴ・正式ブランドガイドは未支給。`pragmateches-logo.png` はワードマーク、`jitsu-mark.svg` は暫定マーク（favicon）。正式版が支給され次第差し替える。
