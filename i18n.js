/* ==========================================================================
   Language layer (zh / en)
   The page and app.js are written in Chinese. This file swaps each piece of text
   as it enters the document, so nothing else needs to know about languages.
   New Chinese copy needs one matching line in EN below.
   ========================================================================== */
(() => {
  "use strict";

  const EN = {
    // Head, navigation, themes
    "Meta-Agent · 多智能体本地调度台 | Orchestrate Every Agent, Locally": "Meta-Agent | Orchestrate Every Agent, Locally",
    "Meta-Agent 是面向 Windows 的开放式本地多智能体调度台：内置 Codex、Claude、Antigravity、DeepSeek 深度适配，并支持将市面上任意主流、开源与本地大模型融入同一工作台，完成规划、沙箱开发、跨模型独立复审与 /goal 无人值守交付。":
      "Meta-Agent is an open, local multi-agent workbench for Windows. Codex, Claude, Antigravity and DeepSeek are built in, and any mainstream, open-source or local model can join the same desk for planning, sandboxed development, independent cross-model review and unattended /goal runs.",
    "主导航": "Main navigation",
    "Meta-Agent 首页": "Meta-Agent home",
    "Meta-Agent 标识": "Meta-Agent logo",
    "调度中枢": "Hub",
    "任务旅程": "Journey",
    "五层架构": "Architecture",
    "能力实验": "Lab",
    "快速上手": "Get started",
    "切换网站美学风格": "Switch the site theme",
    "星穹光学 · 参考 One 光学暗黑工作台": "Optical · a dark glass workbench",
    "黑客代码 · 终端荧光与代码雨": "Hacker · terminal glow and code rain",
    "多巴胺 · 高饱和糖果色": "Dopamine · bright candy colours",
    "星穹": "Optical",
    "黑客": "Hacker",
    "多巴胺": "Dopamine",
    "星穹光学 Optical": "Optical",
    "黑客代码 Hacker": "Hacker",
    "多巴胺 Dopamine": "Dopamine",
    "本地部署": "Install",

    // Hero
    "万模兼容，一屏统御。原生直连，本地闭环。": "Every model. One screen. All on your machine.",
    "一行命令，调动所有模型。": "One command. Every model.",
    "今天的活，交给它们一起干": "Today's work, handled together",
    "把活儿分出去，把快乐留下来。": "Hand off the work. Keep the fun.",
    "交代一个目标，Codex、Claude、Antigravity、DeepSeek 会自己分工、互相审核、接力做完。":
      "Give it one goal. Codex, Claude, Antigravity and DeepSeek split the work, review each other and carry it to the finish.",
    "调度、记录和备份都留在你的电脑上。": "Scheduling, records and backups all stay on your computer.",
    "下载 Windows 版": "Download for Windows",
    "看它怎么完成一个任务": "Watch it finish a task",

    // Workbench window
    "Meta-Agent 桌面工作台交互演示": "Interactive demo of the Meta-Agent desktop workbench",
    "应用菜单（主题、动态背景、快捷键）": "App menu (themes, live backgrounds, shortcuts)",
    "工作台视图": "Workbench views",
    "工作台": "Workbench",
    "可视化工作流": "Workflows",
    "MCP 插件": "MCP plugins",
    "内置 4 大官方 CLI + 开放模型扩展已就绪": "4 official CLIs built in, plus open model support",
    "Codex 已连接": "Codex connected",
    "Claude 常驻会话": "Claude session running",
    "Antigravity 常驻会话": "Antigravity session running",
    "DeepSeek CLI 就绪": "DeepSeek CLI ready",
    "+N 模型": "+N models",
    "项目与任务队列": "Projects and task queue",
    "⌘K / Ctrl+K 搜索项目与对话": "⌘K / Ctrl+K Search projects and chats",
    "4 任务": "4 tasks",
    "智能工作流 · 跨模型复审": "Workflow · cross-model review",
    "执行中": "Running",
    "总管 Codex → Claude · Antigravity 复审": "Codex leads → Claude · Antigravity reviews",
    "步骤进度 3/4": "Step 3 of 4",
    "步骤进度 4/5": "Step 4 of 5",
    "步骤进度 4/4": "Step 4 of 4",
    "步骤进度 2/3": "Step 2 of 3",
    "/goal 重构调度队列并发锁": "/goal Refactor the queue locks",
    "第 3/10 轮": "Round 3/10",
    "自动审核 · 额度自动换模已触发": "Auto-review · switched model on quota",
    "模块开发 · 增量备份与哈希校验": "Module · backups and hash checks",
    "待审批合并": "Merge pending",
    "副本 jobs.sandboxes/ · unittest 全绿": "Copy in jobs.sandboxes/ · all tests pass",
    "MCP 工具链 · 本地文件检索授权": "MCP tools · local file search",
    "待确认": "Needs you",
    "STDIO · mcp-packages 独立隔离": "STDIO · isolated in mcp-packages",
    "本机运行 · 零云端中转": "Runs locally · no cloud relay",
    "演示权限档位切换": "Demo: switch permission level",
    "任务权限：": "Permission:",
    "只读": "Read-only",
    "允许执行": "Can execute",
    "自动审核": "Auto-review",
    "最高权限": "Full access",
    "独立 Agent 只读核对后代批，红线永交人工": "An independent agent checks and approves; red lines always go to you",
    "点击左侧任意任务切换调度现场，或点击上方权限档位体验实时约束…": "Pick a task on the left, or switch the permission level above…",
    "模拟「接着做」": "Try “Resume”",
    "项目文件与追踪记录": "Project files and trace",
    "项目文件 & 进度轨迹": "Files & progress",
    "执行前自动增量备份，单文件 20MB 内": "Backed up before every run, files up to 20 MB",
    "已增量备份": "Backed up",
    "本地": "local",
    "可撤回": "undoable",
    "隔离": "isolated",
    "实时 Trace（步骤完成即清除）": "Live trace (cleared when a step ends)",
    "[步骤 3/4] 独立审核核对差异块": "[Step 3/4] Independent review of the diff",
    "未涉及代码 100% 逐字保留": "Untouched code kept 100% verbatim",
    "只读总管 · 串行写入": "Read-only lead · serial writes",

    "智能工作流 · 自动审核": "Workflow · Auto-review",
    "总管 Codex 已派单给 Claude 实现，由 Antigravity 独立复审（生产者不自审）": "Codex assigned the build to Claude; Antigravity reviews it independently",
    "触发局部复审": "Run partial review",
    "Antigravity 独立复审完成：仅核对本轮修改块，其余代码逐字保留": "Antigravity is done: only this round's hunks were checked, the rest is untouched",
    "【步骤 3/4】局部修改块精准合并与单测回归": "[Step 3/4] Merge the patch and rerun unit tests",
    "Codex 总管": "Codex leads",
    "Claude 执行": "Claude builds",
    "Antigravity 复审": "Antigravity reviews",
    "meta_agent/rework.py · 修改块合并预览（未涉及内容逐字保留）": "meta_agent/rework.py · merge preview (untouched lines kept verbatim)",
    "+ # 仅替换审核指出的位置，其余正文逐字保留": "+     # replace only what the review flagged, keep the rest verbatim",
    "✓ 局部修改合并成功 · 改动行数 +3 / -1 · 未涉及行 100% 保持原样": "✓ Patch merged · +3 / -1 lines · everything else unchanged",
    "派单记录：已归档原版本至 data/jobs.artifacts/job_409/v1/": "Dispatch log: previous version archived to data/jobs.artifacts/job_409/v1/",
    "python -m unittest → 全量通过": "python -m unittest → all passed",
    "支持「按意见修改」精准局部返工，最多 3 轮，第 3 轮自动更换执行者攻坚。": "Rework touches only what was flagged. Up to 3 rounds, with a fresh agent on the third.",

    "/goal 无人值守 · 第 3/10 轮": "/goal unattended · round 3/10",
    "Codex 额度耗尽已自动交棒给 Claude，操作记录已记入 repairs": "Codex ran out of quota and handed over to Claude; logged in repairs",
    "查看自主处理记录": "View the log",
    "自主处理记录 (repairs)：[自动换模] Codex 冷却 10m → Claude 接手，保留已完成步骤": "repairs: [model switch] Codex cools down 10m → Claude takes over, finished steps kept",
    "【步骤 4/5】独立 Agent 只读核对固定验收清单": "[Step 4/5] An independent agent checks the acceptance list",
    "Claude 接棒执行": "Claude takes over",
    "DeepSeek 只读验收": "DeepSeek verifies",
    "验收清单 · /goal 重构调度队列并发锁（上限 10 轮 / 8 小时）": "Acceptance list · /goal Refactor the queue locks (max 10 rounds / 8 hours)",
    "+ [通过] 只读对话使用独立工作线程，与写入队列并发不互锁": "+ [pass] Read-only chats run on their own thread, never blocking writes",
    "+ [通过] 执行类任务全局串行，运行前增量备份至 jobs.backups/": "+ [pass] Write tasks run one at a time, backed up to jobs.backups/ first",
    "+ [通过] 额度耗尽模型 10 分钟内不再优先派单": "+ [pass] A model out of quota is skipped for 10 minutes",
    "[待验收] 补齐 Windows ConPTY 异常退出恢复用例": "[open] Add a recovery test for an unexpected ConPTY exit",
    "✓ 本轮净推进 2 项验收标准（连续无进展计数已重置为 0/3）": "✓ 2 more criteria met this round (no-progress counter reset to 0/3)",
    "自动审核已代批「删除已备份临时文件」，红线操作继续保留人工确认": "Auto-review approved deleting backed-up temp files; red lines still wait for you",
    "[/goal R3] Codex 触发配额上限": "[/goal R3] Codex hit its quota",
    "自动换模 → Claude 携 trace 接棒": "Switched → Claude takes over with the trace",
    "DeepSeek 只读验收：3/4 达标": "DeepSeek check: 3 of 4 met",
    "输入 /goal 目标 即可无人值守多轮推进，两轮间隙允许队列中其他任务先行。": "Type /goal and a target to run unattended. Other queued tasks can slip in between rounds.",

    "模块开发 · 副本隔离模式": "Module · isolated copy",
    "改动仅写入 jobs.sandboxes/mod_18/，原项目纹丝未动；合并前逐文件校验 SHA-256": "Changes go only to jobs.sandboxes/mod_18/. Your project is untouched, and every file is hash-checked before merging",
    "校验哈希并合并": "Check hashes & merge",
    "SHA-256 全量一致，0 冲突！已安全合并回原项目并自动清理沙箱副本": "All hashes match, 0 conflicts. Merged into your project and the sandbox copy is gone",
    "【步骤 4/4】差异审阅完成，等待批准合并回原项目": "[Step 4/4] Diff reviewed, waiting for your approval to merge",
    "Codex 总管方案": "Codex plans",
    "Antigravity 副本开发": "Antigravity builds in a copy",
    "SHA-256 合并前核对清单（排除 .env、凭据、CI/CD、>1MB 二进制）": "Pre-merge SHA-256 checklist (no .env, credentials, CI/CD or binaries over 1 MB)",
    "+ meta_agent/module_dev.py sha256:8e2a…f019 [无冲突 · 可合并]": "+ meta_agent/module_dev.py   sha256:8e2a…f019 [no conflict · ready]",
    "+ tests/test_module_dev.py sha256:41bc…9a77 [新增文件 · 可合并]": "+ tests/test_module_dev.py   sha256:41bc…9a77 [new file · ready]",
    ".env.local [敏感凭据策略 · 仅列出不合并]": ".env.local                 [credentials · listed, never merged]",
    "验证命令：python -m unittest discover -s tests -v → OK": "Check: python -m unittest discover -s tests -v → OK",
    "✓ 副本验证通过（文件数 312 / 上限 20,000 · 体积 8.4MB / 上限 300MB）": "✓ Copy verified (312 of max 20,000 files · 8.4 of max 300 MB)",
    "合并、拒绝、取消或重试后自动删除 jobs.sandboxes/mod_18/ 副本": "The copy in jobs.sandboxes/mod_18/ is removed after a merge, rejection, cancel or retry",
    "总管只读分析并锁定开发方案": "Lead analysed read-only and fixed the plan",
    "在副本目录写入并运行验证命令": "Wrote to the copy and ran the checks",
    "SHA-256 校验通过，等待审批": "SHA-256 verified, awaiting approval",
    "同一项目同时只运行一个模块开发任务，任何原文件被外部修改即整体中止合并。": "One module task per project at a time. If an original file changes meanwhile, the whole merge stops.",

    "MCP 工具调用 · 待确认参数": "MCP call · confirm arguments",
    "工作流请求调用已授权的本地 MCP 工具，执行前展示实际工具名与完整参数": "The workflow wants to use a local MCP tool. You see its real name and full arguments first",
    "批准本次调用": "Approve this call",
    "已批准 MCP 工具执行，结构化结果将自动作为下游步骤输入": "Approved. The structured result feeds the next step",
    "【步骤 2/3】MCP Streamable HTTP / STDIO 授权执行": "[Step 2/3] Authorised MCP call over Streamable HTTP / STDIO",
    "DeepSeek 执行": "DeepSeek runs",
    "Codex 总管编排": "Codex orchestrates",
    "jobs.mcp.json · 待批准工具调用载荷（凭据仅存环境变量名）": "jobs.mcp.json · payload awaiting approval (credentials stored as env names only)",
    "✓ 已核对 npm 包声明为正规 MCP 服务，安装过程未修改全局依赖": "✓ npm package confirmed as an MCP server; no global dependencies touched",
    "Bearer 认证配置仅记录环境变量名，绝不明文落盘": "Bearer auth stores only the variable name, never the secret",
    "已校验 package.json MCP 声明": "Verified the MCP entry in package.json",
    "发现 11 个工具，已勾选 3 个": "11 tools found, 3 enabled",
    "等待确认 search_files 参数": "Waiting on search_files arguments",
    "输入 npm 包名或 npx 命令自动核验安装；非 MCP 包自动拦截并列出相近包供选择。": "Enter an npm package or npx command. Anything that isn't MCP is blocked, with similar packages listed instead.",

    "默认档位：仅只读分析与问答，绝不改写任何文件；新任务自动复位为此档": "The default: analysis and answers only, no file is ever changed. New tasks always reset to this",
    "可直接写工作目录并执行命令，运行前自动增量备份，普通确认交由人工": "Can write to the folder and run commands, with a backup first. You handle confirmations",
    "独立 Agent 只读核对后代批确认/合并/G1-G3，红线操作永远留给人类": "An independent agent approves confirmations, merges and G1-G3. Red lines always wait for you",
    "开启各 CLI 全开档位（模块开发不开放此档）；红线仍由提示词与审核双重约束": "Each CLI's own full-access mode (not for module work). Prompts and review still hold the red lines",
    "已触发「接着做」：沿用已完成步骤，携当前 trace 从断点精准继续！": "Resumed: finished steps are kept, and work continues from the last trace",

    // Galaxy
    "万模兼容": "Any model",
    "自治调度": "self-running",
    "不绑定任何单一厂商。内置旗舰深度直连，并以开放适配器与 CLI / MCP 协议，将市面上所有主流云端、开源及本地大模型自由编排、独立互审与自动接棒。":
      "No vendor lock-in. Flagship models connect directly, and open adapters, CLI and MCP bring in cloud, open-source and local models to orchestrate, cross-review and hand off.",
    "点击触发 · 模拟额度耗尽跨模型自动接棒": "Click to simulate a quota hand-off",
    "模拟额度耗尽，触发跨模型自动接棒": "Simulate running out of quota and handing over to another model",
    "点击触发跨模型自动接棒": "Trigger a hand-off to another model",
    "模型星图，用方向键切换模型": "Model galaxy, use the arrow keys to change model",
    "按接入方式点亮星座": "Highlight models by connection type",
    "旗舰直连": "Flagship CLIs",
    "内置接口预设": "Built-in presets",
    "兼容接口接入": "Compatible APIs",
    "官方 CLI 原生直连": "Official CLI, direct",
    "可任总管、执行与审核": "Can lead, build and review",
    "填入密钥即可加入调度": "Add a key to join the pool",
    "自定义 OpenAI 兼容接口": "Custom OpenAI-compatible API",
    "填写接口地址与模型名后加入": "Add an endpoint and model name",
    "接入方式": "Connects via",
    "调度定位": "Role",
    "审核铁律": "Review rule",
    "生产者绝不自审": "Producers never review themselves",
    "默认总管 · 接棒顺位 1": "Default lead · 1st in line",
    "工程主力 · 接棒顺位 2": "Main engineer · 2nd in line",
    "视觉复审 · 接棒顺位 3": "Visual reviewer · 3rd in line",
    "沙箱推理 · 接棒顺位 4": "Sandboxed reasoning · 4th in line",
    "默认总管规划、跨模型派单与内置图像生成；按会话编号续接，由 CLI 沙箱约束写入范围。": "The default lead: plans, assigns work across models and generates images. Resumes by session ID, with writes confined by the CLI sandbox.",
    "保留常驻会话进程，胜任深度代码实现、复杂排障与独立审核。": "Keeps a live session for deep implementation, hard debugging and independent review.",
    "便携官方 CLI 常驻会话，支持看图审核、多模态产物验收与创意协同。": "A live session on the portable official CLI. Reviews images, checks multimodal output and helps with creative work.",
    "按会话编号续接并带原生 CLI 沙箱约束，提供高性价比推理与只读核对。": "Resumes by session ID inside the native CLI sandbox. Cost-effective reasoning and read-only checks.",
    "通义千问": "Qwen",
    "智谱 GLM": "GLM",
    "豆包": "Doubao",
    "腾讯混元": "Hunyuan",
    "文心一言": "ERNIE",
    "阶跃星辰": "StepFun",
    "硅基流动": "SiliconFlow",
    "讯飞星火": "iFlytek Spark",
    "小米 MiMo": "Xiaomi MiMo",
    "书生": "InternLM",
    "下一颗星": "Next star",
    "Google 的多模态模型家族，适合长上下文代码库阅读、架构分析与视觉理解。": "Google's multimodal family, suited to reading large codebases, architecture analysis and visual understanding.",
    "阿里的通用与代码模型家族，云端接口与本地开源权重两条路都能走。": "Alibaba's general and coding models, available through a cloud API or as open weights on your machine.",
    "月之暗面的长文与代码模型，适合长文档拆解、规范核对与中文工程文档。": "Moonshot AI's long-context and coding models, good for long documents, spec checks and Chinese engineering docs.",
    "xAI 的推理模型，在交叉审核里提供不同来源的判断，减少同质化盲区。": "xAI's reasoning model. Adds a second lineage to cross-review, so blind spots are less likely to be shared.",
    "智谱的推理与工具调用模型，可作为工作流的执行节点或独立质检节点。": "Zhipu's reasoning and tool-use model, usable as a worker or an independent checker in a workflow.",
    "来自欧洲的模型家族，其中 Codestral 专注代码任务。": "A European model family. Its Codestral line focuses on code.",
    "字节跳动的模型，经火山方舟接口接入。": "ByteDance's models, connected through the Volcengine Ark API.",
    "长上下文文本与推理模型，适合批量生成与脚本类环节。": "Long-context text and reasoning models, suited to batch generation and scripting steps.",
    "本机运行 · 免密钥": "Runs locally · no key",
    "直连本机运行的开源权重，模型推理不出网，适合处理敏感代码。": "Connects to open weights on your own machine. Inference never leaves it, which suits sensitive code.",
    "经 Ollama 或 Groq 接入": "Via Ollama or Groq",
    "Meta 的开源权重模型，可以用 Ollama 跑在本机，也可以走 Groq 云端。": "Meta's open-weight models. Run them locally with Ollama or in the cloud through Groq.",
    "腾讯的通用大模型，可通过兼容接口加入同一调度池。": "Tencent's general-purpose model. Joins the same pool through a compatible API.",
    "聚合网关": "Aggregator",
    "一个密钥调用多家模型，适合快速试用不同厂商。": "One key for many vendors' models, handy for trying them side by side.",
    "百度的文心大模型，可通过兼容接口加入同一调度池。": "Baidu's ERNIE models. Join the same pool through a compatible API.",
    "经 Ollama 本机运行": "Runs locally via Ollama",
    "Google 的轻量开源权重，适合在个人电脑上离线运行。": "Google's lightweight open weights, suited to running offline on a personal computer.",
    "图形化的本地模型运行环境，加载模型后即可被工作台调用。": "A desktop app for local models. Load one and the workbench can call it.",
    "阶跃星辰的 Step 系列模型，可通过兼容接口加入同一调度池。": "StepFun's Step models. Join the same pool through a compatible API.",
    "国内的开源模型云平台，一处接入 DeepSeek、Qwen 等多种权重。": "A Chinese cloud for open models. One connection reaches DeepSeek, Qwen and more.",
    "NVIDIA 的开源模型家族，可通过兼容接口加入同一调度池。": "NVIDIA's open model family. Joins the same pool through a compatible API.",
    "科大讯飞的星火大模型，可通过兼容接口加入同一调度池。": "iFlytek's Spark models. Join the same pool through a compatible API.",
    "高速推理云": "Fast inference cloud",
    "以低延迟见长的推理平台，适合需要快速往返的步骤。": "An inference platform known for low latency, good for steps with quick back-and-forth.",
    "小米的 MiMo 系列模型，可通过兼容接口加入同一调度池。": "Xiaomi's MiMo models. Join the same pool through a compatible API.",
    "自建推理服务": "Self-hosted inference",
    "在自己的服务器上部署开源权重，适合团队私有环境。": "Serve open weights on your own servers, a good fit for private team setups.",
    "上海人工智能实验室的书生系列模型，可通过兼容接口加入同一调度池。": "Shanghai AI Laboratory's InternLM models. Join the same pool through a compatible API.",
    "美团的 LongCat 系列模型，可通过兼容接口加入同一调度池。": "Meituan's LongCat models. Join the same pool through a compatible API.",
    "开源模型社区": "Open model community",
    "海量开源权重的来源，可部署到本机或推理服务后接入。": "Home to a vast range of open weights. Deploy one locally or on an inference service, then connect it.",
    "留给任何新模型": "Reserved for any new model",
    "只要提供 OpenAI 兼容接口，新发布的模型或企业私有网关都能加入，共用同一套备份与红线护栏。": "Any new model or private gateway with an OpenAI-compatible API can join, under the same backups and red lines.",

    // Metrics
    "全模型": "any model",
    "内置旗舰 + 开放式万模接入": "Flagships built in, the rest welcome",
    "本机回环与 SQLite 存储": "Loopback only, stored in SQLite",
    "轮": "rounds",
    "精准局部修改块返工": "of targeted rework at most",
    "轮 / 8h": "rounds / 8h",
    "/goal 无人值守自驱闭环": "of unattended /goal work",

    // Journey
    "一个任务的旅程": "The journey of one task",
    "说一句话，": "Say one sentence.",
    "事情就开始了。": "Work begins.",
    "写下目标，再为这个任务选一档权限。默认只读，上一次给过的权限不会沿用到下一次。": "Write the goal, then pick a permission level for this task. It starts read-only, and nothing you granted last time carries over.",
    "给登录页加上短信验证码，并补齐测试": "Add SMS codes to the login page, with tests",
    "总管拆解，": "A lead plans.",
    "各司其职。": "Each plays a part.",
    "总管先只读项目，再把目标拆成有先后依赖的步骤，交给合适的模型去做。": "The lead reads the project first, splits the goal into dependent steps and gives each one to the right model.",
    "总管规划": "Plan",
    "写后端接口": "Backend API",
    "写登录页面": "Login page",
    "补齐测试": "Tests",
    "独立审核": "Review",
    "额度用完，": "Out of quota?",
    "换个模型接着做。": "Another takes over.",
    "一个模型停下，下一个带着它的操作记录接手，从中断的地方继续，做完的部分不会重来。": "When one model stops, the next picks up its record and carries on from that exact point. Finished work is never redone.",
    "额度用完": "Out of quota",
    "操作记录": "Trace",
    "继续执行": "Continuing",
    "写的人，": "Whoever writes it",
    "不能审自己。": "doesn't review it.",
    "审核永远交给另一个模型。返工只改被指出的那几行，其余内容逐字保留。": "Review always goes to a different model. Rework changes only the lines that were flagged and keeps the rest word for word.",
    "Antigravity 审核未通过": "Antigravity: changes needed",
    "验证码没有过期时间，需要设置有效期。": "The code never expires. Give it a lifetime.",
    "Claude 已返工": "Claude: fixed",
    "只改 1 行，其余 5 行保持原样。": "1 line changed, the other 5 untouched.",
    "碰到红线，": "At a red line,",
    "停下来问你。": "it stops to ask.",
    "付费接口、对外发布、改凭据、回滚代码，这些决定始终留给你。其余工作会先做完。": "Paid APIs, publishing, credentials and rollbacks are always your call. Everything else gets done first.",
    "修改 login.py": "Edit login.py",
    "自动放行": "Approved",
    "运行 18 项测试": "Run 18 tests",
    "调用付费短信接口": "Call a paid SMS API",
    "等你确认": "Needs you",
    "交付清楚，": "Clear delivery.",
    "随时能撤回。": "Undo anytime.",
    "每次运行前先备份项目。改了哪些文件一目了然，不满意就一键撤回。": "Your project is backed up before every run. See exactly which files changed, and undo them all in one click.",
    "任务完成": "Task complete",
    "3 个文件已改动，原版本已备份。": "3 files changed, originals backed up.",
    "任务旅程步骤": "Journey steps",
    "下达": "Ask",
    "拆解": "Plan",
    "接棒": "Relay",
    "互审": "Review",
    "红线": "Red line",
    "交付": "Deliver",

    // Architecture
    "五层解耦，层层可验。": "Five layers, each one verifiable.",
    "从无边框桌面外壳到副本沙箱、从权限红线到官方 CLI 与 MCP 隔离，点击任一层展开内部透视。": "From the desktop shell to sandboxed copies, from permission red lines to isolated CLIs and MCP. Click a layer to look inside.",
    "五层架构三维透视图": "3D view of the five-layer architecture",
    "无边框标题栏": "Frameless title bar",
    "拖拽分栏记忆": "Saved panes",
    "动态星空/雷雨": "Live sky",
    "总管只读拆解": "Read-only lead",
    "自定义防环路画板": "Loop-free canvas",
    "步骤折算进度": "Real progress",
    "默认只读不沿用": "Read-only first",
    "跨模型独立代批": "Independent review",
    "红线关键词拦截": "Red lines",
    "jobs.sandboxes 副本": "jobs.sandboxes",
    "增量备份 ≤20MB": "Backup ≤20MB",
    "一键撤回改动": "One-click undo",
    "旗舰 CLI + 万模接入": "CLIs + any model",
    "MCP 独立隔离安装": "Isolated MCP",
    "SQLite 本地账本": "Local SQLite",
    "切换架构层级": "Change architecture layer",
    "第 1 层": "Layer 1",
    "第 2 层": "Layer 2",
    "第 3 层": "Layer 3",
    "第 4 层": "Layer 4",
    "第 5 层": "Layer 5",
    "上一层": "Previous layer",
    "下一层": "Next layer",
    "L1 · 无边框原生桌面外壳": "L1 · Frameless native desktop shell",
    "纯标准库驱动，打开即是一整座控制室": "Pure standard library, a whole control room on launch",
    "后端坚持 Python 标准库零膨胀依赖，桌面外壳经 pywebview 与系统自带 WebView2 渲染无边框窗口，缺少依赖时平滑回退 Edge 应用模式。内置浅色网格与深色星空/雷雨/萤火/星陨/窗影动态画布，严格限帧 30 fps 并在隐藏时自动休眠。":
      "The backend sticks to the Python standard library. The shell draws a frameless window through pywebview and the system's WebView2, and falls back to an Edge app window if needed. Light grids and dark live backgrounds are capped at 30 fps and sleep when hidden.",
    "可拖拽多窗工作区": "Draggable workspace",
    "项目侧栏、文件预览与工作流子窗自由布局，尺寸持久保存": "Arrange projects, previews and workflows freely; sizes are remembered",
    "原生 ConPTY 终端": "Native ConPTY terminal",
    "内置 pywinpty + xterm.js，直接承载项目命令与构建日志": "pywinpty + xterm.js built in for project commands and build logs",
    "本地用量看板": "Local usage dashboard",
    "仅读取本机元数据，清晰标注覆盖范围与估算口径": "Reads local metadata only and states its coverage and estimates",
    "L2 · 智能调度与可视化工作流": "L2 · Orchestration and visual workflows",
    "总管只读拆解，画板依赖防环路": "A read-only lead and a loop-free canvas",
    "总管默认由 Codex 担任（也可自由指定），根据四家模型状态并行或按依赖派单；可视化画板支持拖拽连线并校验环路，进度条由 track.py 按真实步骤折算，绝不按时间虚估。":
      "Codex leads by default, or pick your own. Work goes out in parallel or by dependency, based on each model's status. The canvas checks your connections for loops, and track.py computes progress from real steps, never from elapsed time.",
    "只读并发 + 写入串行": "Parallel reads, serial writes",
    "只读对话独立线程并行，写入类任务按队列全局串行防冲突": "Read-only chats run in parallel; writes queue up to avoid conflicts",
    "精准局部返工闭环": "Targeted rework",
    "审核列出具体问题，返工以修改块合并，未涉及内容逐字保留": "Reviews list exact issues, fixes merge as patches, the rest stays verbatim",
    "内置专业模板": "Built-in templates",
    "支持视频制作（G1-G4 门禁）、科研分析及自定义模板快照": "Video production (gates G1-G4), research analysis and your own templates",
    "L3 · 四档权限与红线护栏": "L3 · Four permission levels and red lines",
    "默认只读不沿用，自动审核守红线": "Read-only by default, red lines always held",
    "每个任务独立选择「只读 / 允许执行 / 自动审核 / 最高权限」，新任务始终恢复只读。自动审核由未参与生产的独立模型核对代批；付费、对外发布、改凭据、Git 回滚、系统配置与 G4 永远拦截交由人类。":
      "Every task picks its own level: Read-only, Can execute, Auto-review or Full access. New tasks always start read-only. Auto-review is done by a model that had no part in the work. Payments, publishing, credentials, Git rollbacks, system settings and G4 always stop for a human.",
    "独立审核铁律": "Independent by rule",
    "审核者绝不是产物的生产者，从机制上消除盲区与幻觉自证": "A reviewer never made the work, so no model vouches for itself",
    "关键词 + 模型双闸": "Two gates",
    "程序先按红线关键词拦截，再由审核 Agent 复核，任一触发即交人工": "Keywords first, then the reviewing agent; either one sends it to you",
    "自主处理全透明": "Fully logged",
    "自动换模、自动诊断与代批结论全部记入 repairs 供随时审计": "Model switches, diagnoses and approvals are all recorded in repairs",
    "L4 · 副本沙箱与增量撤回引擎": "L4 · Sandboxed copies and undo",
    "改动先入沙箱，合并前逐一验哈希": "Sandbox first, then check every hash",
    "每次执行前自动将工作目录增量备份至 jobs.backups/（单文件 20 MB 内，自动跳过凭据与依赖目录），结束后支持一键撤回；模块开发全程在 jobs.sandboxes/ 副本中开发与验证，合并回原项目前逐个核对原文件 SHA-256。":
      "Before each run, the folder is backed up incrementally to jobs.backups/ (files up to 20 MB, skipping credentials and dependencies), ready for one-click undo. Modules are built and tested in a jobs.sandboxes/ copy, and each original file's SHA-256 is checked before merging.",
    "冲突即整次中止": "Any conflict stops it all",
    "原项目文件若在开发期间被改过，合并立即整体中止，绝不覆盖": "If an original file changed meanwhile, the whole merge stops and nothing is overwritten",
    "高危文件只列不并": "Risky files are only listed",
    "删除、.env 与凭据、CI/CD、依赖清单、迁移目录与 >1MB 文件只列出": "Deletions, .env, credentials, CI/CD, dependency lists, migrations and files over 1 MB",
    "用完即清无残留": "Nothing left behind",
    "副本在合并、拒绝、取消或重试后自动删除，保持磁盘整洁": "Copies are deleted after a merge, rejection, cancel or retry",
    "L5 · 全模型开放接入与 MCP 插件生态": "L5 · Open models and MCP plugins",
    "100% 本地回环，兼容市面上任意主流与本地大模型": "Loopback only, open to any mainstream or local model",
    "服务仅绑定 127.0.0.1 本机回环地址，内置直连 Codex、Claude Code、Antigravity 与 DeepSeek 官方 CLI 并复用各自登录态；同时通过开放式 CLI 适配器、兼容接口与 MCP 生态，轻松融入 Gemini、Kimi、Qwen、GLM、Grok、Ollama 本地模型及任何新模型。":
      "The service binds only to 127.0.0.1. It connects to the official Codex, Claude Code, Antigravity and DeepSeek CLIs and reuses their logins. Open adapters, compatible APIs and MCP bring in Gemini, Kimi, Qwen, GLM, Grok, local Ollama models and whatever comes next.",
    "任务、产物版本、审核报告与差异记录全部落盘本机，完全自主可控": "Tasks, versions, reviews and diffs are all stored on your machine",
    "万模开放适配": "Open to every model",
    "不绑定单一模型厂商，自由组合任意总管、执行者与异构独立审核模型": "Mix any lead, worker and independent reviewer, from any vendor",
    "MCP 真伪先验校验": "MCP checked first",
    "非 MCP 服务绝不安装也不替换发布者，工具执行前明示实际参数": "Non-MCP packages are never installed or swapped; arguments are shown before each call",

    // Lab
    "安全与克制，藏在每一处细节里。": "Restraint, built into every detail.",
    "下面 9 项机制都可以直接点开试，看看它在什么时候放行，什么时候停下。": "Try all 9 mechanisms below and see when it goes ahead, and when it stops.",
    "筛选能力实验室卡片": "Filter lab cards",
    "全部机制 (9)": "All (9)",
    "安全与护栏": "Safety",
    "协同与自驱": "Teamwork & autonomy",
    "生态与桌面控制": "Ecosystem & desktop",
    "安全护栏": "Safety",
    "四档权限 × 红线拦截器": "Four permission levels × red lines",
    "每个任务单独授权，默认只读且绝不沿用上次选择。切换档位并点击操作，查看实时放行与红线拦截判定。": "Each task is authorised on its own, starting read-only. Pick a level and an action to see what is allowed and what is stopped.",
    "修改源码文件": "Edit source",
    "删除已备份文件": "Delete backed-up file",
    "调用付费/发布接口": "Pay or publish",
    "✓ 自动放行（工作目录已增量备份）": "✓ Approved (folder backed up)",
    "✓ 最高权限放行（工作目录已增量备份）": "✓ Approved under Full access (folder backed up)",
    "允许执行及以上档位可直接写入工作目录，结束后支持一键撤回。": "From Can execute up, agents write directly to the folder. Undo it all in one click.",
    "⛔ 红线拦截 · 任何档位均留给人类确认": "⛔ Red line · needs a human at every level",
    "Git 回滚/改写历史属于不可逆红线，程序关键词拦截并强制弹出【需要确认】。": "Git rollbacks and history rewrites can't be undone. They are caught by keyword and always ask first.",
    "付费接口、消耗外部额度或对外发布永远不交由自动审核代批，须人工显式授权。": "Anything that pays, spends quota or publishes is never auto-approved. It needs your explicit yes.",
    "🔒 只读档位拦截 · 禁止写入或删除": "🔒 Blocked in Read-only · no writes or deletes",
    "当前任务为默认「只读」模式，仅允许阅读分析，新任务不会沿用高权限。": "This task is in the default Read-only mode. New tasks never inherit a higher level.",
    "写入前已备份至 jobs.backups/（≤20MB），任务完成后可随时点击「撤回文件修改」。": "Backed up to jobs.backups/ (≤20 MB) before writing. You can undo the changes anytime after the task.",
    "⏸ 暂停等待人工确认【需要确认】": "⏸ Paused, waiting for you",
    "「允许执行」档位遇到删除用户文件会停下询问，点击同意后再执行。": "In Can execute, deleting your files stops to ask and runs only after you agree.",
    "✓ 独立审核 Agent 核对后代批删除": "✓ Deletion approved by an independent agent",
    "已确认该文件在工作目录内且已完成增量备份（非凭据、≤20MB），删后仍可一键撤回。": "The file is in the working folder and backed up (not a credential, ≤20 MB), so it can still be restored.",
    "跨模复审": "Cross-review",
    "局部修改块返工，逐字保留原文": "Patch what's wrong, keep the rest verbatim",
    "审核者绝不是生产者。返工只改审核指出的缺陷位置，未涉及内容逐字保留，最多 3 轮并自动换将攻坚。": "The reviewer is never the author. Rework touches only the flagged spots, for up to 3 rounds, with a fresh agent if needed.",
    "1. 初稿": "1. Draft",
    "2. 独立审出缺陷": "2. Issue found",
    "3. 仅合并修改块": "3. Merge the patch",
    "4. 复审通过": "4. Approved",
    "12 | return agent.run(job.prompt) # 未校验额度冷却状态": "12 |     return agent.run(job.prompt)  # quota cooldown not checked",
    "13 | # 以下 84 行日志与落盘逻辑正常…": "13 |     # the next 84 lines are fine…",
    "【Antigravity 独立审核 · 未通过项 #1】": "[Antigravity independent review · issue #1]",
    "位置：scheduler.py:12 · 问题：未跳过 10 分钟冷却中的模型": "Where: scheduler.py:12 · Issue: doesn't skip models in cooldown",
    "改法：调用 pool.next_available(skip_cooldown=True) 并写入 repairs": "Fix: call pool.next_available(skip_cooldown=True) and log to repairs",
    "其余 84 行审核无异议，指示返工者勿整篇重写。": "No objection to the other 84 lines. Do not rewrite the file.",
    "10 | def dispatch_job(job, pool): # ← 逐字保留": "10 | def dispatch_job(job, pool):        # ← kept verbatim",
    "13 | # 以下 84 行未涉及正文…… # ← 100% 逐字保留": "13 |     # the next 84 lines…            # ← kept 100% verbatim",
    "✓ 复审通过（审核者：Antigravity · 仅核对上轮问题与本轮修改块）": "✓ Approved (reviewer: Antigravity · checked only the issue and the patch)",
    "上游无变化步骤直接沿用原成果，旧版 v1 保留于 jobs.artifacts/": "Unchanged steps are reused as they are; v1 stays in jobs.artifacts/",
    "无人值守": "Unattended",
    "目标自驱闭环": "runs until it's done",
    "每轮执行后由另一模型只读核对固定验收清单，未达标自动转为下轮指令；最多 10 轮或 8 小时，连停 3 轮无进展自动止损。": "After each round, another model checks a fixed list. Anything unmet becomes the next instruction. Stops at 10 rounds, 8 hours, or 3 rounds without progress.",
    "第 1 / 10 轮 · 执行者：Codex · 验收者：Claude": "Round 1 / 10 · Codex works · Claude checks",
    "第 2 / 10 轮 · 自动换模：Claude 接手 · 验收者：Antigravity": "Round 2 / 10 · Claude takes over · Antigravity checks",
    "第 3 / 10 轮 · 全部验收项达成 · 自动收口 ✓": "Round 3 / 10 · all criteria met · done ✓",
    "推进下一轮 →": "Next round →",
    "推进至第 2 轮 →": "Go to round 2 →",
    "推进至第 3 轮 →": "Go to round 3 →",
    "重新演练 /goal ↺": "Replay /goal ↺",
    "✓ 拆分异步调度锁并消除死锁": "✓ Split the async locks and remove the deadlock",
    "○ 补齐配额耗尽 10 分钟冷却单测": "○ Add a test for the 10-minute quota cooldown",
    "✓ 补齐配额耗尽 10 分钟冷却单测": "✓ Add a test for the 10-minute quota cooldown",
    "○ 全量 unittest 零失败通过": "○ Full unittest run with zero failures",
    "○ 全量 unittest 零失败通过（1 个边界用例待修）": "○ Full unittest run with zero failures (1 edge case left)",
    "✓ 全量 unittest 零失败通过（184/184 OK）": "✓ Full unittest run with zero failures (184/184 OK)",
    "全模型额度耗尽时自动每 20 分钟重试，不丢上下文。": "If every model is out of quota, it retries every 20 minutes with its context intact.",
    "Claude 只读核对后发现 2 项未达标，自动转为第 2 轮精准指令。": "Claude found 2 unmet items. They become the instructions for round 2.",
    "本轮 Codex 触发额度上限，系统自动换 Claude 接手，验收自动避开生产者。": "Codex hit its quota, so Claude took over. The checker was switched too, so no one checks their own work.",
    "全部固定验收项已由独立 Agent 核对通过，任务圆满结束！": "An independent agent confirmed every item. Task finished.",
    "零损沙箱": "Sandbox",
    "副本开发与 SHA-256 防冲突合并": "Build in a copy, merge by SHA-256",
    "模块开发只在": "Modules are written and tested only in",
    "项目副本中写入并验证，合并前逐一比对原文件哈希，任一冲突整次中止。": ", a copy of your project. Every original's hash is compared before merging, and any conflict stops it all.",
    "模拟：原项目": "Simulate:",
    "在开发期间被手动改过": "was edited by hand meanwhile",
    "预期基准": "Expected",
    "当前原文件": "Current file",
    "ff09…e74b (已变动!)": "ff09…e74b (changed!)",
    "校验哈希并合并回原项目": "Check hashes & merge",
    "等待审批合并": "Waiting for approval",
    "⛔ 哈希冲突！已整体中止合并，原项目零覆盖": "⛔ Hash conflict. Merge stopped, nothing overwritten",
    "检测到原文件被外部修改，Meta-Agent 已整体中止合并以保护你的工作区！": "An original file changed, so Meta-Agent stopped the whole merge to protect your work",
    "✓ 哈希一致！已安全合并并清理沙箱副本": "✓ Hashes match. Merged, and the copy is cleaned up",
    "SHA-256 核对全量一致，改动已合并回原项目。": "All SHA-256 hashes match. Changes merged into your project.",
    "可视画板": "Canvas",
    "自定义 DAG 画板与门禁同步": "Custom DAG canvas with approval gates",
    "拖拽连线建立步骤依赖，保存时自动校验环路并拓扑排序；内置视频/科研模板与 G1–G4 审批门禁（G4 永由人工批准）。": "Drag to connect steps. Saving checks for loops and sorts the order. Ships with video and research templates and gates G1–G4, where G4 is always yours.",
    "并行生产": "Build in parallel",
    "G1-G3 门禁": "Gates G1-G3",
    "G4 终审": "Gate G4",
    "仅人工": "Humans only",
    "节点详情：总管只读拆解目标，按依赖生成不可回环的拓扑序列。": "The lead reads the goal and orders its steps by dependency, with no loops.",
    "总管规划 (Codex)：只读拆解目标，确定各步骤依赖、模型分配与产物路径。": "Plan (Codex): splits the goal read-only and sets dependencies, models and output paths.",
    "并行生产 (Claude)：无依赖冲突的子步骤自动并行，每步可单独指定最多 4 套模型。": "Build (Claude): independent steps run in parallel, each with up to 4 model configurations.",
    "G1–G3 门禁 (Antigravity)：自动审核档位下可由独立审核 Agent 核对成果文件后代批并标明批准者。": "G1–G3 (Antigravity): under Auto-review, an independent agent checks the files, approves and signs its name.",
    "G4 终审门禁 (仅人工)：涉及最终发布或交付的 G4 门禁在任何档位都必须由你亲自批准。": "G4 (humans only): final release or delivery needs your own approval at every level.",
    "测试非法回环": "Try an illegal loop",
    "⛔ 环路校验拦截：检测到「G1-G3 门禁 → 总管规划」形成循环依赖，拒绝保存模板！": "⛔ Loop found: Gates G1-G3 → Plan depends on itself. The template was not saved.",
    "DAG 保存校验生效：已拦截非法依赖环路": "Blocked: the workflow contains a dependency loop",
    "MCP 生态": "MCP",
    "MCP 插件真伪核验与隔离安装": "MCP plugins, verified and isolated",
    "自动安装前先核对包是否声明为 MCP 服务，非 MCP 包坚决不装也不私自替换发布者；独立装入": "Each package is checked for an MCP entry before installing. Anything else is refused, never swapped. Installs go into",
    "，不污染全局环境。": ", never your global setup.",
    "✓ 已验证 MCP 服务声明 · 隔离安装就绪": "✓ Verified as an MCP server · ready to install",
    "✓ 已验证 MCP 服务声明 · 独立隔离安装就绪": "✓ Verified as an MCP server · ready to install",
    "安装目录：data/mcp-packages/server-git · 工具参数调用前须显式确认。": "Folder: data/mcp-packages/server-git · arguments need your confirmation before each call.",
    "安装至 data/mcp-packages/server-git（独立 .npm-cache），绝不修改全局依赖；调用工具前逐次确认参数。": "Installs to data/mcp-packages/server-git with its own .npm-cache. Global packages stay untouched, and arguments are confirmed per call.",
    "⛔ 非 MCP 服务包 · 已拒绝安装": "⛔ Not an MCP server · refused",
    "检测到 random-cli-helper 未声明 MCP 入口，程序绝不私自替换其他发布者，仅列出名称相近的正规 MCP 包供你挑选。": "random-cli-helper declares no MCP entry. It won't be swapped for another publisher's package; similar MCP packages are listed for you to choose.",
    "✓ Streamable HTTP 会话联通 · 发现 8 个工具": "✓ Streamable HTTP connected · 8 tools found",
    "仅支持 HTTPS 与本机回环地址，Bearer 凭据在 jobs.mcp.json 中仅保存环境变量名，不落盘明文密钥。": "HTTPS and loopback addresses only. jobs.mcp.json keeps the name of the Bearer variable, never the secret.",
    "断点续跑": "Resume",
    "真实步骤折算进度 & 一键「接着做」": "Real progress & one-click Resume",
    "按 Agent 实际回报的": "Progress comes from the",
    "【步骤 k/n】": "[Step k/n]",
    "折算进度，绝不按时间虚估；中断后携带未完成步骤的": "lines agents report, never from elapsed time. After an interruption, work resumes with the",
    "无缝续跑，已完成步骤绝不重做。": "of the unfinished step. Finished steps are never redone.",
    "S1 规划": "S1 Plan",
    "S2 编码": "S2 Code",
    "S3 测试 (进行中)": "S3 Test (running)",
    "S3 测试 ✓": "S3 Test ✓",
    "S3 已中断 (Trace 已留存)": "S3 stopped (trace kept)",
    "S4 复审": "S4 Review",
    "S4 独立复审 (进行中)": "S4 Review (running)",
    "模拟意外中断": "Simulate a crash",
    "接着做（保留 S1-S2）": "Resume (keep S1-S2)",
    "进行中：实时流经 /api/jobs/<id>/live 推送，不膨胀数据库。": "Running: live updates come from /api/jobs/<id>/live without bloating the database.",
    "意外中断：已保存 S3 最近的操作记录（trace），S1–S2 成果原封不动。": "Interrupted: the latest S3 trace is saved, and S1–S2 are intact.",
    "已「接着做」：跳过已完成的 S1–S2，接续 S3 的 trace 跑完并进入 S4 独立复审（结束前最高 99%）。": "Resumed: skipped S1–S2, finished S3 from its trace and moved on to S4 (99% at most until it ends).",
    "断点续跑成功：直接沿用 S1–S2，绝不浪费 Token 重跑！": "Resumed. S1–S2 were reused, with no tokens spent on rerunning them",
    "本地利器": "Local tools",
    "ConPTY 终端 · 网络体检 · GitHub 只读": "Terminal · network check · GitHub search",
    "内置 Windows ConPTY 终端、仅在配置后发起的 HTTPS 出口 IPv4 体检，以及按轮次手动授权的 GitHub 公开只读检索。": "A built-in Windows ConPTY terminal, an outbound IPv4 check that runs only once configured, and read-only search of public GitHub that you allow per message.",
    "ConPTY 终端": "ConPTY terminal",
    "网络体检": "Network check",
    "GitHub 只读": "GitHub search",
    "[HTTPS 出口体检] jobs.network.json 已配置预期 IPv4": "[Network check] expected IPv4 set in jobs.network.json",
    "出口连通正常 · 仅给建议，不修改系统代理或拦截 Claude": "Connection OK · advice only, no proxy changes and nothing blocked",
    "[GitHub 只读检索] 本轮已单独勾选授权（默认关闭不沿用）": "[GitHub search] allowed for this message (off by default, never carried over)",
    "仅返回公开来源与短摘录 · 外部数据不作指令 · 无仓库写权限": "Public sources and short excerpts only · never treated as instructions · no write access",
    "桌面操控 · Win32 原生": "Desktop · native Win32",
    "Windows 本机电脑控制 · 看屏、切窗、键鼠与剪贴板": "Control Windows: screen, windows, mouse, keyboard, clipboard",
    "基于纯 Python 标准库与 Win32 原生接口构建（零第三方依赖），在「允许执行」及以上档位下赋予内置框架中的所有模型（Grok、Kimi、Qwen、GLM、Gemini、Claude、Ollama 等）直接操控电脑的能力——只读与沙箱模式严禁调用，系统高危程序与敏感热键自动拦截。":
      "Built on the Python standard library and native Win32 calls, with no third-party packages. From Can execute up, every model in the built-in framework (Grok, Kimi, Qwen, GLM, Gemini, Claude, Ollama and more) can operate the computer. It is disabled in read-only and sandbox modes, and dangerous programs and hotkeys are blocked.",
    "窗口枚举": "List windows",
    "无依赖 PNG 截屏": "PNG screenshots",
    "边界校验键鼠": "Bounds-checked input",
    "Unicode 输入/热键": "Unicode & hotkeys",
    "剪贴板读写": "Clipboard",
    "受审应用启动": "Reviewed app launch",
    "枚举窗口": "List windows",
    "原生 PNG 截屏": "Screenshot",
    "键鼠与切窗": "Mouse, keys, focus",
    "高危护栏拦截": "Guardrail",
    "✓ desktop_list_windows() · 枚举到 6 个可见桌面窗口": "✓ desktop_list_windows() · 6 visible windows found",
    "[{\"hwnd\": 196842, \"title\": \"Meta-Agent 本地调度台\", \"width\": 1280, \"height\": 800, \"active\": true}, …]": "[{\"hwnd\": 196842, \"title\": \"Meta-Agent\", \"width\": 1280, \"height\": 800, \"active\": true}, …]",
    "✓ desktop_screenshot() · 纯标准库 Win32 GDI + PNG 编码保存": "✓ desktop_screenshot() · Win32 GDI and PNG, standard library only",
    "{\"path\": \".meta_screenshot.png\", \"width\": 1920, \"height\": 1080, \"bytes\": 412860} · 零第三方依赖，可供视觉模型直接审阅。": "{\"path\": \".meta_screenshot.png\", \"width\": 1920, \"height\": 1080, \"bytes\": 412860} · no third-party packages, ready for a vision model to review.",
    "自动校验多屏虚拟坐标边界后执行点击，支持中文/Unicode 直接注入与 ctrl+s / alt+tab 等安全快捷键。": "Clicks only after checking multi-monitor bounds. Types any Unicode text and safe shortcuts such as ctrl+s and alt+tab.",
    "⛔ 安全护栏生效 · 拦截 regedit.exe / ctrl+alt+del / 只读越权": "⛔ Blocked: regedit.exe / ctrl+alt+del / writes in read-only",
    "只读与模块沙箱模式彻底禁用桌面操控工具；非最高权限下拦截 regedit、diskpart、cmd、越界路径与系统敏感热键。": "Desktop control is off in read-only and module sandbox modes. Below Full access, regedit, diskpart, cmd, out-of-bounds paths and sensitive hotkeys are blocked.",

    // Get started
    "Windows 原生桌面端 · Python 标准库 + WebView2 · 可离线回归验证": "Native Windows app · Python standard library + WebView2 · tests run offline",
    "把指挥台装进你的电脑。": "Put the control room on your PC.",
    "零云端代理、不锁定厂商：开箱直连 Codex、Claude、Antigravity 与 DeepSeek，更支持按统一接口融入市面上任意云端、开源与本地大模型。": "No cloud proxy, no lock-in. Codex, Claude, Antigravity and DeepSeek work out of the box, and one interface takes any other cloud, open-source or local model.",
    "选择启动方式": "Choose how to start",
    "独立版 MetaAgent.exe": "Standalone app",
    "源码运行 / 二次开发": "Run from source",
    "自定义 CLI 与验证": "Custom CLIs & tests",
    "仅绑定": "Binds only to",
    "回环": "",
    "复用官方 CLI 原生认证": "Reuses your CLI logins",
    "增量备份一键撤回": "Backups with one-click undo",
    "支持 MCP HTTP / STDIO": "MCP over HTTP / STDIO",
    "问题反馈": "Contact & Feedback:",
    "联系邮箱：MetaAgent@163.com": "Email: MetaAgent@163.com",
    "Meta-Agent 本地多智能体调度台": "Meta-Agent, local multi-agent workbench",
    "星穹 / 黑客 / 多巴胺三套主题": "Optical / Hacker / Dopamine themes",
    "模型标识源自 LobeHub Icons (MIT)": "Model icons by LobeHub Icons (MIT)",
    "© 2026 jiangtaolee。保留所有权利。未经书面许可，不得复制、修改或再发布本网站及 Meta-Agent 的内容与代码。":
      "© 2026 jiangtaolee. All rights reserved. The content and code of this website and Meta-Agent may not be copied, modified or redistributed without written permission.",
    "第三方产品名称、标识与商标归各自所有者所有，仅用于说明兼容的模型与工具，不代表存在合作、赞助或背书关系。":
      "Third-party product names, logos and trademarks belong to their respective owners. They are shown only to identify compatible models and tools, and imply no partnership, sponsorship or endorsement.",
    "一键下载安装：Windows 原生桌面版（v0.7.3 · 私有反馈弹幕版）": "Download for Windows (v0.7.3 · Private Feedback Edition)",
    "全面对标 Claude Code & Antigravity：新增注册用户专属「Feedback 私有 1 对 1 弹幕反馈」与开发者回复台（含公开邮箱反馈 MetaAgent@163.com）、Antigravity 同款「内置浏览器」实时交互侧栏、9 模块「Agent 能力中心」、前后台双模 Windows 电脑操控、全对话界面 Context 精准统计、顶部路径面包屑一键回退及「多巴胺糖果 / 霓虹」双主题，默认仅监听 http://127.0.0.1:8765。":
      "Built to stand alongside Claude Code and Antigravity. New in v0.7.3: private 1-on-1 danmaku Feedback & Developer Reply Console for registered users (plus public email support at MetaAgent@163.com), Antigravity-style Built-in Browser interactive side pane, 9-module Agent Hub, dual-mode foreground/background Windows computer control, full-conversation Context inspector, clickable breadcrumb navigation, and Dopamine Candy & Neon themes. Listens only on http://127.0.0.1:8765 by default.",
    "下载安装向导 Setup.exe（推荐）": "Get Setup.exe (recommended)",
    "下载免安装版 MetaAgent.exe": "Get portable MetaAgent.exe",
    "查看云端 Release 说明": "Release notes",
    "复制命令": "Copy",
    "可选路径安装器 Setup.exe": "Setup.exe installs where you choose",
    "内置官方棱镜 M Logo 星空向导，仅嵌入新版 EXE 与说明并创建空 data/，不覆盖已有文件或数据": "It contains only the new EXE and a guide, creates an empty data/ folder and never overwrites existing files",
    "优雅退出与数据隔离": "Your data stays separate",
    "保留在项目目录自动沿用 data/jobs.sqlite3；复制到任意位置则自动存入 %LOCALAPPDATA%/MetaAgent": "In the project folder it keeps using data/jobs.sqlite3; anywhere else it stores data in %LOCALAPPDATA%/MetaAgent",
    "源码运行与二次打包：零第三方框架膨胀": "Run or rebuild from source, no framework bloat",
    "直接双击 launch.cmd 或通过 Python 标准库模块启动；若本地未安装 build/desktop-deps 中的 pywebview，将平滑回退为 Edge 应用窗口。": "Double-click launch.cmd or start the Python module. Without pywebview in build/desktop-deps, it falls back to an Edge app window.",
    "一键构建独立 EXE": "Build the EXE in one step",
    "在装有 PyInstaller 的环境中运行 build-exe.cmd，自动准备 pywebview 与 pythonnet 依赖": "With PyInstaller installed, run build-exe.cmd; it prepares pywebview and pythonnet for you",
    "ConPTY 项目终端": "ConPTY project terminal",
    "项目内集成 pywinpty 与 xterm.js，开箱即用 Windows 原生终端体验": "pywinpty and xterm.js are included for a native Windows terminal",
    "接入任意模型 CLI / 开放扩展 & 离线回归验证": "Connect any model CLI and test offline",
    "启动时自动探测内置旗舰 CLI 与本机工具路径，也可显式指定外部 CLI 位置或接入开放生态模型与 MCP 服务，并通过离线单测套件验证调度与护栏行为。": "Flagship CLIs and local tools are detected at startup. You can also point to a CLI yourself, add open models and MCP servers, and verify scheduling and guardrails with the offline test suite.",
    "全模型自由扩展": "Add any model",
    "复用各官方 CLI 登录态，并支持通过统一适配器与 MCP 接入市面上新模型与 Ollama 本地模型": "Reuses official CLI logins, with one adapter and MCP for new models and local Ollama models",
    "可离线回归测试": "Tests run offline",
    "tests/ 下覆盖调度、权限、返工、沙箱、MCP、进度与无人值守等全套离线回归测试": "tests/ covers scheduling, permissions, rework, sandboxing, MCP, progress and unattended runs"
  };

  // Text that app.js assembles from parts
  const PATTERNS = [
    [/^已切换美学皮肤：(.+)$/, (a) => `Theme: ${a}`],
    [/^\[自动换模已记入 repairs\] (.+) 额度耗尽进入 10 分钟冷却 → (.+) 携 trace 无缝接棒$/, (a, b) => `${a} is out of quota and cools down for 10 minutes → ${b} takes over with its trace`],
    [/^已复制到剪贴板：(.+)$/, (a) => `Copied: ${a}`],
    [/^命令已就绪：(.+)$/, (a) => `Command ready: ${a}`],
    [/^(.+) → (.+)$/, (a, b) => `${a} → ${b}`]
  ];

  const CHINESE = /[　-〿一-鿿＀-￯]/;
  const ATTRIBUTES = ["title", "aria-label", "alt", "content"];
  const KEY = "meta_agent_promo_lang";
  const squash = (s) => s.replace(/\s+/g, " ").trim();
  const root = document.documentElement;
  const sources = new WeakMap();

  function toEnglish(text) {
    const key = squash(text);
    if (Object.hasOwn(EN, key)) return EN[key];
    for (const [re, build] of PATTERNS) {
      const m = key.match(re);
      if (m) return build(...m.slice(1).map((part) => EN[part] ?? part));
    }
    return null;
  }

  // Remembers the Chinese original of every value, so switching back is exact
  function render(owner, slot, value, write) {
    let slots = sources.get(owner);
    const known = slots?.[slot];
    const source = known && known.shown === value ? known.source : value;
    if (!CHINESE.test(source)) return;
    let shown = source;
    if (lang === "en") {
      const english = toEnglish(source);
      if (english !== null) shown = source.match(/^\s*/)[0] + english + source.match(/\s*$/)[0];
    }
    if (!slots) sources.set(owner, (slots = {}));
    slots[slot] = { source, shown };
    if (shown !== value) write(shown);
  }

  function translate(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement?.closest("script, style, [translate=no]")) return;
      render(node, "text", node.nodeValue, (v) => { node.nodeValue = v; });
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches("[translate=no]")) return;
    for (const name of ATTRIBUTES) {
      if (node.hasAttribute(name)) render(node, name, node.getAttribute(name), (v) => node.setAttribute(name, v));
    }
    node.childNodes.forEach(translate);
  }

  function initialLanguage() {
    const asked = new URLSearchParams(location.search).get("lang");
    if (asked === "en" || asked === "zh") return asked;
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "en" || saved === "zh") return saved;
    } catch (_) {
      // Storage can be blocked; fall through to the browser language
    }
    return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  let lang = initialLanguage();
  root.lang = lang === "en" ? "en" : "zh-CN";

  // Runs before paint, for parsed markup and for everything app.js renders later
  new MutationObserver((records) => {
    for (const record of records) record.addedNodes.forEach(translate);
  }).observe(root, { childList: true, subtree: true });

  function setLanguage(next) {
    lang = next;
    root.lang = lang === "en" ? "en" : "zh-CN";
    translate(root);
    paintButton();
  }

  let button = null;

  function paintButton() {
    button.textContent = lang === "en" ? "中文" : "EN";
    button.title = lang === "en" ? "切换到中文" : "Switch to English";
    button.setAttribute("aria-label", button.title);
    button.lang = lang === "en" ? "zh-CN" : "en";
  }

  document.addEventListener("DOMContentLoaded", () => {
    button = document.getElementById("lang-btn");
    setLanguage(lang);
    button.addEventListener("click", () => {
      const next = lang === "en" ? "zh" : "en";
      try {
        localStorage.setItem(KEY, next);
      } catch (_) {
        // The choice still applies to this visit
      }
      // Keeps the address shareable in the language being read
      const url = new URL(location.href);
      url.searchParams.set("lang", next);
      history.replaceState(null, "", url);
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!document.startViewTransition || still) {
        setLanguage(next);
        return;
      }
      document.startViewTransition(() => setLanguage(next)).ready.then(() => {
        root.animate({ opacity: [0, 1] }, { duration: 320, easing: "ease", pseudoElement: "::view-transition-new(root)" });
      }).catch(() => {});
    });
  });
})();
