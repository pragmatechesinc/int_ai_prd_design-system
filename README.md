# Pragmateches Design System — docs site

[Claude Design](https://claude.ai/design) のハンドオフバンドルから実装した、Pragmateches デザインシステムのドキュメントサイト（デジタル庁 DS 型）。

## このリポジトリの状態

**実装済み: ランディングページ（`index.html`）のみ。**

`index.html` は文書サイトのトップページで、ヒーローカード + 8 枚のナビカード + 共有クローム（ヘッダー / 左サイドバー）から成る。デザインの正本アーティファクト（トークン・レイアウト CSS・アセット）はバンドルから忠実にコピーしている。

```
pragmateches-ds/
├── index.html             ランディングページ（実装済み）
├── colors_and_type.css    49 ブランドトークン + .type-* ユーティリティ（バンドルから忠実コピー）
├── docs/
│   └── _styles.css        サイト共有レイアウト（@import ../colors_and_type.css）
└── assets/
    ├── pragmateches-logo.png   ヘッダー / ヒーローのワードマーク
    └── jitsu-mark.svg          favicon
```

## ローカルで開く

CSS の `@import` と相対パスを使うため、`file://` 直開きではなく簡易サーバ経由で開く:

```bash
cd pragmateches-ds
python -m http.server 8000
# → http://localhost:8000/
```

## プロトタイプからの実装上の判断

- **クロームを静的 HTML 化**: バンドルの `index.html` は実行時に `docs/_chrome.js` でヘッダーとサイドバーを注入していた。スタンドアロンのランディングページとして堅牢にするため、同じマークアップを静的 HTML として `index.html` に直接記述した（JS 依存・レイアウトのちらつきなし、描画結果は同一）。
- **アクセシビリティ追加**: skip link、`<nav aria-label>`、現在地に `aria-current="page"`、キーボード focus リング（crimson）、`<img alt>`、`lang="ja"`、meta description / OG / theme-color。
- **ヒーローの計数値はバンドルの `index.html` のまま**（COMPONENTS 15 種 / TOKENS 49 / v0.2.0 / 2026-05-23）。チャット履歴ではコンポーネントが 23 種まで増えているが、ユーザーが開いていた正本ファイルの表記を尊重して改変していない。

## 未実装（スコープ外）

サイドバーとナビカードは `docs/` 配下の 9 ページ（getting-started / principles / colors / typography / spacing / iconography / components / voice / changelog）を参照するが、**今回のスコープはランディングページのみ**のため、これらのページはまだ存在しない（リンクは設計通り配置済み・中身は後日）。バンドル内に各ページの HTML プロトタイプがあるので、続けて実装する場合はそれを正本にする。
