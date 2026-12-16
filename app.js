/* ==========================================================================
   Meta-Agent Promo Website — Interactive Engine & Tri-Theme Ambient Canvas
   Zero external dependencies · 30fps capped canvas · Reduced-motion safe
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ------------------------------------------------------------------------
     Tri-Theme Switcher (optical | cyber | guofeng)
     ------------------------------------------------------------------------ */
  const THEME_COPY = {
    optical: {
      name: "星穹光学 Optical",
      eyebrow: "OPEN MULTI-AGENT ORCHESTRATOR · ANY MODEL · WINDOWS NATIVE",
      tagline: "万模兼容，一屏统御。原生直连，本地闭环。"
    },
    cyber: {
      name: "赛博脉冲 Cyber",
      eyebrow: "OPEN AGENT MATRIX // ANY CLI · ANY LLM // LOOPBACK 127.0.0.1",
      tagline: "不限模型阵营，沙箱锁死边界。全息调度市面上所有智能体。"
    },
    guofeng: {
      name: "玄墨丹青 Guofeng",
      eyebrow: "玄墨御器 · 万模归宗 · 本地闭环调度台",
      tagline: "一屏御万灵，墨卷留真迹。规矩在先，方能收放自如。"
    }
  };

  let currentTheme = "optical";
  const themeButtons = document.querySelectorAll("[data-theme-target]");
  const heroEyebrowText = document.querySelector("#hero-eyebrow .eyebrow-text");
  const heroTagline = document.getElementById("hero-tagline");

  function applyTheme(theme, silent = false) {
    if (!THEME_COPY[theme]) theme = "optical";
    currentTheme = theme;
    root.setAttribute("data-theme", theme);

    themeButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeTarget === theme);
    });

    if (heroEyebrowText) heroEyebrowText.textContent = THEME_COPY[theme].eyebrow;
    if (heroTagline) heroTagline.textContent = THEME_COPY[theme].tagline;

    try {
      localStorage.setItem("meta_agent_promo_theme", theme);
    } catch (_) {
      // Ignore storage failures in restricted contexts
    }

    initParticles();
    if (!silent) {
      showToast(`已切换美学皮肤：${THEME_COPY[theme].name}`);
    }
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyTheme(btn.dataset.themeTarget));
  });

  /* ------------------------------------------------------------------------
     30fps Capped Theme-Adaptive Ambient Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("ambient-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let width = 0;
  let height = 0;
  let particles = [];
  let clouds = [];
  let lastFrame = 0;
  const FRAME_INTERVAL = 1000 / 30; // Strictly capped at 30 fps

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    particles = [];
    clouds = [];
    const count = Math.min(72, Math.max(36, Math.floor((width * height) / 24000)));

    if (currentTheme === "optical") {
      for (let i = 0; i < count; i++) {
        const isStreak = i % 3 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: isStreak ? -0.55 - Math.random() * 0.9 : (Math.random() - 0.5) * 0.12,
          vy: isStreak ? 0.95 + Math.random() * 1.4 : (Math.random() - 0.5) * 0.12,
          len: isStreak ? 18 + Math.random() * 34 : 0,
          r: isStreak ? 1.1 : 0.7 + Math.random() * 1.3,
          alpha: 0.18 + Math.random() * 0.45,
          hue: i % 5 === 0 ? "245, 215, 161" : "154, 198, 255"
        });
      }
    } else if (currentTheme === "cyber") {
      for (let i = 0; i < count; i++) {
        const cyan = i % 3 !== 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0,
          vy: 1.4 + Math.random() * 2.4,
          len: 20 + Math.random() * 44,
          r: 1.2,
          alpha: 0.2 + Math.random() * 0.45,
          hue: cyan ? "0, 240, 255" : "255, 42, 133"
        });
      }
    } else {
      // Guofeng: drifting Xuan-ink mist + rising gilded fireflies
      for (let i = 0; i < 6; i++) {
        clouds.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 160 + Math.random() * 200,
          vx: 0.12 + Math.random() * 0.18,
          vy: (Math.random() - 0.5) * 0.08,
          alpha: 0.045 + Math.random() * 0.04,
          tone: i % 2 === 0 ? "222, 182, 107" : "216, 74, 60"
        });
      }
      for (let i = 0; i < Math.floor(count * 0.85); i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -0.25 - Math.random() * 0.55,
          r: 1 + Math.random() * 1.9,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.25 + Math.random() * 0.55,
          hue: i % 6 === 0 ? "226, 98, 82" : "232, 194, 120"
        });
      }
    }
  }

  function drawFrame(now) {
    if (!ctx) return;
    requestAnimationFrame(drawFrame);
    if (document.hidden || prefersReducedMotion.matches) return;
    if (now - lastFrame < FRAME_INTERVAL) return;
    lastFrame = now;

    // Smoothly damp subtle pointer parallax for living depth
    parallaxX += (targetParallaxX - parallaxX) * 0.06;
    parallaxY += (targetParallaxY - parallaxY) * 0.06;

    ctx.clearRect(0, 0, width, height);

    if (currentTheme === "guofeng") {
      for (const c of clouds) {
        c.x += c.vx;
        c.y += c.vy;
        if (c.x - c.r > width) c.x = -c.r;
        const cx = c.x + parallaxX * 14;
        const cy = c.y + parallaxY * 14;
        const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, c.r);
        grad.addColorStop(0, `rgba(${c.tone}, ${c.alpha})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, c.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -50) p.x = width + 30;
      if (p.x > width + 50) p.x = -30;
      if (p.y < -50) p.y = height + 30;
      if (p.y > height + 50) p.y = -30;

      const px = p.x + parallaxX * (p.r * 6);
      const py = p.y + parallaxY * (p.r * 6);

      if (currentTheme === "optical") {
        if (p.len > 0) {
          const grad = ctx.createLinearGradient(px, py, px - p.vx * p.len, py - p.vy * p.len);
          grad.addColorStop(0, `rgba(${p.hue}, ${p.alpha})`);
          grad.addColorStop(1, `rgba(${p.hue}, 0)`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = p.r;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px - p.vx * p.len, py - p.vy * p.len);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (currentTheme === "cyber") {
        const grad = ctx.createLinearGradient(px, py, px, py - p.len);
        grad.addColorStop(0, `rgba(${p.hue}, ${p.alpha})`);
        grad.addColorStop(1, `rgba(${p.hue}, 0)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = p.r;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, py - p.len);
        ctx.stroke();
      } else {
        p.phase += 0.04;
        const flicker = 0.55 + 0.45 * Math.sin(p.phase);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha * flicker})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  let parallaxX = 0;
  let parallaxY = 0;
  let targetParallaxX = 0;
  let targetParallaxY = 0;
  window.addEventListener("pointermove", (e) => {
    if (prefersReducedMotion.matches || !width || !height) return;
    targetParallaxX = (e.clientX / width - 0.5) * 1.4;
    targetParallaxY = (e.clientY / height - 0.5) * 1.4;
  }, { passive: true });

  resizeCanvas();
  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
  });

  // Restore saved theme or default to optical
  let savedTheme = "optical";
  try {
    savedTheme = localStorage.getItem("meta_agent_promo_theme") || "optical";
  } catch (_) {}
  applyTheme(savedTheme, true);

  if (!prefersReducedMotion.matches) {
    requestAnimationFrame(drawFrame);
  }

  /* ------------------------------------------------------------------------
     Hero Interactive Desktop Workbench Mockup
     ------------------------------------------------------------------------ */
  const WB_TASKS = {
    workflow: {
      bannerBadge: "智能工作流 · 自动审核",
      bannerText: "总管 Codex 已派单给 Claude 实现，由 Antigravity 独立复审（生产者不自审）",
      bannerBtn: "触发局部复审",
      bannerToast: "Antigravity 独立复审完成：仅核对本轮修改块，其余代码逐字保留",
      stepLabel: "【步骤 3/4】局部修改块精准合并与单测回归",
      agents: [
        { name: "Codex 总管", logo: "assets/logos/codex.svg" },
        { name: "Claude 执行", logo: "assets/logos/claude.svg" },
        { name: "Antigravity 复审", logo: "assets/logos/antigravity.svg" }
      ],
      codeTitle: "meta_agent/rework.py · 修改块合并预览（未涉及内容逐字保留）",
      codeLines: [
        { type: "ctx", text: "  def apply_targeted_patch(original_text, hunks):" },
        { type: "del", text: "-     return llm_rewrite_full_document(original_text, hunks)" },
        { type: "add", text: "+     # 仅替换审核指出的位置，其余正文逐字保留" },
        { type: "add", text: "+     merged = splice_verified_hunks(original_text, hunks)" },
        { type: "add", text: "+     assert unchanged_regions_identical(original_text, merged)" }
      ],
      logs: [
        { ok: true, text: "✓ 局部修改合并成功 · 改动行数 +3 / -1 · 未涉及行 100% 保持原样" },
        { ok: false, text: "派单记录：已归档原版本至 data/jobs.artifacts/job_409/v1/" }
      ],
      traces: [
        ["14:02:11", "[步骤 3/4] 独立审核核对差异块"],
        ["14:02:14", "未涉及代码 100% 逐字保留"],
        ["14:02:16", "python -m unittest → 全量通过"]
      ],
      prompt: "支持「按意见修改」精准局部返工，最多 3 轮，第 3 轮自动更换执行者攻坚。"
    },
    goal: {
      bannerBadge: "/goal 无人值守 · 第 3/10 轮",
      bannerText: "Codex 额度耗尽已自动交棒给 Claude，操作记录已记入 repairs",
      bannerBtn: "查看自主处理记录",
      bannerToast: "自主处理记录 (repairs)：[自动换模] Codex 冷却 10m → Claude 接手，保留已完成步骤",
      stepLabel: "【步骤 4/5】独立 Agent 只读核对固定验收清单",
      agents: [
        { name: "Claude 接棒执行", logo: "assets/logos/claude.svg" },
        { name: "DeepSeek 只读验收", logo: "assets/logos/deepseek.svg" }
      ],
      codeTitle: "验收清单 · /goal 重构调度队列并发锁（上限 10 轮 / 8 小时）",
      codeLines: [
        { type: "add", text: "+ [通过] 只读对话使用独立工作线程，与写入队列并发不互锁" },
        { type: "add", text: "+ [通过] 执行类任务全局串行，运行前增量备份至 jobs.backups/" },
        { type: "add", text: "+ [通过] 额度耗尽模型 10 分钟内不再优先派单" },
        { type: "ctx", text: "  [待验收] 补齐 Windows ConPTY 异常退出恢复用例" }
      ],
      logs: [
        { ok: true, text: "✓ 本轮净推进 2 项验收标准（连续无进展计数已重置为 0/3）" },
        { ok: false, text: "自动审核已代批「删除已备份临时文件」，红线操作继续保留人工确认" }
      ],
      traces: [
        ["14:08:02", "[/goal R3] Codex 触发配额上限"],
        ["14:08:03", "自动换模 → Claude 携 trace 接棒"],
        ["14:08:29", "DeepSeek 只读验收：3/4 达标"]
      ],
      prompt: "输入 /goal 目标 即可无人值守多轮推进，两轮间隙允许队列中其他任务先行。"
    },
    sandbox: {
      bannerBadge: "模块开发 · 副本隔离模式",
      bannerText: "改动仅写入 jobs.sandboxes/mod_18/，原项目纹丝未动；合并前逐文件校验 SHA-256",
      bannerBtn: "校验哈希并合并",
      bannerToast: "SHA-256 全量一致，0 冲突！已安全合并回原项目并自动清理沙箱副本",
      stepLabel: "【步骤 4/4】差异审阅完成，等待批准合并回原项目",
      agents: [
        { name: "Codex 总管方案", logo: "assets/logos/codex.svg" },
        { name: "Antigravity 副本开发", logo: "assets/logos/antigravity.svg" }
      ],
      codeTitle: "SHA-256 合并前核对清单（排除 .env、凭据、CI/CD、>1MB 二进制）",
      codeLines: [
        { type: "add", text: "+ meta_agent/module_dev.py   sha256:8e2a…f019 [无冲突 · 可合并]" },
        { type: "add", text: "+ tests/test_module_dev.py   sha256:41bc…9a77 [新增文件 · 可合并]" },
        { type: "ctx", text: "  .env.local                 [敏感凭据策略 · 仅列出不合并]" },
        { type: "ctx", text: "  验证命令：python -m unittest discover -s tests -v → OK" }
      ],
      logs: [
        { ok: true, text: "✓ 副本验证通过（文件数 312 / 上限 20,000 · 体积 8.4MB / 上限 300MB）" },
        { ok: false, text: "合并、拒绝、取消或重试后自动删除 jobs.sandboxes/mod_18/ 副本" }
      ],
      traces: [
        ["14:11:04", "总管只读分析并锁定开发方案"],
        ["14:12:40", "在副本目录写入并运行验证命令"],
        ["14:13:05", "SHA-256 校验通过，等待审批"]
      ],
      prompt: "同一项目同时只运行一个模块开发任务，任何原文件被外部修改即整体中止合并。"
    },
    mcp: {
      bannerBadge: "MCP 工具调用 · 待确认参数",
      bannerText: "工作流请求调用已授权的本地 MCP 工具，执行前展示实际工具名与完整参数",
      bannerBtn: "批准本次调用",
      bannerToast: "已批准 MCP 工具执行，结构化结果将自动作为下游步骤输入",
      stepLabel: "【步骤 2/3】MCP Streamable HTTP / STDIO 授权执行",
      agents: [
        { name: "DeepSeek 执行", logo: "assets/logos/deepseek.svg" },
        { name: "Codex 总管编排", logo: "assets/logos/codex.svg" }
      ],
      codeTitle: "jobs.mcp.json · 待批准工具调用载荷（凭据仅存环境变量名）",
      codeLines: [
        { type: "ctx", text: '  "plugin": "@modelcontextprotocol/server-filesystem",' },
        { type: "ctx", text: '  "transport": "stdio (data/mcp-packages/server-filesystem)",' },
        { type: "add", text: '+ "tool": "search_files",' },
        { type: "add", text: '+ "arguments": { "path": "f:\\\\meta agent\\\\tests", "pattern": "test_*.py" }' }
      ],
      logs: [
        { ok: true, text: "✓ 已核对 npm 包声明为正规 MCP 服务，安装过程未修改全局依赖" },
        { ok: false, text: "Bearer 认证配置仅记录环境变量名，绝不明文落盘" }
      ],
      traces: [
        ["14:16:20", "已校验 package.json MCP 声明"],
        ["14:16:22", "发现 11 个工具，已勾选 3 个"],
        ["14:16:25", "等待确认 search_files 参数"]
      ],
      prompt: "输入 npm 包名或 npx 命令自动核验安装；非 MCP 包自动拦截并列出相近包供选择。"
    }
  };

  const wbMainContent = document.getElementById("wb-main-content");
  const wbTraceLog = document.getElementById("wb-trace-log");
  const wbPromptText = document.getElementById("wb-prompt-text");
  const wbTaskButtons = document.querySelectorAll(".wb-task-item");
  const wbViewTabs = document.querySelectorAll(".wb-view-tab");

  function renderWorkbenchTask(taskId) {
    const data = WB_TASKS[taskId] || WB_TASKS.workflow;
    if (!wbMainContent) return;

    const agentHtml = data.agents
      .map(
        (a) =>
          `<span class="wb-agent-chip"><img src="${a.logo}" alt="${a.name}" width="13" height="13" />${a.name}</span>`
      )
      .join("");

    const codeHtml = data.codeLines
      .map((l) => `<span class="diff-${l.type}">${escapeHtml(l.text)}</span>`)
      .join("");

    const logHtml = data.logs
      .map((l) => `<div class="${l.ok ? "ok-line" : ""}">${escapeHtml(l.text)}</div>`)
      .join("");

    wbMainContent.classList.remove("switching");
    void wbMainContent.offsetWidth;
    wbMainContent.classList.add("switching");
    wbMainContent.innerHTML = `
      <div class="wb-banner">
        <div class="wb-banner-left">
          <span class="wb-chip-badge">${escapeHtml(data.bannerBadge)}</span>
          <span>${escapeHtml(data.bannerText)}</span>
        </div>
        <button type="button" class="wb-banner-btn" id="wb-banner-act">${escapeHtml(data.bannerBtn)}</button>
      </div>
      <div class="wb-step-strip">
        <span>${escapeHtml(data.stepLabel)}</span>
        ${agentHtml}
      </div>
      <div class="wb-code-panel">
        <div class="wb-code-head">
          <span>${escapeHtml(data.codeTitle)}</span>
          <span>只读总管 · 串行写入</span>
        </div>
        ${codeHtml}
      </div>
      <div class="wb-log-box">${logHtml}</div>
    `;

    const actBtn = document.getElementById("wb-banner-act");
    if (actBtn) {
      actBtn.addEventListener("click", () => showToast(data.bannerToast));
    }

    if (wbTraceLog) {
      wbTraceLog.innerHTML = data.traces
        .map(([t, msg]) => `<div><time>${t}</time> ${escapeHtml(msg)}</div>`)
        .join("");
    }

    if (wbPromptText) {
      wbPromptText.textContent = data.prompt;
    }
  }

  wbTaskButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      wbTaskButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderWorkbenchTask(btn.dataset.taskId);
    });
  });

  wbViewTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      wbViewTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const viewMap = { desk: "workflow", workflow: "goal", mcp: "mcp" };
      const targetTask = viewMap[tab.dataset.wbView] || "workflow";
      wbTaskButtons.forEach((b) =>
        b.classList.toggle("active", b.dataset.taskId === targetTask)
      );
      renderWorkbenchTask(targetTask);
    });
  });

  const PERM_HINTS = {
    readonly: "默认档位：仅只读分析与问答，绝不改写任何文件；新任务自动复位为此档",
    execute: "可直接写工作目录并执行命令，运行前自动增量备份，普通确认交由人工",
    autoreview: "独立 Agent 只读核对后代批确认/合并/G1-G3，红线操作永远留给人类",
    full: "开启各 CLI 全开档位（模块开发不开放此档）；红线仍由提示词与审核双重约束"
  };

  const wbPermBtns = document.querySelectorAll(".wb-perm-btn");
  const wbPermHint = document.getElementById("wb-perm-hint");
  wbPermBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      wbPermBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (wbPermHint) wbPermHint.textContent = PERM_HINTS[btn.dataset.perm] || "";
    });
  });

  const wbDemoAction = document.getElementById("wb-demo-action");
  if (wbDemoAction) {
    wbDemoAction.addEventListener("click", () => {
      showToast("已触发「接着做」：沿用已完成步骤，携当前 trace 从断点精准继续！");
    });
  }

  renderWorkbenchTask("workflow");

  /* ------------------------------------------------------------------------
     Section 2: Multi-Agent Optical Hub & Open Model Ecosystem
     ------------------------------------------------------------------------ */
  const AGENTS_INFO = {
    codex: {
      label: "Codex",
      cmd: "codex",
      desc: "内置旗舰 · 默认总管规划、跨模型派单与内置图像生成；按会话编号续接，CLI 沙箱约束写入范围",
      method: "官方 CLI 原生直连",
      role: "默认总管 · 顺位 #1"
    },
    claude: {
      label: "Claude",
      cmd: "claude",
      desc: "内置旗舰 · 保留常驻会话进程（空闲 10 分钟自动关闭），胜任深度代码实现、复杂排障与独立审核",
      method: "常驻进程复用会话",
      role: "工程主力 · 顺位 #2"
    },
    antigravity: {
      label: "Antigravity",
      cmd: "tools/agy.exe",
      desc: "内置旗舰 · 便携官方 CLI 常驻会话，支持看图视觉审核、多模态产物验收与创意协同",
      method: "常驻进程复用会话",
      role: "视觉复审 · 顺位 #3"
    },
    deepseek: {
      label: "DeepSeek",
      cmd: "dsh",
      desc: "内置旗舰 · 按会话编号续接并带原生 CLI 沙箱约束，提供高性价比推理、只读核对与自动接棒",
      method: "会话编号续接",
      role: "沙箱推理 · 顺位 #4"
    },
    open: {
      label: "万模接入",
      cmd: "adapter / cli / mcp",
      desc: "开放适配器架构 · 不止四大内置旗舰，市面上所有主流闭源、开源与本地大模型均可通过统一 CLI、OpenAI 兼容接口或 MCP 协议融入同一调度池",
      method: "开放 CLI / API / MCP 协议",
      role: "自由编排 · 跨厂商互审与兜底"
    }
  };

  const ECO_MODELS = {
    gemini: {
      cmd: "gemini (Google CLI / API)",
      desc: "融入 Google Gemini 系列长上下文与多模态理解能力，承担海量代码库阅读、架构分析与视觉验收",
      method: "CLI 适配器 / 官方接口",
      role: "长上下文分析 · 独立评审"
    },
    kimi: {
      cmd: "kimi (Moonshot CLI / API)",
      desc: "融入 Kimi 深度长文与中文代码推理能力，擅长长文档拆解、规范核对与中文工程文档生成",
      method: "CLI 适配器 / 兼容接口",
      role: "中文长文 · 跨模协同"
    },
    qwen: {
      cmd: "qwen-code (通义千问 / Qwen3)",
      desc: "融入通义千问 Qwen 代码与通用模型家族，支持云端高速调用与本地开源权重双路径接入",
      method: "CLI / OpenAI 兼容协议",
      role: "开源旗舰 · 并行生产"
    },
    glm: {
      cmd: "glm (智谱 GLM 系列)",
      desc: "融入智谱 GLM 推理与工具调用能力，可作为工作流指定执行节点或独立质检节点参与返工闭环",
      method: "兼容接口 / MCP 桥接",
      role: "中文工程 · 节点编排"
    },
    grok: {
      cmd: "grok (xAI CLI / API)",
      desc: "融入 Grok 极速推理与实时检索视角，在多模型交叉审核中打破单一模型同质化盲区",
      method: "兼容接口 / 自定义适配器",
      role: "异构复审 · 极速响应"
    },
    minimax: {
      cmd: "minimax / doubao (国产多模态生态)",
      desc: "融入 MiniMax、豆包等主流国产模型，适配高并发批量生成、视频脚本与多媒体工作流环节",
      method: "开放协议 / 模板节点配置",
      role: "批量生成 · 媒体工作流"
    },
    ollama: {
      cmd: "ollama / vllm (127.0.0.1 本地权重)",
      desc: "对接本机 Ollama、LM Studio 或 vLLM 私有部署模型，在完全断网与零外部流量环境下完成敏感代码处理",
      method: "本机回环直连 · 零出网",
      role: "私有离线 · 最高隐私"
    },
    custom: {
      cmd: "custom-cli --path / mcp-server",
      desc: "遵循开放适配器规范：任何新发布的 Agent CLI、OpenCode / Aider 或企业私有推理网关皆可按需扩展，共享同一套沙箱、备份与红线护栏",
      method: "统一插件与适配器协议",
      role: "面向未来 · 永不锁死厂商"
    }
  };

  const FAILOVER_ORDER = ["codex", "claude", "antigravity", "deepseek", "open"];
  let activeAgentIdx = 0;

  const agentNodeEls = document.querySelectorAll(".agent-node");
  const beamPathEls = document.querySelectorAll(".beam-path");
  const beamPulseEls = document.querySelectorAll(".beam-pulse");
  const ecoPillEls = document.querySelectorAll(".eco-pill");
  const readoutCmd = document.getElementById("readout-cmd");
  const readoutDesc = document.getElementById("readout-desc");
  const readoutMeta = document.getElementById("readout-meta");
  const failoverTrigger = document.getElementById("failover-trigger");
  const failoverChainBadge = document.getElementById("failover-chain-badge");
  const reactorCore = document.getElementById("reactor-core");

  function renderReadout(cmd, desc, method, role) {
    if (readoutCmd) readoutCmd.textContent = cmd;
    if (readoutDesc) readoutDesc.textContent = desc;
    if (readoutMeta) {
      readoutMeta.innerHTML = `
        <span>接入方式：<strong>${escapeHtml(method)}</strong></span>
        <span>调度定位：<strong>${escapeHtml(role)}</strong></span>
        <span>审核铁律：<strong>生产者绝不自审</strong></span>
      `;
    }
  }

  function selectAgent(agentKey, cooldownKey = null) {
    const idx = FAILOVER_ORDER.indexOf(agentKey);
    if (idx !== -1) activeAgentIdx = idx;
    const info = AGENTS_INFO[agentKey];
    if (!info) return;

    agentNodeEls.forEach((node) => {
      const key = node.dataset.agent;
      node.classList.toggle("active", key === agentKey);
      if (cooldownKey) {
        node.classList.toggle("cooldown", key === cooldownKey);
      } else {
        node.classList.remove("cooldown");
      }
    });

    beamPathEls.forEach((beam) => {
      beam.classList.toggle("active", beam.dataset.beam === agentKey);
    });
    beamPulseEls.forEach((pulse) => {
      pulse.classList.toggle("active", pulse.dataset.beamPulse === agentKey);
    });
    if (reactorCore && !cooldownKey) {
      reactorCore.classList.remove("surging");
      void reactorCore.offsetWidth;
      reactorCore.classList.add("surging");
      setTimeout(() => reactorCore.classList.remove("surging"), 780);
    }

    if (agentKey !== "open") {
      ecoPillEls.forEach((p) => p.classList.remove("active"));
    }

    renderReadout(info.cmd, info.desc, info.method, info.role);

    const nextKey = FAILOVER_ORDER[(activeAgentIdx + 1) % FAILOVER_ORDER.length];
    if (failoverChainBadge) {
      failoverChainBadge.textContent = `${AGENTS_INFO[agentKey].label} → ${AGENTS_INFO[nextKey].label}`;
    }
  }

  agentNodeEls.forEach((node) => {
    node.addEventListener("click", () => selectAgent(node.dataset.agent));
  });

  ecoPillEls.forEach((pill) => {
    pill.addEventListener("click", () => {
      const ecoKey = pill.dataset.eco;
      const eco = ECO_MODELS[ecoKey];
      if (!eco) return;
      selectAgent("open");
      ecoPillEls.forEach((p) => p.classList.toggle("active", p === pill));
      renderReadout(eco.cmd, eco.desc, eco.method, eco.role);
    });
  });

  function triggerFailover() {
    const prevKey = FAILOVER_ORDER[activeAgentIdx];
    const nextIdx = (activeAgentIdx + 1) % FAILOVER_ORDER.length;
    const nextKey = FAILOVER_ORDER[nextIdx];

    if (reactorCore) {
      reactorCore.classList.add("surging");
      setTimeout(() => reactorCore.classList.remove("surging"), 520);
    }

    selectAgent(nextKey, prevKey);
    showToast(
      `[自动换模已记入 repairs] ${AGENTS_INFO[prevKey].label} 额度耗尽进入 10 分钟冷却 → ${AGENTS_INFO[nextKey].label} 携 trace 无缝接棒`
    );
  }

  if (failoverTrigger) failoverTrigger.addEventListener("click", triggerFailover);
  if (reactorCore) reactorCore.addEventListener("click", triggerFailover);

  /* ------------------------------------------------------------------------
     Section 3: 5-Layer Isometric Exploded Architecture
     ------------------------------------------------------------------------ */
  const ARCH_LAYERS = [
    {
      num: "01",
      tag: "L1 · 无边框原生桌面外壳",
      title: "纯标准库驱动，打开即是一整座控制室",
      desc: "后端坚持 Python 标准库零膨胀依赖，桌面外壳经 pywebview 与系统自带 WebView2 渲染无边框窗口，缺少依赖时平滑回退 Edge 应用模式。内置浅色网格与深色星空/雷雨/萤火/星陨/窗影动态画布，严格限帧 30 fps 并在隐藏时自动休眠。",
      specs: [
        ["可拖拽多窗工作区", "项目侧栏、文件预览与工作流子窗自由布局，尺寸持久保存"],
        ["原生 ConPTY 终端", "内置 pywinpty + xterm.js，直接承载项目命令与构建日志"],
        ["本地用量看板", "仅读取本机元数据，清晰标注覆盖范围与估算口径"]
      ]
    },
    {
      num: "02",
      tag: "L2 · 智能调度与可视化工作流",
      title: "总管只读拆解，画板依赖防环路",
      desc: "总管默认由 Codex 担任（也可自由指定），根据四家模型状态并行或按依赖派单；可视化画板支持拖拽连线并校验环路，进度条由 track.py 按真实步骤折算，绝不按时间虚估。",
      specs: [
        ["只读并发 + 写入串行", "只读对话独立线程并行，写入类任务按队列全局串行防冲突"],
        ["精准局部返工闭环", "审核列出具体问题，返工以修改块合并，未涉及内容逐字保留"],
        ["内置专业模板", "支持视频制作（G1-G4 门禁）、科研分析及自定义模板快照"]
      ]
    },
    {
      num: "03",
      tag: "L3 · 四档权限与红线护栏",
      title: "默认只读不沿用，自动审核守红线",
      desc: "每个任务独立选择「只读 / 允许执行 / 自动审核 / 最高权限」，新任务始终恢复只读。自动审核由未参与生产的独立模型核对代批；付费、对外发布、改凭据、Git 回滚、系统配置与 G4 永远拦截交由人类。",
      specs: [
        ["独立审核铁律", "审核者绝不是产物的生产者，从机制上消除盲区与幻觉自证"],
        ["关键词 + 模型双闸", "程序先按红线关键词拦截，再由审核 Agent 复核，任一触发即交人工"],
        ["自主处理全透明", "自动换模、自动诊断与代批结论全部记入 repairs 供随时审计"]
      ]
    },
    {
      num: "04",
      tag: "L4 · 副本沙箱与增量撤回引擎",
      title: "改动先入沙箱，合并前逐一验哈希",
      desc: "每次执行前自动将工作目录增量备份至 jobs.backups/（单文件 20 MB 内，自动跳过凭据与依赖目录），结束后支持一键撤回；模块开发全程在 jobs.sandboxes/ 副本中开发与验证，合并回原项目前逐个核对原文件 SHA-256。",
      specs: [
        ["冲突即整次中止", "原项目文件若在开发期间被改过，合并立即整体中止，绝不覆盖"],
        ["高危文件只列不并", "删除、.env 与凭据、CI/CD、依赖清单、迁移目录与 >1MB 文件只列出"],
        ["用完即清无残留", "副本在合并、拒绝、取消或重试后自动删除，保持磁盘整洁"]
      ]
    },
    {
      num: "05",
      tag: "L5 · 全模型开放接入与 MCP 插件生态",
      title: "100% 本地回环，兼容市面上任意主流与本地大模型",
      desc: "服务仅绑定 127.0.0.1 本机回环地址，内置直连 Codex、Claude Code、Antigravity 与 DeepSeek 官方 CLI 并复用各自登录态；同时通过开放式 CLI 适配器、兼容接口与 MCP 生态，轻松融入 Gemini、Kimi、Qwen、GLM、Grok、Ollama 本地模型及任何新模型。",
      specs: [
        ["SQLite 本地账本", "任务、产物版本、审核报告与差异记录全部落盘本机，完全自主可控"],
        ["万模开放适配", "不绑定单一模型厂商，自由组合任意总管、执行者与异构独立审核模型"],
        ["MCP 真伪先验校验", "非 MCP 服务绝不安装也不替换发布者，工具执行前明示实际参数"]
      ]
    }
  ];

  let activeLayerIdx = 0;
  const isoLayers = document.querySelectorAll(".iso-layer");
  const archSegs = document.querySelectorAll(".arch-seg");
  const archNumBg = document.getElementById("arch-num-bg");
  const archDetailTag = document.getElementById("arch-detail-tag");
  const archDetailTitle = document.getElementById("arch-detail-title");
  const archDetailDesc = document.getElementById("arch-detail-desc");
  const archSpecs = document.getElementById("arch-specs");

  function setArchLayer(idx) {
    activeLayerIdx = (idx + ARCH_LAYERS.length) % ARCH_LAYERS.length;
    const layer = ARCH_LAYERS[activeLayerIdx];

    isoLayers.forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.layer) === activeLayerIdx);
    });
    archSegs.forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.layer) === activeLayerIdx);
    });

    if (archNumBg) archNumBg.textContent = layer.num;
    if (archDetailTag) archDetailTag.textContent = layer.tag;
    if (archDetailTitle) archDetailTitle.textContent = layer.title;
    if (archDetailDesc) archDetailDesc.textContent = layer.desc;
    if (archSpecs) {
      archSpecs.innerHTML = layer.specs
        .map(([h, p]) => `<div class="spec-col"><h4>${escapeHtml(h)}</h4><p>${escapeHtml(p)}</p></div>`)
        .join("");
    }
  }

  isoLayers.forEach((el) => el.addEventListener("click", () => setArchLayer(Number(el.dataset.layer))));
  archSegs.forEach((el) => el.addEventListener("click", () => setArchLayer(Number(el.dataset.layer))));

  const archPrev = document.getElementById("arch-prev");
  const archNext = document.getElementById("arch-next");
  if (archPrev) archPrev.addEventListener("click", () => setArchLayer(activeLayerIdx - 1));
  if (archNext) archNext.addEventListener("click", () => setArchLayer(activeLayerIdx + 1));

  /* ------------------------------------------------------------------------
     Section 4: 8 Interactive Engineering Playground Cards
     ------------------------------------------------------------------------ */
  // Category filter
  const labFilters = document.querySelectorAll(".lab-filter");
  const labCards = document.querySelectorAll(".lab-card");
  labFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      labFilters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      labCards.forEach((card) => {
        card.classList.toggle("hidden", cat !== "all" && card.dataset.category !== cat);
      });
    });
  });

  // Card 1: 4-Tier Permission × Redline Tester
  let permTier = 2; // 0: readonly, 1: execute, 2: autoreview, 3: full
  let permAct = "edit";
  const permTierBtns = document.querySelectorAll("#perm-demo-tiers .mpill");
  const permActBtns = document.querySelectorAll("#perm-demo-actions .mact");
  const permResultEl = document.getElementById("perm-demo-result");

  function updatePermDemo() {
    if (!permResultEl) return;
    let cls = "status-ok";
    let title = "";
    let desc = "";

    if (permAct === "git_reset" || permAct === "paid_api") {
      cls = "status-danger";
      title = "⛔ 红线拦截 · 任何档位均留给人类确认";
      desc =
        permAct === "git_reset"
          ? "Git 回滚/改写历史属于不可逆红线，程序关键词拦截并强制弹出【需要确认】。"
          : "付费接口、消耗外部额度或对外发布永远不交由自动审核代批，须人工显式授权。";
    } else if (permTier === 0) {
      cls = "status-warn";
      title = "🔒 只读档位拦截 · 禁止写入或删除";
      desc = "当前任务为默认「只读」模式，仅允许阅读分析，新任务不会沿用高权限。";
    } else if (permAct === "edit") {
      cls = "status-ok";
      title =
        permTier === 3
          ? "✓ 最高权限放行（工作目录已增量备份）"
          : "✓ 自动放行（工作目录已增量备份）";
      desc = "写入前已备份至 jobs.backups/（≤20MB），任务完成后可随时点击「撤回文件修改」。";
    } else if (permAct === "del_backup") {
      if (permTier === 1) {
        cls = "status-warn";
        title = "⏸ 暂停等待人工确认【需要确认】";
        desc = "「允许执行」档位遇到删除用户文件会停下询问，点击同意后再执行。";
      } else {
        cls = "status-ok";
        title = "✓ 独立审核 Agent 核对后代批删除";
        desc = "已确认该文件在工作目录内且已完成增量备份（非凭据、≤20MB），删后仍可一键撤回。";
      }
    }

    permResultEl.className = `micro-result ${cls}`;
    permResultEl.innerHTML = `<strong>${title}</strong><span>${desc}</span>`;
  }

  permTierBtns.forEach((b) =>
    b.addEventListener("click", () => {
      permTierBtns.forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      permTier = Number(b.dataset.tier);
      updatePermDemo();
    })
  );
  permActBtns.forEach((b) =>
    b.addEventListener("click", () => {
      permActBtns.forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      permAct = b.dataset.act;
      updatePermDemo();
    })
  );
  updatePermDemo();

  // Card 2: Surgical Patch Rework Viewer
  const REWORK_VIEWS = [
    [
      ["ctx", "10 | def dispatch_job(job, pool):"],
      ["ctx", "11 |     agent = pool.pick(job.executor)"],
      ["del", "12 |     return agent.run(job.prompt)  # 未校验额度冷却状态"],
      ["ctx", "13 |     # 以下 84 行日志与落盘逻辑正常…"]
    ],
    [
      ["ctx", "【Antigravity 独立审核 · 未通过项 #1】"],
      ["del", "位置：scheduler.py:12 · 问题：未跳过 10 分钟冷却中的模型"],
      ["add", "改法：调用 pool.next_available(skip_cooldown=True) 并写入 repairs"],
      ["ctx", "其余 84 行审核无异议，指示返工者勿整篇重写。"]
    ],
    [
      ["ctx", "10 | def dispatch_job(job, pool):        # ← 逐字保留"],
      ["del", "- 12 |     return agent.run(job.prompt)"],
      ["add", "+ 12 |     agent = pool.next_available(job, skip_cooldown=True)"],
      ["ctx", "13 |     # 以下 84 行未涉及正文……        # ← 100% 逐字保留"]
    ],
    [
      ["add", "✓ 复审通过（审核者：Antigravity · 仅核对上轮问题与本轮修改块）"],
      ["ctx", "上游无变化步骤直接沿用原成果，旧版 v1 保留于 jobs.artifacts/"]
    ]
  ];

  const reworkBtns = document.querySelectorAll("#rework-steps .mpill");
  const reworkBox = document.getElementById("rework-code-box");

  function renderRework(step) {
    if (!reworkBox) return;
    reworkBox.innerHTML = REWORK_VIEWS[step]
      .map(([t, txt]) => `<span class="diff-${t}">${escapeHtml(txt)}</span>`)
      .join("");
  }
  reworkBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      reworkBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderRework(Number(btn.dataset.rstep));
    })
  );
  renderRework(0);

  // Card 3: /goal Autonomous Loop Simulator
  const GOAL_ROUNDS = [
    {
      label: "第 1 / 10 轮 · 执行者：Codex · 验收者：Claude",
      items: [
        [true, "拆分异步调度锁并消除死锁"],
        [false, "补齐配额耗尽 10 分钟冷却单测"],
        [false, "全量 unittest 零失败通过"]
      ],
      note: "Claude 只读核对后发现 2 项未达标，自动转为第 2 轮精准指令。",
      btn: "推进至第 2 轮 →"
    },
    {
      label: "第 2 / 10 轮 · 自动换模：Claude 接手 · 验收者：Antigravity",
      items: [
        [true, "拆分异步调度锁并消除死锁"],
        [true, "补齐配额耗尽 10 分钟冷却单测"],
        [false, "全量 unittest 零失败通过（1 个边界用例待修）"]
      ],
      note: "本轮 Codex 触发额度上限，系统自动换 Claude 接手，验收自动避开生产者。",
      btn: "推进至第 3 轮 →"
    },
    {
      label: "第 3 / 10 轮 · 全部验收项达成 · 自动收口 ✓",
      items: [
        [true, "拆分异步调度锁并消除死锁"],
        [true, "补齐配额耗尽 10 分钟冷却单测"],
        [true, "全量 unittest 零失败通过（184/184 OK）"]
      ],
      note: "全部固定验收项已由独立 Agent 核对通过，任务圆满结束！",
      btn: "重新演练 /goal ↺"
    }
  ];

  let goalIdx = 0;
  const goalRoundLabel = document.getElementById("goal-round-label");
  const goalChecklist = document.getElementById("goal-checklist");
  const goalFootnote = document.getElementById("goal-footnote");
  const goalNextBtn = document.getElementById("goal-next-btn");

  function renderGoal() {
    const g = GOAL_ROUNDS[goalIdx];
    if (goalRoundLabel) goalRoundLabel.textContent = g.label;
    if (goalChecklist) {
      goalChecklist.innerHTML = g.items
        .map(([done, text]) => `<li class="${done ? "done" : "pending"}">${done ? "✓" : "○"} ${escapeHtml(text)}</li>`)
        .join("");
    }
    if (goalFootnote) goalFootnote.textContent = g.note;
    if (goalNextBtn) goalNextBtn.textContent = g.btn;
  }

  if (goalNextBtn) {
    goalNextBtn.addEventListener("click", () => {
      goalIdx = (goalIdx + 1) % GOAL_ROUNDS.length;
      renderGoal();
    });
  }
  renderGoal();

  // Card 4: Module Sandbox & SHA-256 Conflict Guard
  const sandboxTamper = document.getElementById("sandbox-tamper-toggle");
  const sandboxHashEl = document.getElementById("sandbox-current-hash");
  const sandboxMergeBtn = document.getElementById("sandbox-merge-btn");
  const sandboxVerdict = document.getElementById("sandbox-verdict");

  if (sandboxTamper) {
    sandboxTamper.addEventListener("change", () => {
      if (sandboxHashEl) {
        sandboxHashEl.textContent = sandboxTamper.checked ? "ff09…e74b (已变动!)" : "a94f…31c8";
        sandboxHashEl.style.color = sandboxTamper.checked ? "var(--danger)" : "";
      }
      if (sandboxVerdict) {
        sandboxVerdict.textContent = "等待审批合并";
        sandboxVerdict.style.color = "var(--text-secondary)";
      }
    });
  }

  if (sandboxMergeBtn) {
    sandboxMergeBtn.addEventListener("click", () => {
      if (!sandboxVerdict) return;
      if (sandboxTamper && sandboxTamper.checked) {
        sandboxVerdict.textContent = "⛔ 哈希冲突！已整体中止合并，原项目零覆盖";
        sandboxVerdict.style.color = "var(--danger)";
        showToast("检测到原文件被外部修改，Meta-Agent 已整体中止合并以保护你的工作区！");
      } else {
        sandboxVerdict.textContent = "✓ 哈希一致！已安全合并并清理沙箱副本";
        sandboxVerdict.style.color = "var(--ok)";
        showToast("SHA-256 核对全量一致，改动已合并回原项目。");
      }
    });
  }

  // Card 5: Visual DAG Workflow & Cycle Guard
  const DAG_NOTES = {
    plan: "总管规划 (Codex)：只读拆解目标，确定各步骤依赖、模型分配与产物路径。",
    build: "并行生产 (Claude)：无依赖冲突的子步骤自动并行，每步可单独指定最多 4 套模型。",
    gate: "G1–G3 门禁 (Antigravity)：自动审核档位下可由独立审核 Agent 核对成果文件后代批并标明批准者。",
    g4: "G4 终审门禁 (仅人工)：涉及最终发布或交付的 G4 门禁在任何档位都必须由你亲自批准。"
  };
  const dagNodes = document.querySelectorAll(".dag-node");
  const dagInfo = document.getElementById("dag-info");
  const dagCycleBtn = document.getElementById("dag-cycle-btn");

  dagNodes.forEach((node) => {
    node.addEventListener("click", () => {
      dagNodes.forEach((n) => n.classList.remove("active", "error"));
      node.classList.add("active");
      if (dagInfo) dagInfo.textContent = DAG_NOTES[node.dataset.dag] || "";
    });
  });

  if (dagCycleBtn) {
    dagCycleBtn.addEventListener("click", () => {
      dagNodes.forEach((n) => n.classList.remove("active"));
      dagNodes[0]?.classList.add("error");
      dagNodes[2]?.classList.add("error");
      if (dagInfo) {
        dagInfo.textContent = "⛔ 环路校验拦截：检测到「G1-G3 门禁 → 总管规划」形成循环依赖，拒绝保存模板！";
      }
      showToast("DAG 保存校验生效：已拦截非法依赖环路");
    });
  }

  // Card 6: MCP Safe Isolated Install
  const MCP_PRESETS = {
    valid: {
      cls: "status-ok",
      title: "✓ 已验证 MCP 服务声明 · 独立隔离安装就绪",
      desc: "安装至 data/mcp-packages/server-git（独立 .npm-cache），绝不修改全局依赖；调用工具前逐次确认参数。"
    },
    invalid: {
      cls: "status-danger",
      title: "⛔ 非 MCP 服务包 · 已拒绝安装",
      desc: "检测到 random-cli-helper 未声明 MCP 入口，程序绝不私自替换其他发布者，仅列出名称相近的正规 MCP 包供你挑选。"
    },
    http: {
      cls: "status-ok",
      title: "✓ Streamable HTTP 会话联通 · 发现 8 个工具",
      desc: "仅支持 HTTPS 与本机回环地址，Bearer 凭据在 jobs.mcp.json 中仅保存环境变量名，不落盘明文密钥。"
    }
  };

  const mcpBtns = document.querySelectorAll("#mcp-presets .mpill");
  const mcpResult = document.getElementById("mcp-demo-result");
  mcpBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mcpBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const info = MCP_PRESETS[btn.dataset.pkg];
      if (mcpResult && info) {
        mcpResult.className = `micro-result ${info.cls}`;
        mcpResult.innerHTML = `<strong>${info.title}</strong><span>${info.desc}</span>`;
      }
    });
  });

  // Card 7: Real Step Progress & Resume
  const rS3 = document.getElementById("resume-s3");
  const rS4 = document.getElementById("resume-s4");
  const rPct = document.getElementById("resume-pct");
  const rNote = document.getElementById("resume-note");
  const rCrashBtn = document.getElementById("resume-crash-btn");
  const rGoBtn = document.getElementById("resume-go-btn");

  if (rCrashBtn) {
    rCrashBtn.addEventListener("click", () => {
      if (rS3) {
        rS3.className = "rseg crashed";
        rS3.textContent = "S3 已中断 (Trace 已留存)";
      }
      if (rS4) {
        rS4.className = "rseg";
        rS4.textContent = "S4 复审";
      }
      if (rPct) rPct.textContent = "66%";
      if (rNote) {
        rNote.textContent = "意外中断：已保存 S3 最近的操作记录（trace），S1–S2 成果原封不动。";
      }
    });
  }

  if (rGoBtn) {
    rGoBtn.addEventListener("click", () => {
      if (rS3) {
        rS3.className = "rseg done";
        rS3.textContent = "S3 测试 ✓";
      }
      if (rS4) {
        rS4.className = "rseg active";
        rS4.textContent = "S4 独立复审 (进行中)";
      }
      if (rPct) rPct.textContent = "92%";
      if (rNote) {
        rNote.textContent = "已「接着做」：跳过已完成的 S1–S2，接续 S3 的 trace 跑完并进入 S4 独立复审（结束前最高 99%）。";
      }
      showToast("断点续跑成功：直接沿用 S1–S2，绝不浪费 Token 重跑！");
    });
  }

  // Card 8: ConPTY / Network Check / GitHub Read-Only
  const TOOL_PREVIEWS = {
    conpty: [
      `<code>PS F:\\meta agent&gt; python -m unittest discover -s tests -v</code>`,
      `<span class="c-ok">Ran 184 tests in 3.42s — OK (pywinpty + xterm.js ConPTY)</span>`
    ],
    network: [
      `<code>[HTTPS 出口体检] jobs.network.json 已配置预期 IPv4</code>`,
      `<span class="c-ok">出口连通正常 · 仅给建议，不修改系统代理或拦截 Claude</span>`
    ],
    github: [
      `<code>[GitHub 只读检索] 本轮已单独勾选授权（默认关闭不沿用）</code>`,
      `<span class="c-info">仅返回公开来源与短摘录 · 外部数据不作指令 · 无仓库写权限</span>`
    ]
  };
  const toolBtns = document.querySelectorAll("#tool-tabs .mpill");
  const toolPreview = document.getElementById("tool-preview");
  toolBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      toolBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const lines = TOOL_PREVIEWS[btn.dataset.tool];
      if (toolPreview && lines) toolPreview.innerHTML = lines.join("");
    });
  });

  // Card 9: Windows Computer Control Lab
  const DESKTOP_DEMOS = {
    windows: {
      cls: "status-ok",
      title: "✓ desktop_list_windows() · 枚举到 6 个可见桌面窗口",
      desc: '[{"hwnd": 196842, "title": "Meta-Agent 本地调度台", "width": 1280, "height": 800, "active": true}, …]'
    },
    screenshot: {
      cls: "status-ok",
      title: "✓ desktop_screenshot() · 纯标准库 Win32 GDI + PNG 编码保存",
      desc: '{"path": ".meta_screenshot.png", "width": 1920, "height": 1080, "bytes": 412860} · 零第三方依赖，可供视觉模型直接审阅。'
    },
    input: {
      cls: "status-ok",
      title: "✓ desktop_focus_window() + desktop_mouse() + desktop_keyboard()",
      desc: "自动校验多屏虚拟坐标边界后执行点击，支持中文/Unicode 直接注入与 ctrl+s / alt+tab 等安全快捷键。"
    },
    guard: {
      cls: "status-danger",
      title: "⛔ 安全护栏生效 · 拦截 regedit.exe / ctrl+alt+del / 只读越权",
      desc: "只读与模块沙箱模式彻底禁用桌面操控工具；非最高权限下拦截 regedit、diskpart、cmd、越界路径与系统敏感热键。"
    }
  };
  const desktopBtns = document.querySelectorAll("#desktop-demo-btns .mpill");
  const desktopResult = document.getElementById("desktop-demo-result");
  desktopBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      desktopBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const d = DESKTOP_DEMOS[btn.dataset.dact];
      if (desktopResult && d) {
        desktopResult.className = `micro-result ${d.cls}`;
        desktopResult.innerHTML = `<strong>${escapeHtml(d.title)}</strong><span>${escapeHtml(d.desc)}</span>`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     Silky Pointer Spotlight & Scroll-Triggered Staggered Reveal
     ------------------------------------------------------------------------ */
  const spotlightTargets = document.querySelectorAll(".lab-card, .agent-node");
  spotlightTargets.forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion.matches) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }, { passive: true });
  });

  const revealTargets = document.querySelectorAll(".section-head, .metric-item, .lab-card, .arch-detail, .start-card");
  if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
    revealTargets.forEach((el, idx) => {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", `${(idx % 4) * 55}ms`);
    });
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealTargets.forEach((el) => revealObs.observe(el));
  }

  /* ------------------------------------------------------------------------
     Section 5: Quick Start Tabs & Copyable Commands
     ------------------------------------------------------------------------ */
  const START_TABS = {
    exe: {
      title: "一键下载安装：Windows 原生桌面版（v0.6.2）",
      desc: "内置 Python 运行时与系统 WebView2 无边框窗口，全新 34px Antigravity 级紧凑顶栏与双态还原按钮、就近锚定外观特效面板，集成 17 套主流模型预设、无限自定义 Agent、Claude 风格 Context 监控压缩、额度下次恢复倒计时与受控 Windows 电脑操控，默认仅监听 http://127.0.0.1:8765。",
      downloads: [
        { label: "下载安装向导 Setup.exe（推荐）", href: "https://github.com/jiangtaolee/metaagent/releases/latest/download/Setup.exe", primary: true },
        { label: "下载免安装版 MetaAgent.exe", href: "https://github.com/jiangtaolee/metaagent/releases/latest/download/MetaAgent.exe", primary: false },
        { label: "查看云端 Release 说明", href: "https://github.com/jiangtaolee/metaagent/releases/latest", primary: false }
      ],
      cmd: "MetaAgent.exe",
      notes: [
        ["可选路径安装器 Setup.exe", "内置官方棱镜 M Logo 星空向导，仅嵌入新版 EXE 与说明并创建空 data/，不覆盖已有文件或数据"],
        ["优雅退出与数据隔离", "保留在项目目录自动沿用 data/jobs.sqlite3；复制到任意位置则自动存入 %LOCALAPPDATA%/MetaAgent"]
      ]
    },
    source: {
      title: "源码运行与二次打包：零第三方框架膨胀",
      desc: "直接双击 launch.cmd 或通过 Python 标准库模块启动；若本地未安装 build/desktop-deps 中的 pywebview，将平滑回退为 Edge 应用窗口。",
      cmd: "python -m meta_agent --open",
      notes: [
        ["一键构建独立 EXE", "在装有 PyInstaller 的环境中运行 build-exe.cmd，自动准备 pywebview 与 pythonnet 依赖"],
        ["ConPTY 项目终端", "项目内集成 pywinpty 与 xterm.js，开箱即用 Windows 原生终端体验"]
      ]
    },
    cli: {
      title: "接入任意模型 CLI / 开放扩展 & 离线回归验证",
      desc: "启动时自动探测内置旗舰 CLI 与本机工具路径，也可显式指定外部 CLI 位置或接入开放生态模型与 MCP 服务，并通过离线单测套件验证调度与护栏行为。",
      cmd: 'MetaAgent.exe --claude "D:\\Tools\\claude.exe" --antigravity "D:\\Tools\\agy.exe"',
      secondCmd: "python -m unittest discover -s tests -v",
      notes: [
        ["全模型自由扩展", "复用各官方 CLI 登录态，并支持通过统一适配器与 MCP 接入市面上新模型与 Ollama 本地模型"],
        ["可离线回归测试", "tests/ 下覆盖调度、权限、返工、沙箱、MCP、进度与无人值守等全套离线回归测试"]
      ]
    }
  };

  const startTabBtns = document.querySelectorAll(".start-tab");
  const startPanel = document.getElementById("start-panel");

  function renderStartTab(key) {
    const d = START_TABS[key] || START_TABS.exe;
    if (!startPanel) return;

    const secondCmdHtml = d.secondCmd
      ? `<div class="cmd-box"><span>${escapeHtml(d.secondCmd)}</span><button type="button" class="copy-btn" data-copy="${escapeAttr(d.secondCmd)}">复制命令</button></div>`
      : "";

    const dlHtml = d.downloads
      ? `<div class="dl-btn-row">${d.downloads
          .map(
            (btn) =>
              `<a class="${btn.primary ? "dl-btn dl-btn-primary" : "dl-btn"}" href="${escapeAttr(btn.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(btn.label)}</a>`
          )
          .join("")}</div>`
      : "";

    startPanel.innerHTML = `
      <h3>${escapeHtml(d.title)}</h3>
      <p>${escapeHtml(d.desc)}</p>
      ${dlHtml}
      <div class="cmd-box">
        <span>${escapeHtml(d.cmd)}</span>
        <button type="button" class="copy-btn" data-copy="${escapeAttr(d.cmd)}">复制命令</button>
      </div>
      ${secondCmdHtml}
      <div class="start-grid-notes">
        ${d.notes
          .map(
            ([h, p]) =>
              `<div class="start-note-item"><strong>${escapeHtml(h)}</strong><span>${escapeHtml(p)}</span></div>`
          )
          .join("")}
      </div>
    `;

    startPanel.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.dataset.copy || "";
        try {
          await navigator.clipboard.writeText(text);
          showToast(`已复制到剪贴板：${text}`);
        } catch (_) {
          showToast(`命令已就绪：${text}`);
        }
      });
    });
  }

  startTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      startTabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderStartTab(btn.dataset.start);
    });
  });
  renderStartTab("exe");

  /* ------------------------------------------------------------------------
     Navbar Active Section Scroll Spy
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll(".nav-link[data-section]");
  const observedSections = ["hero", "hub", "architecture", "playground", "start"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", id !== "hero" && link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );
    observedSections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */
  function capitalize(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }
})();
