import type {
  Project,
  ProjectCategory,
  ProjectFeature,
  ProjectListItem,
} from "@/types/content";
import {
  getSignalHuntAdminUrl,
  getSignalHuntUrl,
  getStdmUrl,
} from "@/lib/site";

export const projectCategories: Array<"全部" | ProjectCategory> = [
  "全部",
  "AI 与计算机视觉",
  "具身智能与机器人",
  "AIoT 与自动化",
  "Web 与产品开发",
  "量化与系统工程",
  "交互与视觉设计",
];

const signalHuntReview = {
  title: "看抽奖中断后如何恢复",
  href: "/blog/signal-hunt-commit-before-animation",
  description:
    "从一次被打断的抽奖，看结果、会话和库存如何一起保存，以及恢复时要核对哪些断言。",
};

const okxReview = {
  title: "模拟盘订单超时后，如何避免重复提交",
  href: "/blog/okx-unknown-order-freeze",
  description:
    "从提交超时开始，跟踪原订单号的查询、冻结新单的条件和恢复后的对账流程。",
};

export const jobEvidence = [
  { role: "测试开发", title: okxReview.title, href: okxReview.href },
  {
    role: "产品经理",
    title: "成绩同步失败时，读者还能核对什么",
    href: "/projects/stdm#approach",
  },
];

export const projects: Project[] = [
  {
    slug: "snn-community-website",
    title: "SNN AI 工作台与交互实验室",
    subtitle: "连接流式对话、Agent 文件工作区与强化学习教学实验",
    description:
      "集成流式对话、Agent 文件工作区与 PPO 火箭回收实验的 AI 应用，采用独立 AI 服务和网关，支持会话恢复与受限文档编辑。",
    category: "AI 与计算机视觉",
    tags: ["AI Agent", "全栈开发", "强化学习可视化"],
    technologies: [
      "React",
      "TypeScript",
      "Vinext",
      "Cloudflare Workers",
      "Node.js",
      "Playwright",
    ],
    status: "mvp",
    featured: {
      homeOrder: 4,
      summary:
        "我负责网页搭建，梳理社团介绍、AI 工作台和实验页面之间的导航，并完成桌面与手机端的响应式布局。",
    },
    evidenceReady: true,
    gallery: ["/images/projects/snn-ai.jpg"],
    galleryCaptions: [
      "2026-10-26 公开页面截图：AI 工作台在模型服务未连接时显示 Offline 状态。",
    ],
    evidenceLinks: [
      {
        title: "网页实现与运行说明",
        description:
          "查看对话界面、文件工作区和响应式页面的源码与启动说明。模型与 Agent 服务需独立配置。",
        href: "https://github.com/PtPPPPP/snn",
      },
    ],
    year: "时间待补充",
    github: "https://github.com/PtPPPPP/snn",
    demo: "https://snnai.cn/ai",
    background:
      "SNN 从学生科技社团的公开入口扩展为 AI 工作台与交互实验室，将社团项目、AI 对话、文件处理和强化学习教学集中呈现。",
    problem:
      "如何把模型与 Agent 能力接入可用的网页产品，处理流式响应、会话恢复和文件权限，同时让强化学习的推理与训练过程可以交互观察。",
    features: [
      "流式回答、停止生成、历史记录与会话恢复",
      "按服务能力开放深度思考、联网搜索和 Agent 模式",
      "文件上传、预览、下载与受限编辑工作区",
      "DOCX 段内文字修改与 XLSX 已有数据单元格更新",
      "Markdown、代码块与 KaTeX 数学公式渲染",
      "浏览器端 PPO 火箭回收、推理观察与训练记录展示",
    ],
    architecture: [
      "React 与 TypeScript 构建界面，采用 Next.js 路由约定与 Vinext / Vite 构建",
      "Cloudflare Workers 与静态资源托管网站，AI Node 与网关独立部署",
      "SNN API 封装模型与 Agent 能力，DeepSeek Harness 提供底层 Agent 运行时",
      "文件工具按文档类型与权限限制操作，前端不直接连接内部运行时",
      "火箭实验在浏览器中运行公开 PPO 权重与物理计算，训练页读取真实训练记录",
    ],
    responsibilities: [
      "负责 SNN 网页搭建，将社团介绍、AI 工作台与交互实验组织为可访问的页面",
      "完成页面布局、导航与响应式前端呈现",
      "个人贡献范围为网页搭建；下述模型、Agent 和 PPO 能力属于项目整体架构",
    ],
    highlights: [
      "界面依据后端能力状态启用功能，避免把静态示例当作实时服务结果",
      "Agent 文件工作区串联预览、检查与修改，公开接口不开放任意 Shell 执行",
      "用交互实验展示模型输入、神经元计算与油门输出，并区分真实 PPO 记录与简化教学实验",
    ],
    challenges: [
      {
        problem:
          "网站、模型服务和 Agent 运行时独立运行，前端需要准确反映可用能力。",
        solution:
          "通过独立 API 与网关隔离服务边界，按接口返回的能力状态开放功能，模型凭据保留在服务端。",
      },
    ],
    nextSteps: [
      "补充模型服务连接后的完整交互演示",
      "持续检查桌面与移动端核心操作路径",
    ],
    limitations: [
      "AI 与 Agent 能力依赖独立服务配置，网站可访问不代表模型服务已就绪",
      "文档编辑限于已支持的文本和数据操作，不提供通用 Office 排版编辑",
      "火箭实验用于仿真与教学，不代表真实控制系统或稳定着陆能力",
    ],
  },
  {
    slug: "signal-hunt",
    title: "SIGNAL-HUNT",
    subtitle: "面向线下展会的本地优先抽奖与活动控制系统",
    description:
      "基于 Electron 与 IndexedDB 的现场抽奖系统，通过结果先落库、库存校验与会话恢复保障流程一致性，支持展示屏、管理端和抽奖审计。",
    category: "Web 与产品开发",
    tags: ["桌面应用", "本地优先", "状态恢复"],
    technologies: [
      "Electron",
      "React",
      "TypeScript",
      "Dexie",
      "IndexedDB",
      "Vitest",
    ],
    status: "mvp",
    featured: {
      homeOrder: 1,
      summary:
        "展会抽奖时，即使有人在动画中途刷新，恢复后仍会显示同一奖品，库存只扣一次。我把结果保存和动画播放拆开，用重复点击和中断恢复的测试用例核对抽奖记录与库存。",
      lead: { subtitle: "线下活动抽奖系统", article: signalHuntReview },
    },
    evidenceReady: true,
    gallery: ["/images/projects/signal-hunt.jpg"],
    galleryCaptions: [
      "2026-10-26 公开管理端截图：无活动时的概览、库存与配置告警，不包含真实参与者记录。",
    ],
    evidenceLinks: [
      signalHuntReview,
      {
        title: "抽奖规则与验证入口",
        description:
          "仓库说明结果先落库、会话恢复和库存规则，并提供单元、端到端及压力测试命令。",
        href: "https://github.com/PtPPPPP/SIGNAL-HUNT#数据与抽奖规则",
      },
    ],
    year: "时间待补充",
    github: "https://github.com/PtPPPPP/SIGNAL-HUNT",
    demo: getSignalHuntUrl(),
    admin: getSignalHuntAdminUrl(),
    background:
      "线下展会需要在网络不稳定时继续完成抽奖、库存管理与记录留存。项目将核心数据保存在本机，并为访客展示屏与管理员控制端提供独立界面。",
    problem:
      "如何避免动画播放期间刷新或退出造成重复抽奖、重复扣减库存，并让管理员能够恢复流程、核查记录和备份活动数据。",
    features: [
      "访客展示屏与管理员控制端",
      "活动、奖品库存、有效权重和发奖节奏管理",
      "抽奖结果先提交，再播放展示动画",
      "未完成会话恢复，避免重复抽奖与库存扣减",
      "SHA-256 抽奖审计链与 JSON 校验报告导出",
      "本地备份、恢复和数据诊断",
      "Windows 安装包与免安装压缩包构建",
    ],
    architecture: [
      "Electron 主进程管理窗口与应用生命周期",
      "React 与 TypeScript 实现展示屏、管理端和诊断页面",
      "领域层集中处理抽奖、库存校验和会话恢复规则",
      "Dexie 与 IndexedDB 保存活动、奖品、会话和抽奖记录，并管理数据迁移",
    ],
    responsibilities: [
      "多端信息架构与交互设计",
      "Electron 多窗口应用实现",
      "状态恢复与异常流程设计",
      "大屏动效和无障碍适配",
    ],
    highlights: [
      "结果持久化与展示动画解耦，异常重启后恢复同一抽奖结果",
      "候选池同时校验奖品启用状态、剩余库存和有效权重",
      "抽奖记录通过哈希链关联，支持导出逐条校验结论",
    ],
    challenges: [
      {
        problem: "应用可能在抽奖动画期间关闭，重新抽取会导致结果和库存不一致。",
        solution:
          "先提交结果与抽奖会话，再启动动画；重新打开时恢复已提交的会话，避免第二次抽奖。",
      },
    ],
    nextSteps: [
      "补充中断与恢复的连续操作录屏",
      "整理库存边界与重复操作测试案例",
    ],
    limitations: [
      "在线体验版：抽奖数据保存在访问者浏览器本地，不同设备数据不互通",
      "跨设备同步与云端活动管理需要后续服务端支持",
    ],
  },
  {
    slug: "okx",
    title: "OKX 量化研究与回测系统",
    subtitle: "围绕可复现回测、安全边界与故障恢复构建 Python 工程基线",
    description:
      "以 Python 构建回测、只读行情观察和受控模拟盘流程，覆盖手续费与滑点、策略契约、风控、SQLite 状态恢复及研究快照。",
    category: "量化与系统工程",
    tags: ["量化研究", "回测引擎", "故障恢复"],
    technologies: [
      "Python",
      "SQLite",
      "Pydantic",
      "WebSocket",
      "Pytest",
      "Mypy",
    ],
    status: "mvp",
    featured: {
      homeOrder: 2,
      summary:
        "模拟盘订单超时后，我让系统只按原订单号查询，并在结果未确认时暂停新单，避免重复提交。",
    },
    evidenceReady: false,
    year: "时间待补充",
    github: "https://github.com/PtPPPPP/OKX",
    demo: null,
    background:
      "量化研究需要可追溯的数据、明确的成交模型和可恢复的运行状态。项目以离线回测和模拟环境为边界，建立从策略研究到受控验证的工程流程。",
    problem:
      "如何让回测考虑真实执行约束、让实验可复现，并在请求超时或进程中断后避免盲目重试与重复提交。",
    features: [
      "CSV 与公共历史 K 线驱动的回测与报告输出",
      "手续费、滑点、成交量约束和部分成交建模",
      "配置驱动的策略注册、参数校验与版本化策略契约",
      "确定性 Shadow Replay 与只读连续行情观察",
      "受控 Demo SPOT/cash 限价单验证流程",
      "SQLite 迁移、备份校验、运行状态查询与故障恢复",
      "源码、参数、依赖与数据冻结的独立研究快照",
    ],
    architecture: [
      "TradingEngine 依赖领域接口，由 bootstrap 组装行情、数据库和 Broker",
      "行情经策略、仓位计算与风险检查形成订单提案，再进入 Broker 边界",
      "订单事件更新组合与 SQLite 状态，持久化信息用于对账和恢复",
      "研究、回测与只读运行共享版本化策略契约和状态恢复规则",
      "Ruff、Mypy strict、Pytest 与安全 smoke 配合 Windows / Ubuntu CI 配置",
    ],
    responsibilities: [
      "独立负责项目整体设计与实现，包括研究流程、回测引擎和受控模拟盘边界",
      "负责策略、风控、SQLite 状态持久化与故障恢复模块",
      "负责自动化测试、类型与静态检查，以及复现和验收文档整理",
    ],
    evidenceLinks: [
      okxReview,
      {
        title: "订单状态机与幂等",
        description:
          "说明订单状态与终态约束、网络超时后只按 clOrdId 只读查询而不重复提交、unknown 订单冻结新增下单，以及进程重启后的订单恢复流程。",
        href: "https://github.com/PtPPPPP/OKX/blob/main/docs/order-state-machine.md",
      },
      {
        title: "模拟盘对账与恢复",
        description:
          "说明 healthy、degraded、blocked、unknown 四种对账状态与启动对账顺序；只有 healthy 状态允许进入模拟盘下单链，私有推送需经 REST 对账确认。",
        href: "https://github.com/PtPPPPP/OKX/blob/main/docs/reconciliation.md",
      },
    ],
    highlights: [
      "收盘生成限价，下一根 K 线起撮合，显式建模未成交与部分成交",
      "订单未知状态保持冻结，通过订单标识只读查询恢复，避免盲目重发",
      "冻结研究输入与实现版本，区分历史样本外验证与冻结后的前向观察",
    ],
    challenges: [
      {
        problem:
          "请求超时后无法直接判断订单是否已被接受，重发可能造成重复提交。",
        solution:
          "在受控模拟盘流程中使用一次性授权与提交围栏；出现未知结果后按 ordId / clOrdId 只读查询，确认前保持冻结。",
      },
      {
        problem: "策略、数据和参数持续变化会使历史实验难以复现。",
        solution:
          "使用研究快照冻结源码、参数、锁定依赖与数据，并记录样本外验证的时间边界。",
      },
    ],
    nextSteps: [
      "将离线故障恢复流程整理为短演示",
      "补充不同运行环境下的恢复验证",
    ],
    limitations: [
      "仅用于工程研究、离线回测与受控 OKX 模拟盘验证，不支持实盘交易",
      "历史回测、只读观察与模拟盘验证分别记录，不构成收益或实盘可用性证明",
      "当前没有公开在线演示，运行与复现说明见源码仓库",
    ],
  },
  {
    slug: "yunxun",
    title: "云寻智慧农业 AI 工作台",
    subtitle: "面向农业问答、田间诊断和每日农活安排的本地工作台",
    description:
      "面向农业场景的前后端分离工作台，提供农业问答、田间图片初步诊断、每日农活计划和本地会话管理。",
    category: "AI 与计算机视觉",
    tags: ["智慧农业", "AI 应用", "计算机视觉"],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "FastAPI",
      "Python",
      "SQLite",
    ],
    status: "mvp",
    featured: false,
    evidenceReady: false,
    year: "时间待补充",
    github: "https://github.com/PtPPPPP/yunxun",
    demo: null,
    background:
      "农业生产中的咨询、田间问题初步判断和日常农活安排常常分散在不同沟通工具中。云寻将这些需求收敛到一个可在本地或内网使用的工作台中。",
    problem:
      "如何在不依赖公网 SaaS 的前提下，让小团队、合作社或农场能完成农业问答、图片初步诊断和每日农活安排，并保留清晰的数据与安全边界。",
    features: [
      "农业场景智能问答",
      "田间图片初步诊断",
      "每日农活计划",
      "注册、登录与访客使用",
      "会话管理、搜索、置顶与导出",
      "SQLite 本地数据持久化",
      "未配置系统模型时可使用本地演示回复",
    ],
    architecture: [
      "React 与 Vite 负责工作台界面和本地交互",
      "FastAPI 提供认证、会话、消息、诊断和农活计划接口",
      "SQLite 保存用户、会话、消息和审计数据",
      "系统模型配置只在服务端环境变量中管理",
    ],
    responsibilities: [
      "农业工作台的产品流程与前后端实现",
      "认证、会话和消息数据模型设计",
      "图片初步诊断与农活计划能力接入",
      "本地/内网部署、备份和发布流程整理",
    ],
    highlights: [
      "把问答、初步诊断和农活安排整合到同一工作流",
      "用户不能保存个人模型密钥，模型配置统一由服务端管理",
      "系统模型未配置时仍可通过演示回复验证完整使用流程",
    ],
    challenges: [
      {
        problem:
          "本地或内网试用既要保留完整的对话与诊断流程，也要避免把模型密钥和用户数据管理交给浏览器。",
        solution:
          "将模型配置、超时和重试统一放在 FastAPI 服务端处理；前端只调用业务接口，用户数据由 SQLite 在本机持久化。",
      },
    ],
    nextSteps: ["补充实际使用截图", "补充项目时间", "验证真实内网试用场景"],
    limitations: [
      "当前为 SQLite 单机/内网 MVP，不包含公网 SaaS、多租户、计费或管理员后台",
      "田间图片诊断结果仅用于初步辅助判断，不替代专业农业技术人员的现场评估",
    ],
  },
  {
    slug: "aiot-greenhouse",
    title: "AIoT 智慧温室种植系统原型",
    subtitle: "从环境数据到设备控制的答辩演示 MVP",
    description:
      "围绕温室种植场景构建的本地优先控制与演示系统，覆盖监测、控制、报警、快照和多种运行模式。",
    category: "AIoT 与自动化",
    tags: ["AIoT", "工业自动化", "智慧农业"],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Vitest",
      "Playwright",
      "Dexie",
      "Canvas",
    ],
    status: "mvp",
    featured: false,
    evidenceReady: false,
    year: "时间待补充",
    github: "https://github.com/PtPPPPP/AIoT-",
    demo: null,
    background:
      "温室种植需要把环境状态、设备动作和异常信息放进同一套操作流程。这个项目以答辩演示为边界，重点验证一套可理解、可操作、可扩展的前端原型。",
    problem:
      "在没有接入真实工业现场和设备的前提下，如何清楚展示监测、控制与异常处理之间的关系，并为后续外部设备集成保留明确边界。",
    features: [
      "环境数据监测与趋势展示",
      "自动和手动设备控制",
      "报警中心与设备管理",
      "AI 识别结果展示",
      "快照导入、导出与 CSV 数据导出",
      "答辩演示模式",
      "simulation、external、playback 三种运行类型",
    ],
    architecture: [
      "界面层：监控看板、控制面板、报警与设备管理",
      "领域层：统一处理设备状态、报警规则与运行模式",
      "数据层：Dexie 保存本地数据与快照",
      "适配层：为工业网关和外部设备预留接口",
    ],
    responsibilities: [
      "产品流程与信息架构",
      "前端界面与交互实现",
      "本地数据模型与运行模式设计",
      "自动化测试与答辩演示流程",
    ],
    highlights: [
      "把演示数据、回放数据和外部数据接入收敛到统一运行模型",
      "在不依赖真实设备的情况下完整展示关键操作闭环",
    ],
    challenges: [
      {
        problem:
          "演示数据与未来真实数据的来源不同，容易让业务组件出现大量条件判断。",
        solution:
          "通过统一运行类型和数据接口隔离数据来源，让界面只消费标准化状态。",
      },
    ],
    nextSteps: [
      "补充真实项目截图",
      "验证工业网关适配层",
      "补充现场设备接入测试",
    ],
    limitations: [
      "当前以模拟数据和接口预留为主",
      "尚未声明完成真实工业现场部署",
    ],
  },
  {
    slug: "embodied-training-platform",
    title: "Embodied Training Platform",
    subtitle: "把指令、规划与执行放进二维机器人教学仿真",
    description:
      "围绕二维机器人仿真建立任务教学流程，串联指令解析、避障路径规划、目标抓取与前后端状态同步。",
    category: "具身智能与机器人",
    tags: ["具身智能", "机器人教学", "全栈开发"],
    technologies: ["React", "TypeScript", "FastAPI", "Python"],
    status: "pending-details",
    featured: false,
    evidenceReady: false,
    year: "时间待补充",
    github: "https://github.com/PtPPPPP/embodied-training-platform",
    demo: null,
    background:
      "具身智能学习常常从抽象概念开始。这个个人教学项目尝试通过可观察的二维仿真，把任务理解、路径规划和动作执行连接成一条完整链路。",
    problem:
      "如何用有限的二维场景解释机器人从接收规则化自然语言指令，到规划路径并完成目标抓取的过程。",
    features: [
      "二维机器人仿真",
      "BFS 避障路径规划",
      "目标抓取",
      "任务状态机",
      "自动任务执行",
      "前后端状态同步",
      "规则化自然语言指令解析",
    ],
    architecture: [
      "React 负责场景渲染、指令输入与执行状态可视化",
      "FastAPI 负责指令解析、任务状态与规划服务",
      "BFS 在离散地图中生成避障路径",
      "任务状态机协调移动、到达、抓取和完成状态",
    ],
    responsibilities: [
      "教学场景与任务流程设计",
      "React 仿真界面实现",
      "FastAPI 服务与状态同步",
      "BFS 规划和规则化指令解析",
    ],
    highlights: [
      "把抽象的任务执行过程转换为可观察状态",
      "前后端共同维护清晰的任务边界",
    ],
    challenges: [
      {
        problem: "路径规划结果、动画进度和后端任务状态需要保持一致。",
        solution: "用任务状态机定义合法转换，并让动画只呈现已经确认的状态。",
      },
    ],
    nextSteps: [
      "补充项目截图",
      "扩展地图与任务类型",
      "评估更开放的指令解析方式",
    ],
    limitations: ["这是二维教学仿真项目，不是真实机器人控制平台"],
  },
  {
    slug: "stdm",
    title: "Diamond Track Atlas",
    subtitle: "钻石联赛田径数据的可溯源交互图鉴",
    description:
      "聚合运动员档案、项目科普与比赛记录的田径图鉴网站，每条成绩都附带原始来源链接与人工核验状态。",
    category: "Web 与产品开发",
    tags: ["数据可视化", "信息导航", "前端产品"],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    status: "mvp",
    featured: {
      homeOrder: 3,
      summary:
        "我在成绩同步失败时保留上次记录，并把来源、更新时间和人工核验状态放在成绩旁，方便读者核对。",
    },
    evidenceReady: true,
    gallery: ["/images/projects/stdm.jpg"],
    galleryCaptions: [
      "2026-10-26 公开页面截图：田径图鉴入口。页面展示的数据新鲜度与核验标记以原站为准。",
    ],
    evidenceLinks: [
      {
        title: "数据流与人工核验规则",
        description:
          "查看记录来源、核验状态、自动同步失败保留旧数据的处理方式，以及手动导入流程。",
        href: "https://github.com/PtPPPPP/stdm/blob/e3305e6495c3e72044ce75512b364a0597253a44/README.md#-自动同步数据流程",
      },
    ],
    year: "时间待补充",
    github: "https://github.com/PtPPPPP/stdm",
    demo: getStdmUrl(),
    background:
      "田径爱好者常常需要在多个来源之间反复核对成绩与纪录。这个项目把运动员档案、项目科普和最近比赛记录聚合到一个可追溯的界面中，强调数据从哪来、可信度如何。",
    problem:
      "如何让比赛成绩、PB/SB 标记和数据来源在同一页面内清晰可查，并在自动同步失败时保留可人工核验的数据管道。",
    features: [
      "运动员档案与照片回退占位图",
      "项目科普分类介绍",
      "比赛记录来源链接与核验状态",
      "PB / SB 标记展示",
      "自研 SVG 雷达图",
      "运动员多维度对比面板",
      "响应式设计",
      "可选 Express REST API 后端",
    ],
    architecture: [
      "前端只从统一数据层读取已生成的数据文件",
      "最近比赛与 PB / SB 由纯函数从比赛记录计算得出",
      "Node 脚本与 GitHub Actions 负责公开数据同步与校验",
      "可选 Express 后端把数据以 REST 接口暴露给第三方",
    ],
    responsibilities: [
      "信息架构与页面编排",
      "前端界面与自研图表实现",
      "数据同步、校验与核验流程设计",
      "CI 自动更新 PR 工作流",
    ],
    highlights: [
      "每条记录都带原始来源与核验状态，数据可追溯",
      "自动同步失败时不猜测、不覆盖旧数据，只生成审计报告",
    ],
    challenges: [
      {
        problem: "官方页面结构变化或 JS 渲染会让自动解析失败。",
        solution:
          "同步失败时保留上次成绩并记录失败原因。成绩旁显示来源链接、来源更新时间和人工核验状态，读者可以据此判断是否需要回到原始记录核对。",
      },
    ],
    nextSteps: ["完善数据核验覆盖", "评估部署可选 REST 后端"],
    limitations: [
      "非官方数据源，成绩仅用于科普与学习参考",
      "当前静态部署不包含可选的 Express 后端 API",
    ],
  },
  {
    slug: "finding-job",
    title: "Finding Job",
    subtitle: "把岗位信息整理成可检索、可比较的静态导航",
    description:
      "服务求职信息整理与产品验证的静态导航网站，提供公司岗位、筛选排序、技能矩阵和分享入口。",
    category: "Web 与产品开发",
    tags: ["求职工具", "信息导航", "前端产品"],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vitest"],
    status: "mvp",
    featured: false,
    evidenceReady: false,
    year: "时间待补充",
    github: "https://github.com/PtPPPPP/finding_jobs",
    demo: "/finding-jobs/",
    evidenceLinks: [
      {
        title: "查看选岗流程与信息核验的设计取舍",
        description:
          "项目复盘记录了岗位与公司的关联依据、核验时间，以及分享链接恢复哪些筛选条件。",
        href: "https://github.com/PtPPPPP/finding_jobs/blob/2f2f517e3fd96e5ddfc0f8a7b654a8fb8387cc72/docs/case-study.md",
      },
    ],
    background:
      "求职信息往往散落在不同来源，缺少统一字段会增加查找、比较和回顾成本。项目先用静态产品验证信息结构是否有效。",
    problem:
      "如何用统一结构呈现公司、岗位与技能要求，并让筛选结果可以方便地分享。",
    features: [
      "公司与岗位信息展示",
      "筛选与排序",
      "技能矩阵",
      "分享链接",
      "数据完整性检查",
    ],
    architecture: [
      "静态数据层与页面结构分离",
      "筛选条件映射到可分享的页面状态",
    ],
    responsibilities: ["信息架构", "前端产品实现", "数据字段与完整性规则"],
    highlights: ["用字段完整性检查减少信息缺漏"],
    challenges: [
      {
        problem:
          "公司业务和某个岗位方向相关，读者容易把这种关联理解成一个正在招聘的职位。",
        solution:
          "先展示岗位职责和比较维度，再说明公司与方向的关联理由。公司记录附公开来源与核验时间，读者可以到官方招聘页确认机会。",
      },
    ],
    nextSteps: [],
    limitations: [
      "这份静态导航用于比较岗位方向，信息由公开资料整理。具体职位、地点和招聘批次以公司官方页面为准。",
      "投递在公司官方渠道完成，本站不接收简历或代为投递。",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter(
    (project): project is Project & { featured: ProjectFeature } =>
      Boolean(project.featured),
  );
}

export function getHomeFeaturedProjects() {
  return getFeaturedProjects().sort(
    (a, b) => a.featured.homeOrder - b.featured.homeOrder,
  );
}

export function toProjectListItem(project: Project): ProjectListItem {
  return {
    slug: project.slug,
    title: project.title,
    description: project.description,
    category: project.category,
    tags: project.tags,
    technologies: project.technologies,
    status: project.status,
    year: project.year,
    demo: project.demo,
    github: project.github,
  };
}
