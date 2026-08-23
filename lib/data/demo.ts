import type { Category, Plugin } from '@/lib/types';

type Seed = {
  name: string;
  fullName: string;
  description: string;
  descriptionZh: string;
  summary: string;
  summaryZh: string;
  category: Category;
  stars: number;
  forks: number;
  openIssues: number;
  language: string;
  license: string | null;
  score: number;
  momentum: number;
  pushedAt: string;
  installCommand?: string;
  features: string[];
  featuresZh: string[];
};

const seeds: Seed[] = [
  {
    name: 'dsh-web-ui', fullName: 'zhu1090093659/dsh-web-ui', category: 'UI', stars: 3404, forks: 356, openIssues: 12, language: 'TypeScript', license: 'Apache-2.0', score: 96, momentum: 98, pushedAt: '2026-08-24T08:20:00Z',
    description: 'A broad Web GUI plugin and skin ecosystem for DeepSeek Harness, with task boards, remote access, SSH tools, vision, and themes.',
    descriptionZh: 'DeepSeek Harness Web GUI 插件与皮肤生态，包含任务看板、远程访问、SSH 运维、图像理解和主题皮肤。',
    summary: 'An all-in-one Web workspace expansion made of installable, replaceable DSH plugins.', summaryZh: '由多个可安装、可替换插件组成的 DSH Web 工作台扩展套件。',
    installCommand: 'dsh plugin --profile web add @linxin666/dsh-web-ui-all@latest', features: ['Task board and automation', 'Mobile and desktop remote access', 'SSH operations and visual themes'], featuresZh: ['任务看板与自动化', '手机与桌面远程访问', 'SSH 运维与可视化主题'],
  },
  {
    name: 'gal-view', fullName: 'Ayase34/gal-view', category: 'UI', stars: 70, forks: 5, openIssues: 2, language: 'TypeScript', license: 'MIT', score: 88, momentum: 94, pushedAt: '2026-08-24T05:10:00Z',
    description: 'Turns the DSH conversation surface into a visual-novel-style interface with scene and character presentation.', descriptionZh: '将 DSH 会话界面切换为 Galgame 风格，并提供场景与角色化的对话展示。',
    summary: 'A focused visual conversation layer for users who want a more expressive DSH chat experience.', summaryZh: '面向希望获得更具表现力对话体验用户的可视化会话插件。',
    features: ['Visual-novel conversation view', 'Scene presentation', 'Character-oriented UI'], featuresZh: ['视觉小说式会话界面', '场景展示', '角色化交互界面'],
  },
  {
    name: 'dsh-dafeiyu', fullName: 'QCYTSN/dsh-dafeiyu', category: 'UI', stars: 63, forks: 4, openIssues: 4, language: 'Rust', license: 'MIT', score: 86, momentum: 92, pushedAt: '2026-08-23T22:40:00Z',
    description: 'A Windows desktop companion that reflects real DeepSeek Harness agent status in an always-on-top native window.', descriptionZh: 'Windows 原生桌面伴侣，通过置顶窗口实时展示 DeepSeek Harness 智能体状态。',
    summary: 'A lightweight status companion that keeps agent activity visible outside the browser.', summaryZh: '让智能体活动状态在浏览器之外也能持续可见的轻量桌面伴侣。',
    features: ['Live agent status', 'Always-on-top desktop window', 'Windows-native experience'], featuresZh: ['实时智能体状态', '桌面置顶窗口', 'Windows 原生体验'],
  },
  {
    name: 'dsh-mnemon', fullName: 'omdsh-dev/dsh-mnemon', category: 'Memory', stars: 57, forks: 3, openIssues: 5, language: 'TypeScript', license: 'MIT', score: 91, momentum: 91, pushedAt: '2026-08-23T19:15:00Z',
    description: 'A three-tier memory control plane with persistent runtime context, searchable project documents, and pluggable long-term memory.', descriptionZh: '三层记忆控制平面，提供持久运行上下文、可搜索项目文档与可插拔长期记忆。',
    summary: 'A local-first memory layer designed for persistent DSH sessions and supervised agent workflows.', summaryZh: '面向持久 DSH 会话与受控智能体工作流的本地优先记忆层。',
    features: ['Persistent runtime context', 'Searchable project knowledge', 'Pluggable long-term memory'], featuresZh: ['持久运行上下文', '可搜索项目知识', '可插拔长期记忆'],
  },
  {
    name: 'dsh-undo-savepoint', fullName: 'lire1131/dsh-undo-savepoint', category: 'Tools', stars: 54, forks: 4, openIssues: 3, language: 'TypeScript', license: 'MIT', score: 90, momentum: 89, pushedAt: '2026-08-23T16:30:00Z',
    description: 'Crash-rescue undo and rollback for configuration and plugin-code changes, with safe snapshots and an offline recovery path.', descriptionZh: '面向配置与插件代码变更的崩溃救援、撤销和回滚工具，支持安全快照与离线恢复。',
    summary: 'A recovery-focused plugin for restoring DSH when a change prevents normal startup.', summaryZh: '当变更导致 DSH 无法正常启动时，用于恢复系统的救援型插件。',
    features: ['Secret-safe snapshots', 'One-click safe mode', 'Offline CLI and GUI recovery'], featuresZh: ['敏感信息安全快照', '一键安全模式', '离线 CLI 与 GUI 恢复'],
  },
  {
    name: 'dsh-cost-meter', fullName: 'Han-1413141/dsh-cost-meter', category: 'Tools', stars: 52, forks: 6, openIssues: 2, language: 'TypeScript', license: 'MIT', score: 89, momentum: 88, pushedAt: '2026-08-23T14:10:00Z',
    description: 'Bilingual session cost tracking with budgets, balance checks, price synchronization, and token heatmaps.', descriptionZh: '中英双语的会话成本追踪插件，支持预算、余额查询、价格同步和 Token 热力图。',
    summary: 'A practical cost observability layer for DSH sessions and multiple model providers.', summaryZh: '面向 DSH 会话和多模型供应商的实用成本可观测层。',
    features: ['Session and daily costs', 'Budgets and balance checks', 'Model pricing catalog'], featuresZh: ['会话与每日成本', '预算与余额查询', '模型价格目录'],
  },
  {
    name: 'dsh-web-plugin-manager', fullName: 'LX2000WASD/dsh-web-plugin-manager', category: 'Tools', stars: 51, forks: 5, openIssues: 3, language: 'TypeScript', license: 'MIT', score: 88, momentum: 86, pushedAt: '2026-08-23T11:55:00Z',
    description: 'Manage DSH plugins from the Web UI, including enable/disable, install, uninstall, updates, health checks, and marketplace browsing.', descriptionZh: '在 Web UI 中管理 DSH 插件，支持启停、安装、卸载、更新检测、健康检查和插件市场。',
    summary: 'A visual control center for day-to-day plugin administration inside DSH.', summaryZh: '用于在 DSH 内完成日常插件管理的可视化控制中心。',
    features: ['Install and remove plugins', 'Health and compatibility checks', 'Marketplace discovery'], featuresZh: ['安装与卸载插件', '健康与兼容性检查', '插件市场发现'],
  },
  {
    name: 'local-shell-mcp', fullName: 'fwerkor/local-shell-mcp', category: 'Tools', stars: 49, forks: 7, openIssues: 5, language: 'TypeScript', license: 'MIT', score: 85, momentum: 84, pushedAt: '2026-08-22T23:20:00Z',
    description: 'Bridges a local shell service into DSH with command, file, browser, remote worker, and live workspace capabilities.', descriptionZh: '将本地 Shell 服务接入 DSH，提供命令、文件、浏览器、远程工作节点和实时工作区能力。',
    summary: 'A broad local execution bridge for agents that need controlled access to a workstation environment.', summaryZh: '为需要受控访问工作站环境的智能体提供本地执行桥接。',
    features: ['Shell and file operations', 'Browser integration', 'Remote worker support'], featuresZh: ['Shell 与文件操作', '浏览器集成', '远程工作节点支持'],
  },
  {
    name: 'dsh-chat-import', fullName: 'Nwflower/dsh-chat-import', category: 'Workflow', stars: 46, forks: 3, openIssues: 2, language: 'TypeScript', license: 'MIT', score: 87, momentum: 83, pushedAt: '2026-08-22T18:35:00Z',
    description: 'Imports chat histories from many agent tools into resumable DeepSeek Harness sessions, with export and incremental sync.', descriptionZh: '将多种智能体工具的聊天记录导入为可继续的 DeepSeek Harness 会话，并支持导出和增量同步。',
    summary: 'A migration and continuity tool for bringing prior agent conversations into DSH.', summaryZh: '把既有智能体对话迁移到 DSH 并继续使用的会话连续性工具。',
    features: ['Multi-platform chat import', 'Resumable sessions', 'Export and incremental sync'], featuresZh: ['多平台聊天导入', '可继续会话', '导出与增量同步'],
  },
  {
    name: 'mstar-harness', fullName: 'btspoony/mstar-harness', category: 'Agent', stars: 46, forks: 5, openIssues: 6, language: 'TypeScript', license: 'MIT', score: 86, momentum: 81, pushedAt: '2026-08-22T15:05:00Z',
    description: 'An omni-plugin for multi-agent engineering workflows with programmatic gates, reusable skills, and delivery controls.', descriptionZh: '面向多智能体工程工作流的综合插件，提供程序化关卡、可复用技能和交付控制。',
    summary: 'A structured delivery workflow for coordinating specialist agents around software changes.', summaryZh: '围绕软件变更协调多个专业智能体的结构化交付工作流。',
    features: ['Multi-agent coordination', 'Programmatic delivery gates', 'Reusable engineering skills'], featuresZh: ['多智能体协作', '程序化交付关卡', '可复用工程技能'],
  },
  {
    name: 'dsh-usage-plugin', fullName: 'feiyang-dev/dsh-usage-plugin', category: 'Tools', stars: 21, forks: 2, openIssues: 2, language: 'TypeScript', license: 'MIT', score: 84, momentum: 79, pushedAt: '2026-08-22T10:10:00Z',
    description: 'Tracks per-call token usage, cache activity, estimated costs, balances, and exportable usage reports in DSH.', descriptionZh: '追踪 DSH 每次调用的 Token 用量、缓存活动、预估成本和余额，并支持导出用量报告。',
    summary: 'A usage dashboard for understanding model consumption at call and session level.', summaryZh: '用于从调用和会话层面理解模型消耗情况的用量仪表盘。',
    features: ['Per-call token accounting', 'Cost and balance tracking', 'CSV, JSON, and PNG exports'], featuresZh: ['逐次调用 Token 统计', '成本与余额追踪', 'CSV、JSON 和 PNG 导出'],
  },
  {
    name: 'TokenLedger', fullName: 'zh667/TokenLedger', category: 'Tools', stars: 20, forks: 2, openIssues: 1, language: 'TypeScript', license: 'MIT', score: 82, momentum: 77, pushedAt: '2026-08-21T21:40:00Z',
    description: 'Attributes DeepSeek Harness token usage to relay sites with a zero-configuration dashboard and no stored credentials.', descriptionZh: '将 DeepSeek Harness 的 Token 用量归因到不同中转站，零配置运行且无需保存凭据。',
    summary: 'A lightweight ledger for tracing usage, cost, and balance across relay providers.', summaryZh: '用于追踪不同中转服务用量、成本和余额的轻量账本。',
    features: ['Relay-site attribution', 'Usage and cost dashboard', 'Credential-free setup'], featuresZh: ['中转站用量归因', '用量与成本仪表盘', '无需凭据的安装方式'],
  },
];

export const demoPlugins: Plugin[] = seeds.map((seed, index) => {
  const [owner] = seed.fullName.split('/');
  const growth7d = Number(Math.max(.4, (seed.momentum - 62) / 3.2).toFixed(1));
  return {
    id: `community-${index + 1}`,
    githubId: 220001 + index,
    name: seed.name,
    slug: seed.name.toLowerCase(),
    fullName: seed.fullName,
    owner,
    description: seed.description,
    descriptionZh: seed.descriptionZh,
    category: seed.category,
    url: `https://github.com/${seed.fullName}`,
    stars: seed.stars,
    starHistory: [],
    forks: seed.forks,
    openIssues: seed.openIssues,
    language: seed.language,
    license: seed.license,
    topics: ['dsh-plugin', 'deepseek-harness'],
    createdAt: '2026-06-01T00:00:00Z',
    updatedAt: seed.pushedAt,
    pushedAt: seed.pushedAt,
    pluginDetectedAt: '2026-08-15T00:00:00Z',
    installCommand: seed.installCommand || null,
    compatibilityStatus: 'unknown',
    harnessVersion: null,
    lastVerifiedAt: null,
    harnessScore: seed.score,
    momentumScore: seed.momentum,
    growth7d,
    growth30d: Number((growth7d * 3.1).toFixed(1)),
    documentationScore: Math.min(96, seed.score + 2),
    communityScore: Math.min(98, 55 + Math.round(Math.log10(seed.stars + 1) * 14)),
    completenessScore: Math.min(95, seed.score),
    securityScore: 80,
    summary: seed.summary,
    summaryZh: seed.summaryZh,
    features: seed.features,
    featuresZh: seed.featuresZh,
    pros: ['Public source repository', 'Clear project scope'],
    prosZh: ['公开源码仓库', '项目定位清晰'],
    cons: ['Review permissions and installation behavior before use'],
    consZh: ['使用前请检查权限与安装行为'],
    targetUsers: 'DeepSeek Harness users looking for this capability.',
    targetUsersZh: '需要此类能力的 DeepSeek Harness 用户。',
  };
});
