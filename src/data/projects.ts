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
  "固件与系统工程",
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

export const jobEvidence: Array<{ role: string; title: string; href: string }> =
  [];

export const projects: Project[] = [
  {
    slug: "snn-community-website",
    title: "SNN 交互式 AI 学习平台",
    subtitle: "从画一条分类线，到和强化学习策略一起挑战火箭回收",
    description:
      "拖动分类线，观察哪些样本分错了。再进入火箭回收仿真，对比手动控制和 PPO 策略的油门变化，回看模型如何做出决定。",
    category: "AI 与计算机视觉",
    tags: ["神经网络", "强化学习可视化", "AI Agent"],
    technologies: [
      "React",
      "TypeScript",
      "Three.js",
      "Vinext",
      "Cloudflare Workers",
      "Node.js",
      "Playwright",
    ],
    status: "mvp",
    featured: {
      homeOrder: 4,
      summary:
        "我负责网页搭建，用课程导航把神经网络笔记、火箭回收挑战和推理回放串起来，并为手机和桌面设计响应式布局。",
    },
    evidenceReady: true,
    gallery: [
      "/images/projects/snn-classifier.jpg",
      "/images/projects/snn-rocket.jpg",
    ],
    galleryCaptions: [
      "2026-12-19 · 神经网络笔记第一课。调整直线角度，观察正确分类的样本数。",
      "2026-12-19 · 火箭回收挑战的初始状态。左右两侧分别展示手动控制与 PPO 策略的仿真画面。",
    ],
    evidenceLinks: [
      {
        title: "试着用一条直线分开两组点",
        description: "从旋转分类线开始，逐步理解偏置和 ReLU 如何改变分类边界。",
        href: "https://snnai.cn/learn/neural-networks",
      },
      {
        title: "挑战火箭回收",
        description: "手动调节油门，对照 AI 的下降速度和着陆结果。",
        href: "https://snnai.cn/play/rocket",
      },
    ],
    year: "2026.07 – 2026.12",
    github: "https://github.com/PtPPPPP/snn",
    demo: "https://snnai.cn/learn",
    background:
      "SNN 起初是学生科技社团的网站。现在，学习者可以沿着四步路径，从神经网络基础进入火箭回收挑战，再观察模型推理和训练过程。",
    problem:
      "第一次接触神经网络的人，怎样把公式中的参数和屏幕上看得见的变化联系起来？",
    features: [
      "学习中心展示课程目标、进度和继续学习入口",
      "15 节交互笔记，用几何分类解释神经网络",
      "火箭回收仿真、策略对照与推理回放",
      "查看 PPO 训练记录和权重变化",
      "携带实验快照向 SNN AI 提问，再返回课程",
      "AI 工作台提供流式对话与受限的文件工作区",
    ],
    architecture: [
      "React 与 TypeScript 构建界面，采用 Next.js 路由约定与 Vinext / Vite 构建",
      "Cloudflare Workers 与静态资源托管网站，AI Node 与网关独立部署",
      "SNN API 封装模型与 Agent 能力，DeepSeek Harness 提供底层 Agent 运行时",
      "文件工具按文档类型与权限限制操作，前端不直接连接内部运行时",
      "火箭实验在浏览器中运行公开 PPO 权重与物理计算，训练页读取真实训练记录",
    ],
    responsibilities: [
      "个人贡献范围为网页搭建，负责学习中心、交互课程与实验页面的导航和响应式布局",
      "模型训练与 Agent 服务属于平台整体能力",
    ],
    highlights: [
      "界面依据后端能力状态启用功能，避免把静态示例当作实时服务结果",
      "Agent 文件工作区串联预览、检查与修改，公开接口不开放任意 Shell 执行",
      "用交互实验展示模型输入、神经元计算与油门输出，并区分真实 PPO 记录与简化教学实验",
    ],
    challenges: [
      {
        problem:
          "学生在实验中遇到问题时，切换到对话页后很难复述刚才的参数和现象。",
        solution:
          "把当前课程或实验快照带入提问界面，保留返回入口，方便学生按回答继续试验。",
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
    slug: "focussend-assistant",
    title: "Focussend 排版助手",
    subtitle: "选取新闻图文，按邮件模板逐块排版",
    description:
      "在 Chrome 或 Edge 侧边栏把 QD China 中文新闻拆成标题、正文和图片。预览文字后，点选 Focussend 邮件模板中要替换的区域。",
    category: "Web 与产品开发",
    tags: ["浏览器扩展", "邮件排版", "富文本编辑"],
    technologies: [
      "TypeScript",
      "Manifest V3",
      "Vite",
      "esbuild",
      "Vitest",
      "jsdom",
    ],
    status: "mvp",
    featured: false,
    evidenceReady: false,
    year: "2026.08 – 2026.12",
    github: "https://github.com/PtPPPPP/focussend-assistant",
    demo: null,
    background:
      "一篇新闻里的标题、段落和配图有固定顺序，邮件模板却可能把重点放在最前面。排版助手把原文留在浏览器侧边栏，编辑可以按模板需要挑选内容，不必在两个页面之间反复复制。",
    problem:
      "同一封邮件里有多个外观相似的文字区，有些还嵌在 iframe 中。怎样确保选中的段落只替换编辑刚刚点过的区域？",
    responsibilities: [
      "设计文章分块、侧边栏预览和逐块放置流程",
      "定位 iframe 中的编辑器，写入富文本并校验结果",
      "为乱序放置、重复使用同一段文字和目标失效编写自动化测试",
    ],
    evidenceLinks: [
      {
        title: "查看排版助手的工作流程",
        description:
          "跟踪一段正文从原文识别、侧边栏选择到写入目标编辑器的过程。",
        href: "https://github.com/PtPPPPP/focussend-assistant/blob/main/docs/ARCHITECTURE.md",
      },
      {
        title: "查看多编辑器放置测试",
        description:
          "在 8 个模拟编辑器中，把第 5 段先后放到第 3 和第 2 个位置，验证段落可以重复使用。",
        href: "https://github.com/PtPPPPP/focussend-assistant/blob/main/tests/integration/focussendInteractiveWorkflow.test.ts",
      },
    ],
    features: [
      "按原文顺序提取标题、正文、图注和图片",
      "预览文字块，手动选择目标并替换内容",
      "按原文编号单张或批量下载图片",
      "通过 JSON 备份和恢复文章，导入前检查格式与图片引用",
    ],
    architecture: [
      "内容脚本识别新闻正文，按页面顺序读取文字和图片",
      "侧边栏按对齐方式和图片位置分块，在本机保存当前文章",
      "扩展后台把写入请求转交给目标 iframe，Froala 适配器写入后核对文字和格式",
    ],
    highlights: [
      "同一段文字可多次使用，每次放置都重新点选目标",
      "图片保留原文编号，批量下载时跳过重复地址",
    ],
    challenges: [
      {
        problem: "模板刷新后，之前选中的编辑器可能已经被替换。",
        solution:
          "目标失效时停止写入，提示重新选择。写入后再检查同一 iframe 里的其他文字区是否发生变化。",
      },
    ],
    nextSteps: [],
    limitations: [
      "需要在 Chrome 或 Edge 中加载扩展。采集范围限于 QD China 中文新闻详情页",
      "放置会替换目标文字区的全部内容，建议先在模板副本上操作",
      "图片需手动插入，扩展不会自动保存草稿或发送邮件",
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
    year: "2026.07 – 2026.12",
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
    subtitle: "从历史行情中筛选因子，用独立样本检验结果，跟踪模拟盘异常订单",
    description:
      "用 Python 对 BTC 小时行情和 12 个现货交易对做因子研究。回测计入手续费、滑点和部分成交，模拟盘通过订单对账处理超时。",
    category: "量化与系统工程",
    tags: ["因子研究", "组合回测", "故障恢复"],
    technologies: [
      "Python",
      "NumPy",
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
        "我把 12 个现货交易对的历史数据按时间分成训练、验证和留出样本。模拟盘遇到订单超时，先按原订单号核对结果，确认前暂停新单。",
    },
    evidenceReady: false,
    year: "2026.08 – 2026.12",
    github: "https://github.com/PtPPPPP/OKX",
    demo: null,
    background:
      "研究一个信号时，我先记录它使用了哪些已收盘的行情，再检查最早可以在哪一根 K 线上成交。这样可以区分信号本身的表现与撮合假设对结果的影响。",
    problem:
      "如何让回测考虑真实执行约束、让实验可复现，并在请求超时或进程中断后避免盲目重试与重复提交。",
    features: [
      "BTC 一小时因子分析与 12 个现货交易对的横向比较",
      "按周比较动量、反转和波动率等因子，分开记录训练、验证和留出样本的结果",
      "多标的组合回测，共用资金池并检查组合风险",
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
      "独立负责项目整体设计与实现，包括因子筛选、组合回测和模拟盘对账",
      "负责策略、风控、SQLite 状态持久化与故障恢复模块",
      "负责自动化测试、类型与静态检查，以及复现和验收文档整理",
    ],
    evidenceLinks: [
      okxReview,
      {
        title: "现货因子研究与时序测试",
        description:
          "检查信号生成时间是否早于入场时间，以及换仓、清仓时的费用如何计算。",
        href: "https://github.com/PtPPPPP/OKX/blob/main/tests/test_mine_spot_factors.py",
      },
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
      "仓库包含默认关闭的实盘执行模块。本站仅展示历史研究、回测与模拟盘流程，不提供交易入口",
      "历史回测、只读观察与模拟盘验证分别记录，不构成收益或实盘可用性证明",
      "当前没有公开在线演示，运行与复现说明见源码仓库",
    ],
  },
  {
    slug: "yunxun",
    title: "云寻智慧农业工作台",
    subtitle: "从安排农活到核算收支，按地块记清每一茬作物的账",
    description:
      "按地块和茬次记录农活、费用与采收，跨年对比投入产出。在线演示可以给两亩番茄记一笔采收，查看本茬收支和亩均差额的变化。",
    category: "Web 与产品开发",
    tags: ["智慧农业", "农事台账", "收支核算"],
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
    evidenceReady: true,
    gallery: ["/images/projects/yunxun-demo.jpg"],
    galleryCaptions: [
      "2026-12-19 · 站内番茄地演示。金额和农事记录均为示例数据，刷新后重置。",
    ],
    year: "2026.05 – 2026.12",
    github: "https://github.com/PtPPPPP/yunxun",
    demo: "/demo/yunxun",
    background:
      "同一块地一年里可能换种几茬作物。云寻把每次播种、施肥和采收记到对应的茬次，方便农户从一季的收支汇总查回每一笔农活。",
    problem:
      "完成待办时，费用和采收单价可能还没确定。怎样先记下做过的事，又能看出哪些账还没记全？",
    features: [
      "登记地块，按茬次记录作物和起止日期",
      "安排农事待办，完成后可将内容带入台账",
      "按地块、茬次和年份核对收支，导出 CSV",
      "根据手动填写的降雨概率和土壤湿度提示水分条件",
      "从回收站恢复误删的地块和台账",
    ],
    architecture: [
      "React 与 TypeScript 实现农事表单和统计面板，使用 Vite 构建",
      "FastAPI 处理身份认证、作业日期校验和收支汇总",
      "SQLite 保存地块、茬次、台账和待办的关联关系",
    ],
    responsibilities: [
      "农业工作台的产品流程与前后端实现",
      "本地/内网部署、备份和发布流程整理",
    ],
    highlights: [
      "区分费用未填和费用为零，单独标出缺少产量或单价的采收记录",
      "从统计面板点进台账时保留地块、茬次和年份，方便补录",
    ],
    challenges: [
      {
        problem: "换茬后补记上季农活，容易把费用算到当前作物上。",
        solution:
          "按作业日期匹配茬次。只有唯一命中且起始日明确时才自动归属，日期重叠时由用户选择，也可以暂不归茬。",
      },
    ],
    nextSteps: ["验证真实内网试用场景"],
    limitations: [
      "完整应用使用 SQLite，面向单机或局域网部署。站内演示只展示一块示例菜地，刷新后恢复初始数据",
      "水分提示依赖手填数据，没有接入实时天气或传感器",
      "收支差额只计算已记录的收入与支出，未登记的人工、地租等成本不计入",
    ],
  },
  {
    slug: "aiot-greenhouse",
    title: "AIoT 智慧温室种植系统原型",
    subtitle: "持续记录温室环境，按天查看数据缺口，回溯一次灌溉的前后变化",
    description:
      "在温室监测、控制与报警界面之外，用独立的 Python 服务持续采集数据，生成环境日报。灌溉复盘分别记录控制请求、设备反馈和湿度变化。",
    category: "AIoT 与自动化",
    tags: ["AIoT", "边缘采集", "灌溉复盘", "智慧农业"],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Python",
      "SQLite",
      "Vitest",
      "Playwright",
    ],
    status: "mvp",
    featured: false,
    evidenceReady: false,
    year: "2026.07 – 2026.10",
    github: "https://github.com/PtPPPPP/AIoT-",
    demo: null,
    evidenceLinks: [
      {
        title: "环境日报与灌溉复盘样例",
        description:
          "用固定的模拟数据核对采样间隔、超限时长和灌溉事件，查看计算规则与验证范围。",
        href: "https://github.com/PtPPPPP/AIoT-/blob/main/docs/data-application.md",
      },
    ],
    background:
      "关掉监控页面后，温室的环境仍在变化。独立数据服务可以在浏览器关闭后继续记录采样，重新打开页面时能按日期查询历史数据。",
    problem:
      "采样中断的一小时该怎样计入日报？系统发出灌溉请求后，有哪些证据能说明设备实际动作过？",
    features: [
      "环境数据监测与趋势展示",
      "自动和手动设备控制",
      "报警中心与设备管理",
      "AI 识别结果展示",
      "快照导入、导出与 CSV 数据导出",
      "按采样间隔统计环境超限时长和数据缺口",
      "关联灌溉事件、人工浇水和维护记录",
    ],
    architecture: [
      "界面层：监控看板、控制面板、报警与设备管理",
      "领域层：统一处理设备状态、报警规则与运行模式",
      "Python 服务采集只读数据，SQLite 分区存储样本、事件和日报",
      "HTTP 网关客户端校验外部读数及控制响应，数据服务不下发控制指令",
    ],
    responsibilities: [
      "产品流程与信息架构",
      "前端界面与交互实现",
      "本地数据模型与运行模式设计",
      "自动化测试与答辩演示流程",
    ],
    highlights: [
      "区分有效采样、超限、目标未知和数据缺失，保留各自的持续时间",
      "把控制请求、输出回读和物理反馈分开，证据不足时保留待核查状态",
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
      "现有验证使用模拟样本和隔离的网关测试，尚未验证现场通信、设备实际动作和灌溉效果",
      "回放模式已预留，尚无时序回放引擎",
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
    github: null,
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
    year: "2026.05 – 2026.10",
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
    title: "Finding Jobs",
    subtitle: "先比较岗位方向，再按城市查找公司和官方招聘入口",
    description:
      "面向自动化、机器人和 AI 专业学生的选岗工具。回答 5 个偏好问题，对比岗位的技术深度、沟通和出差要求，再按城市核对公司招聘入口。",
    category: "Web 与产品开发",
    tags: ["求职工具", "信息导航", "前端产品"],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vitest"],
    status: "mvp",
    featured: false,
    evidenceReady: false,
    year: "2026.08 – 2026.10",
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
      "用 5 个偏好问题筛选 3 至 5 个候选方向",
      "横向比较最多 5 个方向的工作特点和典型挑战",
      "按城市、职能和技能筛选公司",
      "技能矩阵",
      "分享链接",
      "数据完整性检查",
    ],
    architecture: [
      "静态数据层与页面结构分离",
      "筛选条件映射到可分享的页面状态",
    ],
    responsibilities: ["信息架构", "前端产品实现", "数据字段与完整性规则"],
    highlights: ["分别显示公司信息和招聘入口的核验时间，提醒读者复查过期信息"],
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
  {
    slug: "zfc-prism",
    title: "zfc-prism",
    subtitle: "面向 Nikon Z fc（C 1.81 / EXPEED 6）的全源码固件研究与离线验证工程",
    description:
      "面向 Nikon Z fc 的全源码固件研究、SD 卡动态加载底座（WLCP v2）与无真机离线验证工具链，包含容器编解码、汇编门禁与 Unicorn 指令级仿真。",
    category: "固件与系统工程",
    tags: ["固件研究", "ARM Thumb-2", "离线验证"],
    technologies: ["Python", "Keystone", "Capstone", "Unicorn", "Pytest"],
    status: "in-progress",
    featured: false,
    evidenceReady: false,
    year: "2026.12",
    github: "https://github.com/PtPPPPP/zfc-prism",
    demo: null,
    evidenceLinks: [
      {
        title: "开发路线图与三层验证闭环",
        description:
          "记录 Phase 0 底座、无真机三层验证（静态门禁、Unicorn 仿真、QEMU 回归）与 WLCP v2 动态加载架构规划。",
        href: "https://github.com/PtPPPPP/zfc-prism/blob/main/docs/ROADMAP.md",
      },
      {
        title: "Z fc C 1.81 符号与地址表",
        description:
          "固化在官方 C 1.81 底包上只读实证的 34 项常驻加载器与固件版本页原生符号，并纳入自动化回归断言。",
        href: "https://github.com/PtPPPPP/zfc-prism/blob/main/docs/ZFC-C181-ADDRESS-MAP.md",
      },
    ],
    background:
      "面向 Nikon Z fc（固件 C 1.81 / EXPEED 6）的全源码固件研究与扩展工程。仓库不包含任何原厂固件字节，所有注入代码均由可读源码实时构建，并采用常驻加载器加 SD 卡动态补丁的拔卡回退架构。",
    problem:
      "在不接触黑盒二进制、不向实体机身刷入未验证镜像的前提下，如何完成固件符号侦察、补丁构建门禁和无真机指令级验证？",
    features: [
      "纯 Python 标准库 Nikon legacy 容器编解码与零样本恢复校验",
      "补丁门禁：输入 SHA-256、CRC-16 残差、区间零重叠与输出哈希校验",
      "Keystone 汇编与 Capstone 反汇编回读门禁，拦截 Thumb/ARM 误用与短跳转溢出",
      "WLCP v2 SD 卡补丁容器打包、解包与双基址 ABS32/MOVT 重定位",
      "Unicorn ARM Thumb-2 CPU 指令级仿真（校验栈平衡与寄存器守恒）",
      "面向 C 1.81 官方固件的只读静态侦察与符号回归断言",
    ],
    architecture: [
      "容器与补丁层（container / patch / plan）：管理固件解包、安全门禁与哈希校验",
      "汇编与加载器层（assembly / wlcp / loader）：由源码编译 Thumb-2 原语并打包 SD 卡动态补丁",
      "静态侦察层（recon）：在本地官方底包上只读定位符号与硬件差异（如双源 IMU 批次判断）",
      "无真机验证层（verify）：通过静态门禁、Unicorn 仿真及后续 QEMU 回归构成三层防线",
    ],
    responsibilities: [
      "独立设计与实现全源码容器编解码、补丁门禁与 WLCP v2 动态重定位工具链",
      "完成 Nikon Z fc C 1.81 只读静默侦察，实证 34 项常驻加载器与固件版本页原生符号",
      "搭建 Keystone/Capstone 汇编反汇编门禁与 Unicorn ARM Thumb-2 指令级仿真测试",
    ],
    highlights: [
      "零黑盒 hex、零原厂固件字节入库，所有指令均由可读源码实时生成并反汇编复核",
      "先安全网后改写：在 QEMU 验证与只读恢复通道证实前，门禁强制阻断刷机产物",
      "常驻加载器 + SD 卡动态加载（ZFC/WL.PATCH）设计，拔卡重启即可恢复原厂状态",
    ],
    challenges: [
      {
        problem: "缺少实体安全调试环境，任何汇编偏移错误或盲目刷写都会带来机身变砖风险。",
        solution:
          "用静态门禁 + Unicorn ARM Thumb-2 指令级仿真隔离验证加载器原语与寄存器守恒，并锁定 qemu_verified 门禁标志，在完成 QEMU 菜单回归前禁止产出可刷镜像。",
      },
    ],
    limitations: [
      "当前处于 Phase 0 底座与只读侦察阶段，尚未完成 zfc-qemu 移植与真机刷写验证",
      "仓库不分发官方固件文件，只读侦察需用户自备官方 Z_fc_0181.bin 底包",
      "硬件能力扩展（如 Gyroflow IMU 嵌入）需先通过只读诊断确认具体机身的传感器批次",
    ],
    nextSteps: [
      "移植 z30-qemu 到 zfc-qemu，跑通多语言固件版本页自动化回归",
      "补齐常驻加载器完整加载流与只读 NOR 引导区转储安全网",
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
