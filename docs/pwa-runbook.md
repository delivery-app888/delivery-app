# PWA化の作業手順（ランブック）

**CLAUDE.md から移動（2026-09-15）**。コンテキスト・ダイエット v10 の目次化で、旧 `CLAUDE.md` / `AGENTS.md` の「PWA化の作業手順」「コマンドメモ」をここへ移した（本文は無改変）。仕様・設計ルールの正本は `docs/app-spec.md`。

## 最低限（数行）

- 工程はステップ1→6 の順。**データ構造は変更しない**（キー構造 `log:YYYY-MM-DD` 等も同じまま）
- GPS 取得失敗時は null で保存し、**エラーで止めない**
- オフラインで完全動作すること（Service Worker はキャッシュファースト）

---

## PWA化の作業手順

### ステップ1: プロジェクト初期化
1. Vite + React プロジェクトを作成
2. package.json に依存関係を追加（react, recharts, dexie, leaflet）
3. 元のdelivery_log_app.jsx を src/App.jsx に配置

### ステップ2: window.storage → IndexedDB 移行
- 現在のアプリは `window.storage.get/set/delete/list` を使用
- これをIndexedDB（Dexie.js）に置き換える
- キー構造は同じ: `log:YYYY-MM-DD`, `all-logs-index`, `monthly-goal`, `app-settings`
- データ構造は変更しない

### ステップ3: PWAマニフェスト + Service Worker
- manifest.json: name, short_name, theme_color, background_color, icons, start_url, display: "standalone"
- Service Worker: キャッシュファースト戦略（App Shell）
- オフラインで完全動作すること

### ステップ4: GPS実装
- 受注ボタン押下時: `navigator.geolocation.getCurrentPosition()` で座標取得 → `startLat, startLng`
- 配達完了時: 同様に → `endLat, endLng`
- GPS取得失敗時はnullのまま保存（エラーで止めない）
- ユーザーに位置情報許可を求めるのは初回受注時のみ

### ステップ5: 気象API連携
- Open-Meteo API: `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lng}&current_weather=true`
- GPS取得後に自動呼び出し
- レスポンスから temperature, weathercode, windspeed を取得
- 天候ゲートの手動選択と併用（API結果は参考データとして保存）

### ステップ6: MAP機能（Leaflet + OpenStreetMap）
- デイリーレポートに当日のマップ表示（無料）
- ピンの色分け: 🟡good(#EAB308) / ⚪normal(#9CA3AF) / 🔵bad(#3B82F6) / 🔴cancelled(#EF4444)
- プレミアム: 全期間表示 + 時間帯/曜日/会社/評価フィルター

## コマンドメモ

```bash
# 開発サーバー起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview

# GitHub Pagesデプロイ
npm run build && npx gh-pages -d dist
```
