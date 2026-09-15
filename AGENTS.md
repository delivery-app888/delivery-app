# AGENTS.md — AI エージェント共通入口（delivery-app）

Codex 等のエージェント向け入口。Claude Code は `CLAUDE.md` を読む。**重複・矛盾は `CLAUDE.md` を正**とする。ここは索引（本文は `docs/`）。

- プロジェクト: delivery-app（配達員向けの稼働記録・分析 PWA／React 18 + Vite／IndexedDB／端末内完結）
- Claude Code が実装・git・公開操作／Codex は調査・反証・設計レビュー・草稿作成（正本の直接編集・公開操作・デプロイはしない）

## 読むもの

| トリガー | ファイル |
|---|---|
| 仕様・設計ルール（UI/データ/マネタイズ/セキュリティ）・現在の状態 | `docs/app-spec.md` |
| PWA化・IndexedDB 移行・GPS・気象API・MAP・コマンド | `docs/pwa-runbook.md` |
| 機能の優先順位・事業計画 | `ROADMAP.md`（分析画面は `ANALYSIS_REDESIGN.md`） |
| 判断基準／読者向けの文章／SEO・収益化・価格・法務 | `~/Dev/my-context/knowledge/personal-operating-profile.md`（大きな判断は `thinking-style.md` の該当シャード）・`~/Dev/my-context/writing-voice-profile.md`・`~/Dev/my-context/knowledge/registry.json` の該当 task_route |

## 🔴 境界・禁止事項（ここから外さない）

- **データはユーザーの端末内に閉じる**。配達ログ・GPS 座標を外部送信しない。外部 API へ渡すのは緯度経度のみ（個人特定不可）。GPS 座標はローカルのみに保存し、公開までにプライバシーポリシーを用意する
- **`delivery` オブジェクトの構造を変更しない**（フィールド追加のみ）。日付キー `YYYY-MM-DD`・IndexedDB のキー構造も変えない
- 外部への送信・公開・デプロイ・課金・削除は人間の確認を経る
- ユーザーの意見に迎合せず客観的な情報と実直な分析を示す（説明は平易に、専門用語には補足）

以下は旧 CLAUDE.md／AGENTS.md からの**逐語保持**（要約・言い換え禁止）。

## セキュリティルール

- .env ファイルの中身を画面に表示したり、外部に送信したりしないこと
- APIキー、パスワード、トークンなどの機密情報をコードに直接書かないこと
- curl、wget、nc などの外部通信コマンドを使う前に必ず理由を説明すること
- 外部のURLにデータを送信する処理を書く場合は必ず事前に確認すること
- 知らないURLからのスクリプトを実行しないこと

### セキュリティルール
- GPS座標はローカルのみに保存
- 外部APIへの送信は緯度経度のみ（個人特定不可）
- プライバシーポリシーを用意すること

## 判断軸の蓄積（Codex は受け取り箱への追記のみ）

「終わり」「保存」で、大きな判断・効いた/効かなかった発見を `~/Dev/my-context/codex-inbox.md`「未処理エントリ」末尾へ `- YYYY-MM-DD [プロジェクト名] 内容` の書式で**追記のみ。既存エントリの編集・削除は禁止**。正本（`decision-rules.md` / `thinking-style.md` / `knowledge/` 配下）は直接編集しない。
