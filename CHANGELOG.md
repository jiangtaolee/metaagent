# Changelog / 版本更新日志

All notable releases of **Meta-Agent** are documented in this file.  
Download official Windows builds from [GitHub Releases](https://github.com/jiangtaolee/metaagent/releases).

---

## [v0.7.4](https://github.com/jiangtaolee/metaagent/releases/tag/v0.7.4) — 2026-12-17
### Added
- **Global 6-Language UI (English Default)**: Live, lossless language switching across `English`, `简体中文`, `日本語`, `한국어`, `Français`, and `Español` via both the top titlebar (`EN ▾`) and App Menu (`≡`).
- **Optional Mainland-China Network Audit Toggle**: Clearly scoped to Mainland China proxy users; international users can disable Network Audit in one click to hide the titlebar pill and halt all exit-IP probes.
- **Modular Repository Layout & 6-Language Showcase**: Organized public portal into `docs/`, `i18n/`, `media/`, and `.github/`, with 7 Retina product screenshots.

---

## [v0.7.3](https://github.com/jiangtaolee/metaagent/releases/tag/v0.7.3) — 2026-12-17
### Added
- **Private 1-on-1 Danmaku Feedback Module**: Registered-user-only private feedback wall powered by Cloudflare Workers + D1 (APAC), with PBKDF2-SHA256 password hashing, HS256 JWT auth, strict per-user isolation, and a dedicated Developer Reply Console.
- **Public Email Support (`MetaAgent@163.com`)**: Accessible to everyone (no registration required) inside both the desktop app and the promotional website.

---

## [v0.7.2](https://github.com/jiangtaolee/metaagent/releases/tag/v0.7.2) — 2026-12-17
### Added
- **Antigravity-Style Built-in Browser Side Pane**: Interactive Chrome/Edge CDP side pane with click/type/scroll, dynamic viewport scaling (`Emulation.setDeviceMetricsOverride`), AI page takeover, DOM snapshot extraction, and one-click capture-to-chat.
- **Stability Fixes**: Resolved edge-case regressions in `/goal` summary notes, review rework handover, module submission, and agent login status codes.

---

## [v0.7.1](https://github.com/jiangtaolee/metaagent/releases/tag/v0.7.1) — 2026-12-17
### Added & Improved
- **Dual-Mode Windows Computer Control**: HiDPI-calibrated smooth foreground control plus silent background window capture & input (`PrintWindow` + `PostMessage`).
- **Full-Conversation Context Inspector**: Accurate token & budget accounting across all agents, steps, memories, and UI content.
- **Clickable Breadcrumb Navigation**: One-click jump back to workspace directory or active thread from the slim 34px Antigravity-inspired titlebar.

---

## [v0.7.0](https://github.com/jiangtaolee/metaagent/releases/tag/v0.7.0) — 2026-12-16
### Added
- **9-Module Agent Hub**: Parallel Subagents, Swarm Collaborative Board, Chrome CDP Browser Agent, Windows Computer Control, `/rewind` Checkpoints & Visual Git Workbench, QR/PIN Remote Control Bridge, DSH Distributed SSH & Web Search, Cron Schedules / Memory / Hooks / Skills, and Permission Matrix & Budget Alerts.
- **Dopamine Themes**: Dopamine Candy (light) & Dopamine Neon (dark) themes with floating bubble ambient canvas.
- **Composer Pro**: Screenshot paste/drop, `@file` fuzzy autocomplete, slash command palette, and Web Speech voice input.

---

## [v0.6.0 – v0.6.2](https://github.com/jiangtaolee/metaagent/releases/tag/v0.6.2) — 2026-12-16
### Added
- Open Multi-Model Expansion (Grok, Kimi, Qwen, GLM, Gemini, MiniMax, Ollama, LM Studio, and OpenAI/Anthropic-compatible APIs).
- Quota reset countdown display, Claude-Code-style Context panel, anchored Appearance popover, and official prism-M branding.
