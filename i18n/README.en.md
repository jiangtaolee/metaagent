<div align="center">

<img src="../media/brand-mark.svg" alt="Meta-Agent Logo" width="84" height="84" />

# Meta-Agent

### Every Model. One Desk. Native & Local-First.

**An Open Local Multi-Agent Orchestrator & Native Windows Desktop Workbench**

<p>
  <a href="../README.md">简体中文</a> ·
  <strong>English</strong> ·
  <a href="README.ja.md">日本語</a> ·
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
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe"><strong>⬇ Download Setup.exe (Recommended)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe"><strong>⬇ Download Portable MetaAgent.exe</strong></a>
  &nbsp;·&nbsp;
  <a href="https://metaagent-app.pages.dev"><strong>🌐 Official Website</strong></a>
</p>

<br />

<img src="../media/showcase/hero-banner-en.png" alt="Meta-Agent Hero Showcase" width="100%" />

</div>

---

## Product Showcase

<table>
  <tr>
    <td width="50%" align="center">
      <img src="../media/showcase/workbench-en.png" alt="Native English Workbench" width="100%" /><br />
      <strong>Native Windows Workbench (English Default · 6-Language UI)</strong>
    </td>
    <td width="50%" align="center">
      <img src="../media/showcase/agent-hub.png" alt="9-Module Agent Hub" width="100%" /><br />
      <strong>9-Module Agent Hub (Subagents · Computer Control · Git · Remote)</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="../media/showcase/browser-pane.png" alt="Built-in Browser Side Pane" width="100%" /><br />
      <strong>Antigravity-Style Built-in Browser Pane (AI Takeover · Capture)</strong>
    </td>
    <td width="50%" align="center">
      <img src="../media/showcase/feedback-danmaku.png" alt="Private 1-on-1 Danmaku Feedback" width="100%" /><br />
      <strong>Private 1-on-1 Danmaku Feedback & Developer Reply Console</strong>
    </td>
  </tr>
</table>

<p align="center">
  <img src="../media/showcase/dopamine-zh.png" alt="Dopamine Candy Theme & Multi-Language UI" width="88%" /><br />
  <sub><strong>Dopamine Candy Theme & Live Multi-Language Switching</strong> · Optical Dark, Deep Sea, Dopamine Candy & Neon themes · Optional Mainland-China Network Audit can be disabled in 1 click</sub>
</p>

---

## Overview

Give Meta-Agent a goal, and **Codex, Claude Code, Antigravity, DeepSeek** — plus any cloud, open-source, or local model you connect — automatically plan, build inside isolated sandboxes, cross-review each other's work, and hand off seamlessly until done. All orchestration state, transcripts, incremental backups, and credentials stay strictly on your own PC (`127.0.0.1` loopback only).

---

## Key Features

- **Universal Model Compatibility & Native CLI Integration**: First-class support for Codex, Claude Code, Antigravity, and DeepSeek CLIs, plus built-in API & MCP integration for Grok, Kimi, Qwen, GLM, Gemini, MiniMax, Ollama, LM Studio, and any OpenAI/Anthropic-compatible endpoint. Automatic trace-preserving failover when a model hits quota limits.
- **Antigravity-Style Built-in Browser Side Pane**: Toggle a live interactive browser pane right inside the workbench — direct click/type/scroll, dynamic viewport scaling, AI page takeover, DOM snapshot extraction, and one-click capture-to-chat.
- **9-Module Agent Hub**:
  - **Parallel Subagents** & **Multi-Agent Swarm Collaborative Board**
  - **Dual-Mode Windows Computer Control**: High-DPI calibrated smooth foreground control AND silent background window control via Win32 `PrintWindow` + `PostMessage`
  - **`/rewind` Checkpoints & Visual Git Workbench**
  - **QR/PIN Remote Control Bridge**, **DSH Distributed SSH & Web Search**, **Cron Schedules / Memory / Hooks / Skills**, and **Permission Matrix & Budget Alerts**
- **4-Tier Permissions & Redline Guardrails**: `Read-Only → Execute → Auto-Review → Full Access`. Every write run takes an incremental backup with one-click undo; module development runs in isolated copies with pre-merge hash checks; redline actions (paid APIs, public publishing, credential edits, destructive Git commands) always require explicit user approval.
- **Native Windows Desktop Craft**: Frameless WebView2 shell with Optical Dark, Deep Sea, and Dopamine Candy/Neon themes, full-conversation Context accounting, clickable breadcrumb navigation, and an integrated ConPTY terminal.
- **Private 1-on-1 Danmaku Feedback**: A registered-user private feedback stream where your suggestions and the developer's replies are strictly isolated between you and the developer.

---

## Quick Start (Windows)

| Package | Download | Notes |
| :--- | :--- | :--- |
| **Installer Wizard (Recommended)** | [Setup.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe) | Choose any empty directory; installs `MetaAgent.exe`, `README.md`, and an empty `data/` folder without overwriting existing files |
| **Portable Single-File EXE** | [MetaAgent.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe) | Run directly from anywhere; automatically stores app data in `%LOCALAPPDATA%\MetaAgent` |

---

## Repository Modules

```text
metaagent/
├── docs/              # Static product website module (GitHub Pages source /docs)
├── i18n/              # Multilingual documentation module (EN / JA / KO / FR / ES)
├── media/             # Brand mark & Retina showcase screenshots
├── .github/           # Structured Bug / Feature issue templates
├── CHANGELOG.md       # Release history (v0.6.0 → v0.7.4)
├── SECURITY.md        # Local-first security architecture & disclosure policy
└── README.md          # Default Chinese homepage
```

---

## Contact & Feedback

- **Public Email (Open to Everyone, No Registration Required)**: Questions, bug reports, suggestions, or partnerships — email [**MetaAgent@163.com**](mailto:MetaAgent@163.com).
- **In-App Private Feedback**: Open the **Feedback** tab in Meta-Agent's left navigation rail after registering to send private 1-on-1 danmaku suggestions and receive direct developer replies.
- **Website**: [https://metaagent-app.pages.dev](https://metaagent-app.pages.dev) · [GitHub Pages Mirror](https://jiangtaolee.github.io/metaagent/)

---

<p align="center"><sub>© 2026 jiangtaolee. All rights reserved. Third-party model names, logos, and trademarks belong to their respective owners.</sub></p>
