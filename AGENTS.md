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
| ユーザーの判断基準 | `~/Dev/my-context/knowledge/personal-operating-profile.md`（大きな判断のときだけ `thinking-style.md` の該当シャード） |
| 読者向けの文章 | `~/Dev/my-context/writing-voice-profile.md` |
| SEO・収益化・価格・法務/PR 表記 | `~/Dev/my-context/knowledge/registry.json` の該当 task_route だけ |

## 🔴 境界・禁止事項（ここから外さない）

- **データはユーザーの端末内に閉じる**。配達ログ・GPS 座標を外部送信しない。外部 API へ渡すのは緯度経度のみ（個人特定不可）。GPS 座標はローカルのみに保存し、公開までにプライバシーポリシーを用意する
- **`delivery` オブジェクトの構造を変更しない**（フィールド追加のみ）。日付キー `YYYY-MM-DD`・IndexedDB のキー構造も変えない
- `.env`・APIキー・パスワード・トークンを表示・送信・コミットしない。機密情報をコードに直接書かない
- curl・wget・nc など外部通信コマンドは使う前に理由を説明する。外部 URL への送信処理は事前確認。知らない URL のスクリプトを実行しない
- 外部への送信・公開・デプロイ・課金・削除は人間の確認を経る
- ユーザーの意見に迎合せず客観的な情報と実直な分析を示す（説明は平易に、専門用語には補足）

## 判断軸の蓄積（Codex は受け取り箱への追記のみ）

「終わり」「保存」「セーブ」のとき、大きな判断（比較・却下・採用と理由）・効いた/効かなかった発見を `~/Dev/my-context/codex-inbox.md`「未処理エントリ」の**末尾に追記**する（書式 `- YYYY-MM-DD [プロジェクト名] 内容`）。**追記のみ。既存エントリの編集・削除は禁止**。正本（`decision-rules.md` / `thinking-style.md` / `knowledge/` 配下）は直接編集しない（蒸留は Claude Code 側）。
