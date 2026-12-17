<div align="center">

<img src="../media/brand-mark.svg" alt="Meta-Agent Logo" width="84" height="84" />

# Meta-Agent

### あらゆるモデルを、ひとつのローカル司令台へ。

**Windows 向けオープン・ローカル マルチエージェント統合ワークベンチ**

<p>
  <a href="../README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <strong>日本語</strong> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.es.md">Español</a>
</p>

<p>
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest">
    <img src="https://img.shields.io/github/v/release/jiangtaolee/metaagent?style=for-the-badge&color=6ea4ff&label=Latest%20Release" alt="Latest Release" />
  </a>
  <a href="https://metaagent-app.pages.dev">
    <img src="https://img.shields.io/badge/Website-metaagent--app.pages.dev-7a74f2?style=for-the-badge" alt="Official Website" />
  </a>
  <a href="mailto:MetaAgent@163.com">
    <img src="https://img.shields.io/badge/Contact-MetaAgent%40163.com-4cc88e?style=for-the-badge" alt="Contact Email" />
  </a>
</p>

<p>
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe"><strong>⬇ インストーラー Setup.exe をダウンロード（推奨）</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe"><strong>⬇ ポータブル版 MetaAgent.exe</strong></a>
  &nbsp;·&nbsp;
  <a href="https://metaagent-app.pages.dev"><strong>🌐 公式サイト</strong></a>
</p>

<br />

<img src="../media/showcase/hero-banner-en.png" alt="Meta-Agent Showcase" width="100%" />

</div>

---

## 画面スクリーンショット

<table>
  <tr>
    <td width="50%" align="center">
      <img src="../media/showcase/workbench-en.png" alt="Workbench" width="100%" /><br />
      <strong>ネイティブワークベンチ（標準英語・6言語リアルタイム切替）</strong>
    </td>
    <td width="50%" align="center">
      <img src="../media/showcase/agent-hub.png" alt="Agent Hub" width="100%" /><br />
      <strong>9モジュール Agent 機能センター（並列実行・PC操作・Git）</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="../media/showcase/browser-pane.png" alt="Built-in Browser" width="100%" /><br />
      <strong>内蔵ブラウザサイドペイン（AI 操作・ワンクリックキャプチャ）</strong>
    </td>
    <td width="50%" align="center">
      <img src="../media/showcase/feedback-danmaku.png" alt="Private Feedback" width="100%" /><br />
      <strong>1対1 プライベート弾幕フィードバック ＆ 開発者返信コンソール</strong>
    </td>
  </tr>
</table>

<p align="center">
  <img src="../media/showcase/dopamine-zh.png" alt="Dopamine Theme" width="88%" /><br />
  <sub><strong>ドーパミンキャンディテーマ ＆ 多言語 UI</strong> · 中国本土向けネットワーク診断は海外ユーザーならワンクリックでオフ可能</sub>
</p>

---

## 概要

目標を伝えるだけで、**Codex、Claude Code、Antigravity、DeepSeek** をはじめ、接続したあらゆるクラウド・オープンソース・ローカルモデルが自動的に役割分担し、サンドボックス内で開発・検証・相互レビュー・引き継ぎまで完了します。スケジュール、履歴、差分バックアップ、認証情報はすべて自分の PC 内（`127.0.0.1` のみバインド）に完結します。

---

## 主な機能

- **マルチモデル統合とネイティブ CLI 連携**：Codex / Claude Code / Antigravity / DeepSeek に標準対応するほか、Grok、Kimi、Qwen、GLM、Gemini、MiniMax、Ollama、LM Studio や任意の OpenAI / Anthropic 互換 API を統一インターフェースで接続可能。クォータ到達時は実行トレースを引き継いで自動的に別モデルへ切り替えます。
- **Antigravity スタイルの内蔵ブラウザサイドペイン**：ワンクリックでインタラクティブな内蔵ブラウザを展開。直接クリック・入力・スクロール、動的ビューポート調整、AI によるページ操作、DOM スナップショット取得、ワンクリック画面キャプチャ送信に対応。
- **9 モジュール構成の「Agent 能力センター」**：
  - **並列サブエージェント（Subagents）** ＆ **マルチエージェント Swarm 協調ボード**
  - **フォアグラウンド / バックグラウンド両対応の Windows PC 操作**：高 DPI 補正済みの滑らかな前面操作に加え、Win32 `PrintWindow` + `PostMessage` によるバックグラウンド静穏操作を実現
  - **`/rewind` チェックポイント復元 ＆ ビジュアル Git ワークベンチ**
  - **QR/PIN リモート操作ブリッジ**、**DSH 分散 SSH ＆ Web 検索**、**定期スケジュール / メモリ / Hooks / Skills**、**権限ルール行列 ＆ 予算アラート**
- **4 段階権限とレッドライン保護**：`読み取り専用 → 実行許可 → 自動レビュー → フル権限`。実行前の自動増分バックアップとワンクリック取り消し、コピー環境でのモジュール開発とマージ前ハッシュ照合を標準搭載。課金 API・公開・認証変更・破壊的 Git 操作は必ずユーザー承認を要求します。
- **ネイティブ Windows デスクトップ体験**：WebView2 フレームレスウィンドウ、光学ダーク / ドーパミンキャンディ・ネオンなどの複数テーマ、会話全体のコンテキスト計測、パンくずナビゲーション、ConPTY 内蔵ターミナル。
- **1 対 1 プライベート弾幕フィードバック**：登録ユーザー限定の非公開弾幕フィードバック。投稿内容と開発者の返信は本人と開発者のみ閲覧可能で、他ユーザーからは完全に隔離されます。

---

## クイックスタート（Windows）

| パッケージ | ダウンロード | 説明 |
| :--- | :--- | :--- |
| **インストーラー（推奨）** | [Setup.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe) | 任意の空フォルダへ `MetaAgent.exe` とガイドを配置し、既存ファイルやデータを上書きしません |
| **ポータブル単体版** | [MetaAgent.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe) | そのまま起動可能。データは自動的に `%LOCALAPPDATA%\MetaAgent` へ分離保存されます |

---

## お問い合わせ・フィードバック

- **公開メールアドレス（登録不要・どなたでも利用可能）**：ご質問・不具合報告・ご提案は [**MetaAgent@163.com**](mailto:MetaAgent@163.com) までお気軽にご連絡ください。
- **アプリ内プライベートフィードバック**：Meta-Agent 左ナビゲーションの **「反馈 (Feedback)」** から登録・ログインすると、1 対 1 の非公開弾幕で開発者と直接やり取りできます。
- **公式サイト**：[https://metaagent-app.pages.dev](https://metaagent-app.pages.dev) · [GitHub Pages ミラー](https://jiangtaolee.github.io/metaagent/)

---

<p align="center"><sub>© 2026 jiangtaolee. All rights reserved. 記載のサードパーティ製品名・ロゴ・商標は各所有者に帰属します。</sub></p>
