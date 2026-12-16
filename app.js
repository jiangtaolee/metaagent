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
     Tri-Theme Switcher (optical | hacker | dopamine)
     ------------------------------------------------------------------------ */
  const THEME_COPY = {
    optical: {
      name: "星穹光学 Optical",
      eyebrow: "OPEN MULTI-AGENT ORCHESTRATOR · ANY MODEL · WINDOWS NATIVE",
      tagline: "万模兼容，一屏统御。原生直连，本地闭环。"
    },
    hacker: {
      name: "黑客代码 Hacker",
      eyebrow: "root@meta-agent:~$ ./orchestrate --any-model --local",
      tagline: "一行命令，调动所有模型。"
    },
    dopamine: {
      name: "多巴胺 Dopamine",
      eyebrow: "今天的活，交给它们一起干",
      tagline: "把活儿分出去，把快乐留下来。"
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
    btn.addEventListener("click", (e) => {
      const theme = btn.dataset.themeTarget;
      if (theme === currentTheme) return;
      if (!document.startViewTransition || prefersReducedMotion.matches) {
        applyTheme(theme);
        return;
      }
      const box = btn.getBoundingClientRect();
      const x = e.clientX || box.left + box.width / 2;
      const y = e.clientY || box.top + box.height / 2;
      const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      document.startViewTransition(() => applyTheme(theme)).ready.then(() => {
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 720, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(() => {});
    });
  });

  /* ------------------------------------------------------------------------
     30fps Capped Theme-Adaptive Ambient Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("ambient-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let width = 0;
  let height = 0;
  let particles = [];
  let lastFrame = 0;
  const FRAME_INTERVAL = 1000 / 30; // Strictly capped at 30 fps
  const CODE_STEP = 17;
  const CODE_LINES = [
    "agent=pool.next_available(job)",
    "assert reviewer!=producer",
    "merged=splice_hunks(text,hunks)",
    "backup.snapshot(workspace)",
    "if redline(step):ask_user(step)",
    "python -m unittest discover",
    "job.resume(trace=last_trace)",
    "sha256(original)==sha256(base)"
  ];
  const CANDY = ["#ff3d9a", "#ffc400", "#12b5ff", "#12c998", "#7a3cff", "#ff7a1a"];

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
    } else if (currentTheme === "hacker") {
      // Code rain: each column types its way through one real line of the project
      for (let x = 14; x < width; x += 34) {
        particles.push({
          x,
          y: Math.random() * height * 1.6 - height * 0.4,
          vy: 1.6 + Math.random() * 3.2,
          text: CODE_LINES[Math.floor(Math.random() * CODE_LINES.length)],
          alpha: 0.14 + Math.random() * 0.26
        });
      }
    } else {
      // Dopamine: candy shapes, kept to the margins so text stays readable
      const shapes = Math.min(26, Math.max(10, Math.floor(width / 60)));
      const margin = Math.max(40, (width - 1160) / 2);
      for (let i = 0; i < shapes; i++) {
        const offset = Math.random() * margin;
        particles.push({
          x: i % 2 ? width - offset : offset,
          y: Math.random() * height,
          vy: -0.25 - Math.random() * 0.5,
          r: 9 + Math.random() * (width > 900 ? 20 : 7),
          turn: Math.random() * Math.PI * 2,
          turnBy: (Math.random() - 0.5) * 0.03,
          kind: i % 5,
          color: CANDY[i % CANDY.length]
        });
      }
    }
  }

  function drawCodeColumn(p) {
    if (p.y - p.text.length * CODE_STEP > height) {
      p.y = -Math.random() * height * 0.5;
      p.text = CODE_LINES[Math.floor(Math.random() * CODE_LINES.length)];
    }
    const head = Math.floor(p.y / CODE_STEP);
    for (let k = 0; k < p.text.length; k++) {
      const y = (head - k) * CODE_STEP;
      if (y < 0 || y > height + CODE_STEP) continue;
      ctx.globalAlpha = k === 0 ? Math.min(1, p.alpha * 2.6) : p.alpha * (1 - k / p.text.length);
      ctx.fillStyle = k === 0 ? "#d9ffe5" : "#4aff88";
      ctx.fillText(p.text[(head - k + p.text.length * 99) % p.text.length], p.x, y);
    }
  }

  function drawCandy(p, x, y) {
    p.turn += p.turnBy;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(p.turn);
    ctx.fillStyle = ctx.strokeStyle = p.color;
    ctx.lineWidth = p.r * 0.42;
    ctx.lineCap = "round";
    ctx.beginPath();
    if (p.kind < 2) {
      ctx.arc(0, 0, p.r * 0.78, 0, Math.PI * 2);
    } else if (p.kind === 2) {
      ctx.roundRect(-p.r, -p.r * 0.42, p.r * 2, p.r * 0.84, p.r * 0.42);
    } else if (p.kind === 3) {
      ctx.moveTo(-p.r, 0);
      ctx.bezierCurveTo(-p.r * 0.5, -p.r * 1.3, p.r * 0.5, p.r * 1.3, p.r, 0);
    } else {
      ctx.moveTo(-p.r * 0.75, 0);
      ctx.lineTo(p.r * 0.75, 0);
      ctx.moveTo(0, -p.r * 0.75);
      ctx.lineTo(0, p.r * 0.75);
    }
    if (p.kind === 0 || p.kind === 2) ctx.fill();
    else ctx.stroke();
    ctx.restore();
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

    if (currentTheme === "hacker") {
      ctx.font = '13px "Cascadia Mono", Consolas, monospace';
      for (const p of particles) {
        p.y += p.vy;
        drawCodeColumn(p);
      }
      ctx.globalAlpha = 1;
      return;
    }

    if (currentTheme === "dopamine") {
      for (const p of particles) {
        p.y += p.vy;
        if (p.y < -50) p.y = height + 40;
        drawCandy(p, p.x + parallaxX * p.r * 1.6, p.y + parallaxY * p.r * 1.6);
      }
      return;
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
     Section 2: Model Galaxy
     Tiers mirror the app: "cli" = native CLI adapters, "preset" = entries in
     agent_config.PROVIDER_PRESETS, "compat" = custom OpenAI-compatible endpoint.
     Array order is distance from the core (index 0 is the innermost star).
     ------------------------------------------------------------------------ */
  const TIERS = {
    cli: { method: "官方 CLI 原生直连", role: "可任总管、执行与审核" },
    preset: { method: "内置接口预设", role: "填入密钥即可加入调度" },
    compat: { method: "自定义 OpenAI 兼容接口", role: "填写接口地址与模型名后加入" }
  };

  const MODELS = [
    { id: "codex", name: "Codex", tier: "cli", color: "#7a74f2", cmd: "codex", role: "默认总管 · 接棒顺位 1", desc: "默认总管规划、跨模型派单与内置图像生成；按会话编号续接，由 CLI 沙箱约束写入范围。" },
    { id: "claude", name: "Claude", tier: "cli", color: "#d97757", cmd: "claude", role: "工程主力 · 接棒顺位 2", desc: "保留常驻会话进程，胜任深度代码实现、复杂排障与独立审核。" },
    { id: "antigravity", name: "Antigravity", tier: "cli", color: "#3fbf7a", cmd: "agy", role: "视觉复审 · 接棒顺位 3", desc: "便携官方 CLI 常驻会话，支持看图审核、多模态产物验收与创意协同。" },
    { id: "deepseek", name: "DeepSeek", tier: "cli", color: "#4d6bfe", cmd: "dsh", role: "沙箱推理 · 接棒顺位 4", desc: "按会话编号续接并带原生 CLI 沙箱约束，提供高性价比推理与只读核对。" },
    { id: "gemini", name: "Gemini", tier: "preset", color: "#5b9bff", cmd: "gemini", desc: "Google 的多模态模型家族，适合长上下文代码库阅读、架构分析与视觉理解。" },
    { id: "qwen", name: "通义千问", tier: "preset", color: "#6b7bff", cmd: "dashscope", desc: "阿里的通用与代码模型家族，云端接口与本地开源权重两条路都能走。" },
    { id: "kimi", name: "Kimi", tier: "preset", color: "#4ea3ff", cmd: "moonshot", desc: "月之暗面的长文与代码模型，适合长文档拆解、规范核对与中文工程文档。" },
    { id: "grok", name: "Grok", tier: "preset", color: "#c9d4e8", cmd: "xai", desc: "xAI 的推理模型，在交叉审核里提供不同来源的判断，减少同质化盲区。" },
    { id: "glm", name: "智谱 GLM", tier: "preset", color: "#5f7dff", cmd: "zhipu", desc: "智谱的推理与工具调用模型，可作为工作流的执行节点或独立质检节点。" },
    { id: "mistral", name: "Mistral", tier: "preset", color: "#ff8a1f", cmd: "mistral", desc: "来自欧洲的模型家族，其中 Codestral 专注代码任务。" },
    { id: "doubao", name: "豆包", tier: "preset", color: "#7fa8ff", cmd: "ark", desc: "字节跳动的模型，经火山方舟接口接入。" },
    { id: "minimax", name: "MiniMax", tier: "preset", color: "#ff5c6c", cmd: "minimax", desc: "长上下文文本与推理模型，适合批量生成与脚本类环节。" },
    { id: "ollama", name: "Ollama", tier: "preset", color: "#e6ebf5", cmd: "127.0.0.1:11434", role: "本机运行 · 免密钥", desc: "直连本机运行的开源权重，模型推理不出网，适合处理敏感代码。" },
    { id: "llama", name: "Llama", tier: "compat", color: "#2f95ff", cmd: "llama", role: "经 Ollama 或 Groq 接入", desc: "Meta 的开源权重模型，可以用 Ollama 跑在本机，也可以走 Groq 云端。" },
    { id: "hunyuan", name: "腾讯混元", tier: "compat", color: "#38b6ff", cmd: "custom", desc: "腾讯的通用大模型，可通过兼容接口加入同一调度池。" },
    { id: "openrouter", name: "OpenRouter", tier: "preset", color: "#a8b4ff", cmd: "openrouter", role: "聚合网关", desc: "一个密钥调用多家模型，适合快速试用不同厂商。" },
    { id: "wenxin", name: "文心一言", tier: "compat", color: "#4a9dff", cmd: "custom", desc: "百度的文心大模型，可通过兼容接口加入同一调度池。" },
    { id: "gemma", name: "Gemma", tier: "compat", color: "#6fa8ff", cmd: "gemma", role: "经 Ollama 本机运行", desc: "Google 的轻量开源权重，适合在个人电脑上离线运行。" },
    { id: "lmstudio", name: "LM Studio", tier: "preset", color: "#b6a4ff", cmd: "127.0.0.1:1234", role: "本机运行 · 免密钥", desc: "图形化的本地模型运行环境，加载模型后即可被工作台调用。" },
    { id: "stepfun", name: "阶跃星辰", tier: "compat", color: "#2aa9ff", cmd: "custom", desc: "阶跃星辰的 Step 系列模型，可通过兼容接口加入同一调度池。" },
    { id: "siliconflow", name: "硅基流动", tier: "preset", color: "#9a6bff", cmd: "siliconflow", role: "聚合网关", desc: "国内的开源模型云平台，一处接入 DeepSeek、Qwen 等多种权重。" },
    { id: "nemotron", name: "Nemotron", tier: "compat", color: "#8ed13a", cmd: "custom", desc: "NVIDIA 的开源模型家族，可通过兼容接口加入同一调度池。" },
    { id: "spark", name: "讯飞星火", tier: "compat", color: "#45c4ff", cmd: "custom", desc: "科大讯飞的星火大模型，可通过兼容接口加入同一调度池。" },
    { id: "groq", name: "Groq", tier: "preset", color: "#ff7a5c", cmd: "groq", role: "高速推理云", desc: "以低延迟见长的推理平台，适合需要快速往返的步骤。" },
    { id: "mimo", name: "小米 MiMo", tier: "compat", color: "#ff9a4d", cmd: "custom", desc: "小米的 MiMo 系列模型，可通过兼容接口加入同一调度池。" },
    { id: "vllm", name: "vLLM", tier: "compat", color: "#fdb515", cmd: "custom", role: "自建推理服务", desc: "在自己的服务器上部署开源权重，适合团队私有环境。" },
    { id: "internlm", name: "书生", tier: "compat", color: "#a9a9c8", cmd: "custom", desc: "上海人工智能实验室的书生系列模型，可通过兼容接口加入同一调度池。" },
    { id: "longcat", name: "LongCat", tier: "compat", color: "#4ee878", cmd: "custom", desc: "美团的 LongCat 系列模型，可通过兼容接口加入同一调度池。" },
    { id: "huggingface", name: "Hugging Face", tier: "compat", color: "#ffd21e", cmd: "custom", role: "开源模型社区", desc: "海量开源权重的来源，可部署到本机或推理服务后接入。" },
    { id: "custom", name: "下一颗星", tier: "compat", color: "#f5d7a1", cmd: "custom", role: "留给任何新模型", desc: "只要提供 OpenAI 兼容接口，新发布的模型或企业私有网关都能加入，共用同一套备份与红线护栏。" }
  ];

  // Marks too dark for a dark orb get a white-hot one instead of being recoloured
  const DARK_MARKS = new Set(["qwen", "glm", "siliconflow", "wenxin", "doubao"]);
  const FAILOVER_ORDER = ["codex", "claude", "antigravity", "deepseek"];
  const galaxyEl = document.getElementById("galaxy");
  const galaxyCanvas = document.getElementById("galaxy-canvas");
  const gctx = galaxyCanvas.getContext("2d");
  const starsEl = document.getElementById("galaxy-stars");
  const reactorCore = document.getElementById("reactor-core");
  const failoverTrigger = document.getElementById("failover-trigger");
  const failoverChainBadge = document.getElementById("failover-chain-badge");
  const readoutName = document.getElementById("readout-name");
  const readoutLogo = document.getElementById("readout-logo");
  const readoutCmd = document.getElementById("readout-cmd");
  const readoutDesc = document.getElementById("readout-desc");
  const readoutMeta = document.getElementById("readout-meta");
  const legendBtns = document.querySelectorAll(".legend-btn");

  // Golden-angle spacing keeps stars evenly apart at every rotation angle
  const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
  const CORE_GAP = 3;
  const stars = MODELS.map((m, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = m.tier === "cli" ? "star star-flagship" : "star";
    el.classList.toggle("star-bright", DARK_MARKS.has(m.id));
    el.style.setProperty("--star-c", m.color);
    el.style.setProperty("--twinkle", `${-(i * 1.37) % 4.6}s`);
    el.innerHTML = `<span class="star-orb"><img src="assets/logos/${m.id}.svg" alt="" draggable="false" /></span><span class="star-name">${escapeHtml(m.name)}</span>`;
    starsEl.appendChild(el);
    return {
      ...m,
      el,
      r: Math.sqrt((i + CORE_GAP) / (MODELS.length - 1 + CORE_GAP)),
      a: i * GOLDEN_ANGLE,
      x: 0,
      y: 0
    };
  });
  const starById = Object.fromEntries(stars.map((s) => [s.id, s]));

  // Two spiral arms of dust that turn with the stars
  const dust = Array.from({ length: 900 }, (_, i) => {
    const r = 0.12 + Math.pow(Math.random(), 0.75) * 1.2;
    const scatter = (Math.random() + Math.random() - 1) * 0.75;
    return {
      r,
      a: (i % 2) * Math.PI + r * 4.2 + scatter,
      size: 0.6 + Math.random() * 1.5,
      alpha: (0.3 + Math.random() * 0.7) * (1.35 - r),
      tone: i % 4
    };
  });

  let gw = 0;
  let gh = 0;
  let rx = 0;
  let ry = 0;
  let spin = 0.35;
  let spinSpeed = 0;
  let intro = prefersReducedMotion.matches ? 1 : 0;
  let dive = 0;
  let galaxyVisible = false;
  let galaxyLast = 0;
  let hoveringStar = false;
  let drag = null;
  let dragMoved = false;
  let activeStar = starById.codex;
  let activeTier = null;
  let relay = null;
  let pulses = [];
  let nextPulseAt = 0;
  let tones = [];
  let cometTone = "#ffffff";

  function readGalaxyTones() {
    const css = getComputedStyle(root);
    const tone = (name) => css.getPropertyValue(name).trim();
    tones = [tone("--accent"), tone("--accent-2"), tone("--dust-3"), tone("--dust-4")];
    cometTone = tone("--comet");
  }

  function project(r, a) {
    const angle = a + spin - (1 - intro) * 2.4 + dive * 0.7;
    const depth = (Math.sin(angle) * r + 1) / 2;
    const reach = r * intro * (1 + dive * 1.5);
    return {
      x: gw / 2 + Math.cos(angle) * reach * rx * (0.9 + 0.16 * depth),
      y: gh / 2 + Math.sin(angle) * reach * ry,
      depth
    };
  }

  // Curve from one point to another, bowed upward so beams read as light arcs
  function arcPoint(from, to, t, bow) {
    const mx = (from.x + to.x) / 2;
    const my = (from.y + to.y) / 2 - bow;
    const u = 1 - t;
    return {
      x: u * u * from.x + 2 * u * t * mx + t * t * to.x,
      y: u * u * from.y + 2 * u * t * my + t * t * to.y
    };
  }

  function drawArc(from, to, bow, color, alpha, lineWidth) {
    gctx.globalAlpha = alpha;
    gctx.strokeStyle = color;
    gctx.lineWidth = lineWidth;
    gctx.beginPath();
    gctx.moveTo(from.x, from.y);
    gctx.quadraticCurveTo((from.x + to.x) / 2, (from.y + to.y) / 2 - bow, to.x, to.y);
    gctx.stroke();
  }

  function drawComet(from, to, bow, color, head, strength) {
    for (let k = 0; k < 16; k++) {
      const t = head - k * 0.018;
      if (t < 0 || t > 1) continue;
      const p = arcPoint(from, to, t, bow);
      gctx.globalAlpha = strength * (1 - k / 16);
      gctx.fillStyle = k < 3 ? cometTone : color;
      gctx.beginPath();
      gctx.arc(p.x, p.y, 3 * (1 - k / 20), 0, Math.PI * 2);
      gctx.fill();
    }
  }

  // Link each lit star to its nearest earlier one: a tree, like a drawn constellation
  function drawConstellation(list) {
    gctx.strokeStyle = tones[0];
    gctx.lineWidth = 1.2;
    gctx.globalAlpha = 0.6;
    gctx.beginPath();
    list.forEach((s, i) => {
      if (!i) return;
      const near = list.slice(0, i).reduce((best, o) => {
        const d = s.r * s.r + o.r * o.r - 2 * s.r * o.r * Math.cos(s.a - o.a);
        return !best || d < best.d ? { o, d } : best;
      }, null).o;
      gctx.moveTo(s.x, s.y);
      gctx.lineTo(near.x, near.y);
    });
    gctx.stroke();
  }

  function renderGalaxy(now) {
    const core = { x: gw / 2, y: gh / 2 };
    const shown = intro * (1 - dive);
    galaxyEl.style.visibility = shown > 0.004 ? "visible" : "hidden";
    reactorCore.style.opacity = shown.toFixed(3);
    reactorCore.style.scale = ((0.5 + 0.5 * intro) * (1 + dive * 2.2)).toFixed(3);
    gctx.globalAlpha = 1;
    gctx.clearRect(0, 0, gw, gh);
    // Additive light only exists on dark pages
    gctx.globalCompositeOperation = currentTheme === "dopamine" ? "source-over" : "lighter";

    const glow = gctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, rx * 0.62);
    glow.addColorStop(0, tones[0]);
    glow.addColorStop(1, "transparent");
    gctx.save();
    gctx.translate(0, core.y * (1 - ry / rx));
    gctx.scale(1, ry / rx);
    gctx.globalAlpha = 0.2 * shown;
    gctx.fillStyle = glow;
    gctx.fillRect(0, -gh * 2, gw, gh * 6);
    gctx.restore();

    for (const d of dust) {
      const p = project(d.r, d.a);
      const size = d.size * (0.7 + 0.7 * p.depth);
      gctx.globalAlpha = Math.max(0, d.alpha * shown);
      gctx.fillStyle = tones[d.tone];
      gctx.fillRect(p.x, p.y, size, size);
    }

    for (const s of stars) {
      const p = project(s.r, s.a);
      s.x = p.x;
      s.y = p.y;
      const lit = s === activeStar || (activeTier && s.tier === activeTier);
      const dimmed = activeTier && !lit;
      const scale = (0.76 + 0.36 * p.depth) * (0.4 + 0.6 * intro) * (1 + dive * 0.7);
      s.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      s.el.style.opacity = (shown * (dimmed ? 0.2 : lit ? 1 : 0.74 + 0.26 * p.depth)).toFixed(3);
      s.el.style.zIndex = String(Math.round(p.depth * 98) + 1);
    }

    if (activeTier) drawConstellation(stars.filter((s) => s.tier === activeTier));

    pulses = pulses.filter((p) => now - p.start < 1500);
    for (const p of pulses) {
      const t = (now - p.start) / 1500;
      drawArc(core, p.star, 40, p.star.color, 0.22 * Math.sin(t * Math.PI), 1);
      drawComet(core, p.star, 40, p.star.color, t * 1.25, 0.6);
    }

    if (relay) {
      const t = (now - relay.start) / 1100;
      if (t >= 1.3) {
        relay = null;
      } else {
        drawArc(relay.from, relay.to, 110, relay.to.color, 0.75 * (1 - t / 1.3), 2);
        drawComet(relay.from, relay.to, 110, relay.to.color, t * 1.1, 1);
      }
    }

    drawArc(core, activeStar, 50, activeStar.color, 0.7 * shown, 2);
    if (!prefersReducedMotion.matches) {
      drawComet(core, activeStar, 50, activeStar.color, ((now % 1700) / 1700) * 1.3, 0.95 * shown);
    }
    gctx.globalCompositeOperation = "source-over";
  }

  function galaxyFrame(now) {
    if (!galaxyVisible || prefersReducedMotion.matches) return;
    requestAnimationFrame(galaxyFrame);
    if (document.hidden) return;
    const dt = Math.max(0, Math.min(0.1, (now - galaxyLast) / 1000));
    galaxyLast = now;

    if (!drag) {
      const cruise = hoveringStar ? 0 : 0.055;
      spinSpeed += (cruise - spinSpeed) * Math.min(1, dt * 3.5);
      spin += spinSpeed * dt;
    }
    if (now > nextPulseAt && intro === 1 && dive < 0.2) {
      pulses.push({ star: stars[Math.floor(Math.random() * stars.length)], start: now });
      nextPulseAt = now + 650 + Math.random() * 700;
    }
    renderGalaxy(now);
  }

  // Without a running loop (reduced motion), state changes draw one still frame
  function refreshGalaxy() {
    if (prefersReducedMotion.matches) {
      intro = 1;
      relay = null;
      renderGalaxy(0);
    }
  }

  function resizeGalaxy() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    gw = galaxyEl.clientWidth;
    gh = galaxyEl.clientHeight;
    galaxyCanvas.width = Math.floor(gw * dpr);
    galaxyCanvas.height = Math.floor(gh * dpr);
    gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rx = Math.min(690, gw / 2 - (gw < 720 ? 26 : 60));
    ry = gh / 2 - 58;
    renderGalaxy(performance.now());
  }

  function surgeCore() {
    reactorCore.classList.remove("surging");
    void reactorCore.offsetWidth;
    reactorCore.classList.add("surging");
    setTimeout(() => reactorCore.classList.remove("surging"), 780);
  }

  function nextInChain(id) {
    return FAILOVER_ORDER[(FAILOVER_ORDER.indexOf(id) + 1) % FAILOVER_ORDER.length];
  }

  function selectStar(id, cooldownId = null) {
    activeStar = starById[id];
    const tier = TIERS[activeStar.tier];
    stars.forEach((s) => {
      const on = s === activeStar;
      s.el.classList.toggle("active", on);
      s.el.classList.toggle("cooldown", s.id === cooldownId);
      s.el.setAttribute("aria-pressed", String(on));
      s.el.tabIndex = on ? 0 : -1;
    });
    readoutName.textContent = activeStar.name;
    readoutLogo.src = `assets/logos/${id}.svg`;
    readoutCmd.textContent = activeStar.cmd;
    readoutDesc.textContent = activeStar.desc;
    readoutMeta.innerHTML = `
      <span>接入方式 <strong>${escapeHtml(tier.method)}</strong></span>
      <span>调度定位 <strong>${escapeHtml(activeStar.role || tier.role)}</strong></span>
      <span>审核铁律 <strong>生产者绝不自审</strong></span>
    `;
    failoverChainBadge.textContent = `${activeStar.name} → ${starById[nextInChain(id)].name}`;
    refreshGalaxy();
  }

  function selectTier(tier) {
    activeTier = tier;
    legendBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tier === tier)));
    refreshGalaxy();
  }

  function triggerFailover() {
    const from = activeStar;
    const to = starById[nextInChain(from.id)];
    selectTier(null);
    relay = { from, to, start: performance.now() };
    surgeCore();
    selectStar(to.id, from.id);
    showToast(`[自动换模已记入 repairs] ${from.name} 额度耗尽进入 10 分钟冷却 → ${to.name} 携 trace 无缝接棒`);
  }

  stars.forEach((s, i) => {
    s.el.addEventListener("click", () => {
      if (dragMoved) return;
      if (activeTier && s.tier !== activeTier) selectTier(null);
      surgeCore();
      selectStar(s.id);
    });
    s.el.addEventListener("pointerenter", () => { hoveringStar = true; });
    s.el.addEventListener("pointerleave", () => { hoveringStar = false; });
    s.el.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = stars[(i + step + stars.length) % stars.length];
      selectTier(null);
      selectStar(next.id);
      next.el.focus({ preventScroll: true });
    });
  });

  legendBtns.forEach((btn) => {
    const count = document.createElement("span");
    count.textContent = MODELS.filter((m) => m.tier === btn.dataset.tier).length;
    btn.appendChild(count);
    btn.addEventListener("click", () => selectTier(activeTier === btn.dataset.tier ? null : btn.dataset.tier));
  });

  // Drag sideways to turn the galaxy; releasing keeps a little momentum
  galaxyEl.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX, startX: e.clientX, t: performance.now() };
    dragMoved = false;
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    if (!dragMoved && Math.abs(e.clientX - drag.startX) < 6) return;
    dragMoved = true;
    galaxyEl.classList.add("dragging");
    const now = performance.now();
    const turn = -(e.clientX - drag.x) / rx;
    spin += turn;
    spinSpeed = Math.max(-2.5, Math.min(2.5, turn / Math.max(0.016, (now - drag.t) / 1000)));
    drag.x = e.clientX;
    drag.t = now;
    refreshGalaxy();
  }, { passive: true });
  ["pointerup", "pointercancel"].forEach((type) => window.addEventListener(type, () => {
    drag = null;
    galaxyEl.classList.remove("dragging");
  }));

  failoverTrigger.addEventListener("click", triggerFailover);
  reactorCore.addEventListener("click", () => { if (!dragMoved) triggerFailover(); });
  new MutationObserver(() => { readGalaxyTones(); refreshGalaxy(); }).observe(root, { attributeFilter: ["data-theme"] });
  new ResizeObserver(resizeGalaxy).observe(galaxyEl);
  new IntersectionObserver(([entry]) => {
    const wasVisible = galaxyVisible;
    galaxyVisible = entry.isIntersecting;
    if (galaxyVisible && !wasVisible) requestAnimationFrame(galaxyFrame);
  }, { threshold: 0.08 }).observe(galaxyEl);

  readGalaxyTones();
  selectStar("codex");

  /* ------------------------------------------------------------------------
     One Scroll Clock
     Every scroll effect reads smoothY, a damped copy of the scroll position, so
     sections hand over to each other continuously and play backwards as well.
     ------------------------------------------------------------------------ */
  const heroStage = document.querySelector(".workbench-stage");
  const journeyEl = document.getElementById("journey");
  const journeySteps = [...journeyEl.querySelectorAll(".j-step")];
  const railEl = document.getElementById("j-rail");
  const railBtns = [...railEl.querySelectorAll("button")];
  const isoStack = document.getElementById("iso-stack");
  const flowGlow = document.getElementById("flow-glow");
  const flowEls = [...document.querySelectorAll(
    ".hero-header, .section-head, .overclock-wrap, .galaxy-legend, .agent-readout, .metric-item, .arch-stack-stage, .arch-detail, .lab-filters, .lab-card, .start-card"
  )];
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const ramp = (v, from, to) => {
    const t = clamp01((v - from) / (to - from));
    return t * t * (3 - 2 * t);
  };
  let vh = window.innerHeight;
  let maxScroll = 0;
  let smoothY = window.scrollY;
  let motionRunning = false;
  let motionLast = 0;
  let boxes = new Map();
  let glowStops = [];

  // offsetTop ignores transforms, so boxes stay correct while things are moving
  function pageBox(el) {
    let top = 0;
    for (let node = el; node; node = node.offsetParent) top += node.offsetTop;
    return { top, left: el.offsetLeft, height: el.offsetHeight };
  }

  function measure() {
    vh = window.innerHeight;
    maxScroll = document.documentElement.scrollHeight - vh;
    boxes = new Map([...flowEls, heroStage, galaxyEl, journeyEl, isoStack].map((el) => [el, pageBox(el)]));
    const g = boxes.get(galaxyEl);
    const j = boxes.get(journeyEl);
    const mid = (id) => {
      const b = pageBox(document.getElementById(id));
      return b.top + Math.min(b.height / 2, vh * 0.6);
    };
    glowStops = [
      { at: 0, x: 50, y: 8, color: "var(--accent)" },
      { at: g.top + g.height / 2, x: 50, y: 46, color: "var(--accent)" },
      { at: j.top + vh / 2, x: 76, y: 50, color: null },
      { at: j.top + j.height - vh / 2, x: 76, y: 50, color: null },
      { at: mid("architecture"), x: 26, y: 52, color: "var(--accent)" },
      { at: mid("playground"), x: 82, y: 34, color: "var(--accent-2)" },
      { at: mid("start"), x: 50, y: 62, color: "var(--accent)" }
    ];
    wakeMotion();
  }

  function renderFlow() {
    for (const el of flowEls) {
      const b = boxes.get(el);
      const top = b.top + (el.classList.contains("lab-card") && b.left > 100 ? 56 : 0);
      // Near the page end there is less scroll left, so the entry range shortens
      const room = Math.max(1, Math.min(vh * 0.28, maxScroll + vh - top));
      const enter = ramp(smoothY + vh - top, 0, room);
      const leave = ramp(smoothY - (b.top + b.height), -vh * 0.2, 0);
      const key = `${enter.toFixed(3)}|${leave.toFixed(3)}`;
      if (el.flowKey === key) continue;
      el.flowKey = key;
      el.style.opacity = (enter * (1 - leave)).toFixed(3);
      el.style.translate = `0 ${((1 - enter) * 72 - leave * 30).toFixed(1)}px`;
      el.style.scale = (1 - (1 - enter) * 0.05 - leave * 0.04).toFixed(4);
    }
  }

  function renderHandovers() {
    const stage = boxes.get(heroStage);
    const stageEnd = stage.top + stage.height;
    heroStage.style.setProperty("--flat", ramp(smoothY, 0, vh * 0.42).toFixed(4));
    heroStage.style.setProperty("--leave", ramp(smoothY, stageEnd - vh * 0.62, stageEnd - vh * 0.12).toFixed(4));

    const g = boxes.get(galaxyEl);
    intro = ramp(smoothY + vh, g.top + vh * 0.04, g.top + vh * 0.72);
    dive = ramp(smoothY, g.top + g.height * 0.22, g.top + g.height * 0.9);

    const iso = boxes.get(isoStack);
    isoStack.parentElement.style.setProperty("--spread", ramp(smoothY + vh, iso.top + vh * 0.1, iso.top + vh * 0.75).toFixed(4));
  }

  function renderJourney() {
    const j = boxes.get(journeyEl);
    const travel = j.height - vh;
    const count = journeySteps.length;
    const pos = clamp01((smoothY - j.top) / travel) * count;
    const arrive = ramp(smoothY, j.top - vh * 0.75, j.top - vh * 0.2);
    const depart = ramp(smoothY, j.top + travel + vh * 0.2, j.top + travel + vh * 0.62);
    const current = Math.min(count - 1, Math.floor(pos));

    journeySteps.forEach((step, i) => {
      // Both sides of a handover share one ramp, so the steps travel as a single belt:
      // always the same distance apart, never overlapping and never an empty frame
      const enter = i === 0 ? arrive : ramp(pos, i - 0.15, i + 0.11);
      const leave = i === count - 1 ? depart : ramp(pos, i + 0.85, i + 1.11);
      const shown = enter * (1 - leave);
      step.style.visibility = shown > 0.002 ? "visible" : "hidden";
      if (shown <= 0.002) return;
      step.style.opacity = shown.toFixed(3);
      step.style.setProperty("--y", ((i ? 1 - enter : 0) - (i < count - 1 ? leave : 0)).toFixed(4));
      step.style.setProperty("--p", clamp01((pos - i + (i ? 0.02 : 0)) / 0.66).toFixed(4));
    });
    // The next heading reaches the rail's spot exactly when the journey ends
    railEl.style.opacity = (arrive * (1 - ramp(smoothY, j.top + travel - vh * 0.12, j.top + travel))).toFixed(3);
    railBtns.forEach((btn, i) => {
      btn.style.setProperty("--fill", clamp01(pos - i).toFixed(3));
      btn.classList.toggle("on", i === current);
    });
    return journeySteps[current].style.getPropertyValue("--j-c");
  }

  function renderGlow(journeyColor) {
    const at = smoothY + vh / 2;
    let i = 0;
    while (i < glowStops.length - 2 && at > glowStops[i + 1].at) i++;
    const a = glowStops[i];
    const b = glowStops[i + 1];
    const t = ramp(at, a.at, b.at);
    const x = a.x + (b.x - a.x) * t;
    const y = a.y + (b.y - a.y) * t;
    flowGlow.style.transform = `translate3d(${x.toFixed(2)}vw, ${y.toFixed(2)}vh, 0)`;
    const color = (t < 0.5 ? a : b).color || journeyColor;
    if (flowGlow.flowColor !== color) {
      flowGlow.flowColor = color;
      flowGlow.style.setProperty("--glow-c", color);
    }
  }

  function motionFrame(now) {
    // A frame timestamp can predate wakeMotion(), so the elapsed time is floored at 0.
    // No upper cap: this easing is stable at any step, and a cap turns slow frames into lag
    const dt = Math.max(0, (now - motionLast) / 1000);
    motionLast = now;
    smoothY += (window.scrollY - smoothY) * (1 - Math.exp(-dt * 10));
    motionRunning = Math.abs(window.scrollY - smoothY) > 0.2;
    if (!motionRunning) smoothY = window.scrollY;
    renderFlow();
    renderHandovers();
    renderGlow(renderJourney());
    if (motionRunning) requestAnimationFrame(motionFrame);
  }

  function wakeMotion() {
    if (motionRunning) return;
    motionRunning = true;
    motionLast = performance.now();
    requestAnimationFrame(motionFrame);
  }

  railBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      const j = pageBox(journeyEl);
      window.scrollTo({ top: j.top + ((j.height - vh) * (i + 0.74)) / journeySteps.length, behavior: "smooth" });
    });
  });

  if (!prefersReducedMotion.matches) {
    window.addEventListener("scroll", wakeMotion, { passive: true });
    window.addEventListener("resize", measure);
    new ResizeObserver(measure).observe(document.body);
    measure();
  }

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
     Pointer Spotlight
     ------------------------------------------------------------------------ */
  const spotlightTargets = document.querySelectorAll(".lab-card");
  spotlightTargets.forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion.matches) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }, { passive: true });
  });

  /* ------------------------------------------------------------------------
     Section 5: Quick Start Tabs & Copyable Commands
     ------------------------------------------------------------------------ */
  const START_TABS = {
    exe: {
      title: "一键下载安装：Windows 原生桌面版（v0.7.0 · 旗舰大版本）",
      desc: "全面对标 Claude Code & Antigravity：新增 9 模块「Agent 能力中心」（并行派子任务、多智能体 Swarm 协作室、Chrome CDP 浏览器代理、实时桌面画布操控、/rewind 检查点回滚与可视化 Git 审查、手机扫码远程控制、DSH 分布式 SSH & 联网搜索、定时调度、权限规则矩阵与预算告警）、多模态截图粘贴 + @文件 提及 + 语音交互，以及「多巴胺糖果 / 多巴胺霓虹」主题与泡泡特效，默认仅监听 http://127.0.0.1:8765。",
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
  const navGlider = document.createElement("span");
  navGlider.className = "nav-glider";
  navGlider.setAttribute("aria-hidden", "true");
  document.querySelector(".nav-links").prepend(navGlider);

  function moveGlider() {
    const link = document.querySelector(".nav-link.active");
    navGlider.style.opacity = link ? "1" : "0";
    if (!link) return;
    navGlider.style.width = `${link.offsetWidth}px`;
    navGlider.style.transform = `translateX(${link.offsetLeft}px)`;
  }
  // Link widths change with the theme's typeface
  new ResizeObserver(moveGlider).observe(document.querySelector(".nav-links"));

  const observedSections = ["hero", "hub", "journey", "architecture", "playground", "start"]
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
            moveGlider();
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
