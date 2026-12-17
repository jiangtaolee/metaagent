<div align="center">

<img src="media/brand-mark.svg" alt="Meta-Agent Logo" width="84" height="84" />

# Meta-Agent

### 万模兼容，一屏统御。原生直连，本地闭环。

**面向 Windows 的开放式本地多智能体调度台与桌面工作台**

<p>
  <strong>简体中文</strong> ·
  <a href="i18n/README.en.md">English</a> ·
  <a href="i18n/README.ja.md">日本語</a> ·
  <a href="i18n/README.ko.md">한국어</a> ·
  <a href="i18n/README.fr.md">Français</a> ·
  <a href="i18n/README.es.md">Español</a>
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
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe"><strong>⬇ 下载安装向导 Setup.exe（推荐）</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe"><strong>⬇ 下载免安装版 MetaAgent.exe</strong></a>
  &nbsp;·&nbsp;
  <a href="https://metaagent-app.pages.dev"><strong>🌐 访问产品官网</strong></a>
</p>

<br />

<img src="media/showcase/hero-banner-zh.png" alt="Meta-Agent 产品首屏展示" width="100%" />

</div>

---

## 界面实机演示

<table>
  <tr>
    <td width="50%" align="center">
      <img src="media/showcase/workbench-en.png" alt="默认英文工作台" width="100%" /><br />
      <strong>原生桌面工作台（默认英文 · 支持 6 国语言实时切换）</strong>
    </td>
    <td width="50%" align="center">
      <img src="media/showcase/agent-hub.png" alt="Agent 能力中心" width="100%" /><br />
      <strong>9 模块 Agent 能力中心（派子任务 / 电脑操控 / Git / 远程控制）</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="media/showcase/browser-pane.png" alt="内置浏览器侧栏" width="100%" /><br />
      <strong>Antigravity 同款内置浏览器侧栏（AI 接管 · 截屏入对话）</strong>
    </td>
    <td width="50%" align="center">
      <img src="media/showcase/feedback-danmaku.png" alt="私有 1 对 1 弹幕反馈" width="100%" /><br />
      <strong>私有 1 对 1 弹幕反馈与开发者回复台（严格隔离）</strong>
    </td>
  </tr>
</table>

<p align="center">
  <img src="media/showcase/dopamine-zh.png" alt="多巴胺糖果浅色主题（简体中文）" width="88%" /><br />
  <sub><strong>多巴胺糖果主题（简体中文界面）</strong> · 内置星穹暗黑 / 深海青 / 多巴胺糖果 / 多巴胺霓虹等多套主题；中国大陆代理「网络体检」支持海外用户一键关闭</sub>
</p>

---

## 核心理念

交代一个目标，**Codex、Claude Code、Antigravity、DeepSeek** 以及你接入的任意主流大模型会自动分工、在项目副本中开发验证、跨模型独立复审并接力交付。所有调度状态、对话记录、增量备份与凭据均留在你的本地电脑，默认仅监听 `127.0.0.1`。

---

## 核心特性

- **万模兼容与原生直连**：开箱深度适配 Codex、Claude Code、Antigravity、DeepSeek 四大 CLI，并支持通过统一内置框架与 MCP 无缝接入 Grok、Kimi、Qwen、GLM、Gemini、MiniMax、Ollama、LM Studio 及任意 OpenAI / Anthropic 兼容接口；单个模型额度耗尽时自动携 `trace` 换模接棒。
- **Antigravity 同款内置浏览器侧栏**：顶部一键呼出右侧实时交互浏览器，支持直接点击/打字/滚轮、动态视口自适应、AI 接管当前页、DOM 快照提取及一键截屏发送至对话输入框。
- **9 模块「Agent 能力中心」**：
  - **并行派子任务（Subagents）** 与 **多智能体 Swarm 协作室**
  - **前后台双模 Windows 电脑操控**：支持高分屏 DPI 校准的平滑前台控制，以及基于 Win32 `PrintWindow` + `PostMessage` 的后台静默操控
  - **`/rewind` 检查点回滚与可视化 Git 审查工作台**
  - **手机扫码远程控制桥接**、**DSH 分布式 SSH & 联网搜索**、**定时调度 / 记忆 / Hooks / Skills** 与 **权限规则矩阵 / 预算告警**
- **四档权限与安全护栏**：`只读 → 允许执行 → 自动审核 → 最高权限`，每次执行前自动增量备份支持一键撤回；模块开发强制在隔离项目副本中完成，合并前逐文件核对哈希；红线操作（付费接口、公开发布、修改凭据、Git 强推等）严格拦截交由用户确认。
- **多巴胺与星穹美学桌面端**：无边框 WebView2 原生外壳，内建星穹光学、深海青、多巴胺糖果/霓虹等多套主题与低功耗动态背景画布，支持全对话 Context 精准统计、顶部面包屑一键回退与 ConPTY 项目终端。
- **私有 1 对 1 弹幕反馈（Feedback）**：注册用户专属的私密反馈弹幕墙，你的建议与开发者回复仅你本人与开发者可见，其他用户完全隔离。

---

## 快速开始（Windows）

| 交付方式 | 下载链接 | 说明 |
| :--- | :--- | :--- |
| **可选路径安装向导（推荐）** | [Setup.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe) | 星空图形向导，自选空目录写入新版 `MetaAgent.exe` 与说明并创建空 `data/`，绝不覆盖已有文件或数据 |
| **绿色免安装单文件** | [MetaAgent.exe](https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe) | 双击即用，置于任意目录时数据自动隔离存于 `%LOCALAPPDATA%\MetaAgent` |

---

## 仓库模块结构

```text
metaagent/
├── docs/              # 官网静态站点模块（GitHub Pages 发布源 /docs）
├── i18n/              # 5 国多语言文档模块（EN / JA / KO / FR / ES）
├── media/             # 品牌标识与高清实机宣传演示图
├── .github/           # Issue 反馈模板与社区协作配置
├── CHANGELOG.md       # 版本更新日志（v0.6.0 → v0.7.4）
├── SECURITY.md        # 本地安全架构、校验与漏洞上报规范
└── README.md          # 中文主入口文档
```

---

## 联系与反馈

- **公开反馈邮箱（无需注册，向所有人开放）**：有任何使用问题、功能建议或合作意向，欢迎随时致信 [**MetaAgent@163.com**](mailto:MetaAgent@163.com)。
- **客户端私有反馈通道**：在 Meta-Agent 左侧导航栏点击 **「反馈」**，注册登录后即可通过 1 对 1 私有弹幕直接向开发者提交建议并接收专属回复。
- **产品官网**：[https://metaagent-app.pages.dev](https://metaagent-app.pages.dev) · [GitHub Pages 镜像](https://jiangtaolee.github.io/metaagent/)

---

<p align="center"><sub>© 2026 jiangtaolee. All rights reserved. 第三方模型名称、标识与商标归各自所有者所有。</sub></p>
