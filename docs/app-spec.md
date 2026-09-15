# 配達ログアプリ 仕様・設計ルール（正本）

**CLAUDE.md から移動（2026-09-15）**。コンテキスト・ダイエット v10 の目次化で、旧 `CLAUDE.md` / `AGENTS.md` の仕様・設計ルール本文をここへ移した（本文は無改変）。どの節がどこへ行ったかは `docs/context-diet-delivery-app-2026-09-15.md`。

## 最低限（数行）

拾い読み・部分読みでもこれだけは効かせる：

- 🔴 全データはユーザーの端末内に閉じる（外部送信しない）。外部 API へ渡すのは緯度経度のみ
- 🔴 `delivery` オブジェクトの構造を変更しない（フィールド追加のみ）。日付キーは `YYYY-MM-DD`
- 記録機能は全て無料。プレミアムは「分析の過去データ」と「MAP の過去ピン」だけ
- 最大幅 430px（スマホ想定）・ダークモード基準・最小フォント 9px（標準）/ 13px（大きめ）

---

## プロジェクト概要

フードデリバリー配達員向けの稼働記録・分析PWAアプリ。
Claude.aiアーティファクト上で開発したReact JSXアプリをPWAに変換し、段階的に機能を追加する。

## ターゲットユーザー

- 40代後半〜60代、ITリテラシー普通、堅実・コツコツ型
- フードデリバリーの副業で月5〜20万円を目指す人
- 分析が苦手な人でも直感的に使えるUIが必要

## 技術スタック

- **フロントエンド**: React 18（Vite）
- **スタイリング**: インラインスタイル（CSS-in-JS）、Tailwind不使用
- **グラフ**: Recharts
- **地図**: Leaflet + OpenStreetMap（フェーズ2で実装）
- **データ保存**: IndexedDB（Dexie.jsラッパー推奨）
- **GPS**: navigator.geolocation
- **天気**: Open-Meteo API（無料、APIキー不要）
- **ホスティング**: GitHub Pages or Cloudflare Pages
- **課金**: Stripe Checkout（将来）
- **フォント**: 'Hiragino Sans', 'Noto Sans JP', sans-serif

## ファイル構成

```
/
├── CLAUDE.md              ← Claude Code の入口（索引のみ・v10）
├── AGENTS.md              ← Codex 等の AI エージェント入口（索引のみ）
├── ROADMAP.md             ← 事業計画・機能ロードマップ
├── docs/
│   ├── app-spec.md        ← このファイル（仕様・設計ルールの正本）
│   ├── pwa-runbook.md     ← PWA化の作業手順・コマンドメモ
│   ├── workflow-orchestration.md
│   └── user-todo.md
├── src/
│   ├── App.jsx            ← メインアプリ（元のdelivery_log_app.jsx）
│   ├── main.jsx           ← エントリーポイント
│   ├── db.js              ← IndexedDBラッパー（window.storageから移行）
│   ├── themes.js          ← DARK/LIGHTテーマ定数
│   ├── constants.js       ← 天候・会社・注文タイプ等の定数
│   ├── utils.js           ← 日時フォーマット、計算ユーティリティ
│   ├── components/        ← 将来的にコンポーネント分割
│   └── assets/            ← アイコン等
├── public/
│   ├── index.html
│   ├── manifest.json      ← PWAマニフェスト
│   ├── sw.js              ← Service Worker
│   ├── icon-192.png       ← PWAアイコン
│   └── icon-512.png       ← PWAアイコン
├── package.json
└── vite.config.js
```

## 重要な設計ルール

### UIルール
- 最小フォントサイズ: 標準モード9px、大きめモード13px
- ボタン高さ: 通常54px、受注/配達完了65px
- 最大幅: 430px（スマホ想定）
- 色: ダークモード基準で設計、ライトモードはコントラスト調整
- 円グラフ: タッチ選択無効（pointerEvents: none, activeIndex: -1）
- グラフアニメーション: 画面遷移時に1回だけ、1.5秒後に停止

### データルール
- 全データはユーザーの端末内に閉じる（外部送信しない）
- deliveryオブジェクトの構造を変更しない（フィールド追加のみ）
- 日付キーは `YYYY-MM-DD` 形式
- 保存はデータ変更後300msデバウンスで自動保存

### マネタイズルール
- 記録機能は全て無料（制限しない）
- 分析の「過去データ」がプレミアム
- MAPの「過去ピン」がプレミアム
- デイリーレポート（当日のみ）は無料
- プレミアム画面はblur(3px)でチラ見せ
- isPremium フラグ1つで全画面の有料/無料を制御

### セキュリティルール
- GPS座標はローカルのみに保存
- 外部APIへの送信は緯度経度のみ（個人特定不可）
- プライバシーポリシーを用意すること

## 現在のアプリの状態

- `src/App.jsx` (元 delivery_log_app.jsx) が全機能を1ファイルに含む
- 約1400行のReact関数コンポーネント
- `window.storage` APIに依存（PWA化でIndexedDBに移行が必要）
- Rechartsのimportあり
- isPremium は useState(false) でハードコード中
- デモデータ生成機能あり（本番前に削除予定）

## 参考リンク

- Open-Meteo API: https://open-meteo.com/en/docs
- Leaflet: https://leafletjs.com/
- OpenStreetMap: https://www.openstreetmap.org/
- Dexie.js: https://dexie.org/
- Recharts: https://recharts.org/
- Stripe: https://stripe.com/docs
