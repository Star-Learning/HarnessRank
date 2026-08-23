# HarnessRank 开发文档

## 1. 项目简介

**项目名称：HarnessRank**

HarnessRank 是一个面向 **DeepSeek Harness 插件生态** 的开源排行榜与插件情报平台。

核心目标不是简单按照 GitHub Star 排名，而是综合插件的：

- 热度增长
- GitHub 活跃度
- DeepSeek Harness 兼容性
- 文档质量
- 社区活跃度
- 插件完整性

最终形成一个更加有参考价值的 **Harness Score / Harness Momentum**。

一句话定位：

> GitHub Trending for DeepSeek Harness Plugins — 不只看 Star，更看插件是否热门、活跃、兼容和值得使用。

---

# 2. 核心目标

第一版重点解决三个问题：

1. **现在有哪些 DeepSeek Harness 插件？**
2. **最近哪些插件最值得关注？**
3. **某个插件现在是否仍兼容最新 DeepSeek Harness？**

平台需要支持：

- 自动抓取 GitHub 上的 DSH Plugin
- 自动建立插件排行榜
- 自动计算插件趋势
- 展示插件详情
- AI 自动总结 README
- 用户提交新的插件仓库

---

# 3. 核心差异化

现有排行榜通常主要按照 GitHub 仓库 Star 排名。

但这会产生一个问题：

某些 DeepSeek Harness Plugin 只是大型 GitHub 项目中的一个子模块。

例如：

```text
Repo 创建时间：2023
Repo Stars：30K

DSH Plugin 加入时间：2026-08-18
```

如果直接使用 30K Star 进行排名，会错误放大插件本身的热度。

因此 HarnessRank 要重点提供两个指标。

---

## 3.1 Harness Score

综合衡量插件质量。

满分：

```text
100
```

建议权重：

| 指标 | 权重 |
|---|---:|
| Growth | 25 |
| Activity | 20 |
| Compatibility | 20 |
| Documentation | 10 |
| Community | 10 |
| Plugin Completeness | 10 |
| Security Hygiene | 5 |

第一版可以先使用简单、透明、可解释的规则。

后续再迭代评分算法。

---

## 3.2 Harness Momentum

衡量插件最近是否正在快速增长。

推荐公式：

```text
Harness Momentum =
35% Star Growth
+ 20% Commit Activity
+ 20% DSH Compatibility
+ 15% Community Activity
+ 10% Plugin Freshness
```

其中 Star Growth 不应该只看绝对值。

建议同时考虑：

```text
7d star growth
30d star growth
growth rate
repo total stars
plugin age
```

例如：

```text
Plugin A

10 -> 50 Stars
7 天增长 400%

Plugin B

10000 -> 10020 Stars
7 天增长 0.2%
```

Plugin A 的 Momentum 应该明显高于 Plugin B。

---

# 4. 数据来源

第一版主要使用 GitHub。

主要数据入口：

```text
topic:dsh-plugin
```

抓取内容：

```text
repository name
owner
description
url

stars
forks
open issues

created_at
updated_at
pushed_at

license
topics
language

README

latest release

commit activity
```

---

# 5. Plugin 创建时间识别

这是 HarnessRank 的特色功能之一。

不要直接使用 GitHub Repository 创建时间作为 Plugin 创建时间。

尝试检测以下文件首次出现的 commit：

```text
package.json
dsh.bundle.patch
```

或者其他 DeepSeek Harness Plugin 相关配置文件。

得到：

```text
plugin_created_at
```

例如：

```text
Repository Created
2023-06-01

DSH Plugin Added
2026-08-18
```

这样可以判断：

```text
Stars before plugin
Stars after plugin
```

第一版如果实现复杂，可以先暂时使用：

```text
repository first detected by crawler
```

作为：

```text
plugin_detected_at
```

后续再加入 commit history 分析。

---

# 6. 网站整体结构

第一版控制在以下页面：

```text
/
├── Trending
├── Ranking
├── Categories
├── Plugin Detail
├── Compare
└── Submit
```

导航栏：

```text
HarnessRank

Trending
Ranking
Categories
Compare
Submit Plugin
GitHub
```

不需要：

```text
用户注册
登录
用户中心
会员
支付
```

第一版完全公开访问。

---

# 7. 首页

首页重点展示：

```text
HarnessRank

Discover the best DeepSeek Harness plugins.

Ranked by momentum, quality and compatibility — not just stars.
```

顶部统计卡片：

```text
Plugins
Repositories
Verified
Active
```

例如：

```text
4,200 Plugins

3,500 Repositories

860 Verified

1,420 Active
```

---

## 首页主要榜单

Tabs：

```text
🔥 Trending
⭐ Most Starred
🆕 New
⚡ Fast Growing
✅ Compatible
🧠 AI Picks
```

排行榜字段：

| Rank | Plugin | Category | Score | 7d | 30d | Stars | Compatible |
|---|---|---|---:|---:|---:|---:|---|
| 1 | xxx | Vision | 94 | +32% | +210% | 753 | ✅ |
| 2 | xxx | Workflow | 92 | +28% | +96% | 550 | ✅ |

---

# 8. Ranking 页面

支持以下排序：

```text
Harness Score
Harness Momentum
Stars
7d Growth
30d Growth
Recently Updated
Newest
```

支持筛选：

```text
Category
Compatibility
License
Language
Minimum Stars
Last Updated
```

支持搜索：

```text
plugin name
repository
description
AI summary
```

---

# 9. Categories

建议第一版提供：

```text
Coding
Vision
Workflow
Memory
Agent
Browser
Research
UI
Tools
Models
Other
```

分类可以通过以下方式完成：

第一优先：

```text
GitHub topics
```

第二优先：

```text
README keyword matching
```

第三优先：

调用 AI 自动分类。

---

# 10. Plugin Detail 页面

每个 Plugin 页面展示：

```text
Plugin Name

Description

Repository

Author

Category
```

GitHub 数据：

```text
Stars
Forks
Issues
Last Update
Created
License
```

HarnessRank 数据：

```text
Harness Score
Harness Momentum
Category Rank
Global Rank
Compatibility
Last Verified
```

---

## 10.1 AI Summary

自动读取 README 后调用大模型生成。

固定输出结构：

### 插件用途

一句话说明插件解决什么问题。

### 核心能力

3-6 条。

### 适合用户

说明什么类型的人适合使用。

### 优点

2-4 条。

### 注意事项

2-4 条。

### 安装方式

如果 README 中存在安装命令，自动提取。

---

# 11. Compatibility

这是 HarnessRank 的重点功能。

目标：

自动判断插件是否兼容当前最新版 DeepSeek Harness。

流程：

```text
Get latest DeepSeek Harness
        ↓
Create isolated environment
        ↓
Install plugin
        ↓
Start Harness
        ↓
Run smoke test
        ↓
PASS / FAIL
```

展示：

```text
✅ Compatible

Tested with:
DeepSeek Harness x.x.x

Last Tested:
2026-08-23
```

失败：

```text
❌ Broken

Last Working:
2026-08-20
```

---

## 11.1 Compatibility History

保存每次测试结果：

```text
2026-08-19 ✅
2026-08-20 ✅
2026-08-21 ✅
2026-08-22 ❌
2026-08-23 ❌
```

前端可以展示成：

```text
Compatibility History
```

时间轴或者小型 heatmap。

第一版如果自动执行风险较大，可以先：

```text
读取已有验证信息
+
人工标记
+
GitHub Actions 定时测试少量 Top Plugins
```

后续扩大规模。

---

# 12. Compare

支持选择 2-3 个插件比较。

例如：

```text
Plugin A
vs
Plugin B
```

比较：

| Metric | Plugin A | Plugin B |
|---|---:|---:|
| Harness Score | 94 | 88 |
| Momentum | 92 | 84 |
| Stars | 753 | 700 |
| 7d Growth | +242% | +47% |
| Last Update | 1d | 2d |
| Compatibility | ✅ | ✅ |
| Documentation | 92 | 86 |

下面加入：

```text
AI Recommendation
```

例如：

```text
适合开箱即用：
Plugin A

适合功能完整：
Plugin B
```

---

# 13. Submit Plugin

页面只有一个主要输入框：

```text
GitHub Repository URL
```

例如：

```text
https://github.com/user/repository
```

系统检查：

```text
GitHub repository exists
        ↓
dsh-plugin topic
        ↓
plugin files
        ↓
README
        ↓
GitHub metadata
        ↓
duplicate check
        ↓
add to database
```

提交成功：

```text
Plugin submitted successfully.
```

不要求登录。

第一版可以：

```text
提交后进入 pending 状态
```

管理员审核后正式加入。

---

# 14. Harness Score 第一版算法

先不要设计过于复杂。

建议所有指标归一化到：

```text
0 - 100
```

---

## Growth

权重：

```text
25
```

输入：

```text
7d star growth
30d star growth
growth rate
```

例如：

```text
growth_score =
0.6 * normalized_7d_growth_rate
+
0.4 * normalized_30d_growth_rate
```

---

## Activity

权重：

```text
20
```

输入：

```text
days since last commit
commits in last 30 days
releases in last 90 days
```

---

## Compatibility

权重：

```text
20
```

规则：

```text
Latest DSH PASS = 100

Previous version PASS = 70

Not tested = 40

Latest version FAIL = 0
```

---

## Documentation

权重：

```text
10
```

检查 README 是否存在：

```text
Introduction
Installation
Usage
Example
Configuration
License
```

---

## Community

权重：

```text
10
```

输入：

```text
forks
issues
contributors
issue response
```

---

## Plugin Completeness

权重：

```text
10
```

检查：

```text
plugin config
install instruction
example
runtime files
valid structure
```

---

## Security Hygiene

权重：

```text
5
```

简单检查：

```text
license
dependency declaration
no obvious credential leakage
no suspicious install script
```

注意：

第一版不要宣传为：

```text
security audit
```

应该描述为：

```text
basic repository security hygiene
```

---

# 15. 数据库存储

推荐：

```text
Supabase PostgreSQL
```

---

## repositories

```sql
id
github_id
owner
name
full_name
description
url

stars
forks
open_issues

language
license

created_at
updated_at
pushed_at

last_synced_at
```

---

## plugins

```sql
id
repository_id

name
slug
description
category

plugin_created_at
plugin_detected_at

install_command

compatibility_status
last_verified_at

harness_score
momentum_score

created_at
updated_at
```

---

## snapshots

用于计算趋势。

```sql
id
plugin_id

date
captured_at

stars
forks
issues

harness_score
momentum_score
```

每小时保存一次。`captured_at` 按 UTC 整点去重，用于首页展示真实的 24 小时与 7 天 Star 趋势折线。

用于计算：

```text
1d
7d
30d
90d
```

增长。

---

## compatibility_checks

```sql
id
plugin_id

harness_version

status

tested_at

error_message
```

status：

```text
passed
failed
unknown
```

---

## ai_summaries

```sql
id
plugin_id

summary
features
pros
cons
target_users

model
generated_at
```

---

# 16. 技术栈

推荐保持简单。

## Web

```text
Next.js
TypeScript
Tailwind CSS
shadcn/ui
```

---

## Database

```text
Supabase
PostgreSQL
```

---

## Data

```text
GitHub REST API
GitHub GraphQL API
```

GraphQL 优先用于：

```text
stars
forks
topics
repository metadata
```

REST 用于：

```text
README
commits
releases
contents
```

---

## AI

支持：

```text
DeepSeek API
```

不要把 API Key 写死。

使用环境变量：

```env
DEEPSEEK_API_KEY=
DEEPSEEK_BASE_URL=
DEEPSEEK_MODEL=
```

---

## Scheduled Tasks

使用：

```text
GitHub Actions
```

定时执行：

```text
crawler
snapshot
ranking calculation
AI summary
compatibility tests
```

---

# 17. 项目架构

建议：

```text
harness-rank/
│
├── app/
│   ├── page.tsx
│   ├── ranking/
│   ├── trending/
│   ├── categories/
│   ├── compare/
│   ├── submit/
│   ├── plugin/[slug]/
│   │
│   └── api/
│
├── components/
│
├── lib/
│   ├── github/
│   ├── scoring/
│   ├── ai/
│   ├── database/
│   └── compatibility/
│
├── scripts/
│   ├── crawl.ts
│   ├── snapshot.ts
│   ├── calculate-ranking.ts
│   └── generate-summary.ts
│
├── supabase/
│
├── .github/
│   └── workflows/
│
├── public/
│
├── README.md
└── .env.example
```

---

# 18. GitHub Crawler

Crawler 任务：

```text
Search repositories with topic:dsh-plugin
                ↓
Fetch repository metadata
                ↓
Detect plugin
                ↓
Fetch README
                ↓
Classify
                ↓
Store
                ↓
Update snapshots
```

要求：

```text
支持 pagination
支持 GitHub API rate limit
支持增量更新
避免重复写入
记录 last_synced_at
```

使用：

```text
GITHUB_TOKEN
```

环境变量。

---

# 19. 定时任务

建议：

## GitHub 数据

```text
每小时一次
```

---

## Snapshot

```text
每小时一次
```

---

## Ranking

```text
每小时一次
```

---

## AI Summary

只针对：

```text
新 Plugin
README 更新 Plugin
```

不要每天重新生成。

---

## Compatibility

第一版：

```text
Top 100 Plugins
每天一次
```

后续再扩大。

---

# 20. UI 风格

整体：

```text
GitHub
+
Linear
+
Vercel
```

风格。

关键词：

```text
Minimal
Developer
Clean
Modern
Open Source
```

推荐：

```text
浅色为主
支持 Dark Mode
```

首页重点突出排行榜。

不要做成传统后台管理系统。

---

# 21. Plugin Card

卡片建议：

```text
# dsh-example

A DeepSeek Harness plugin for ...

⭐ 1.2K     +32% / 7d

🔥 Momentum 94

✅ Compatible

Coding
```

用户一眼能看到：

```text
项目是什么
Star
增长
评分
兼容性
```

---

# 22. SEO

每个插件页面生成：

```text
title
description
OpenGraph
canonical
```

页面标题：

```text
{Plugin Name} - DeepSeek Harness Plugin | HarnessRank
```

Description：

```text
Discover {Plugin Name}, its Harness Score, GitHub activity,
compatibility, installation and alternatives.
```

---

# 23. README

GitHub 项目的 README 至少包括：

```text
HarnessRank Logo

Introduction

Features

Screenshot

Architecture

Getting Started

Environment Variables

Database Setup

Crawler

Deployment

Contributing

Roadmap

License
```

---

# 24. 第一版 MVP

必须完成：

- [ ] Next.js 网站
- [ ] Supabase 数据库
- [ ] GitHub dsh-plugin 自动抓取
- [ ] Trending
- [ ] Ranking
- [ ] Categories
- [ ] Plugin Detail
- [ ] Harness Score
- [ ] Harness Momentum
- [x] Hourly Snapshot
- [ ] README AI Summary
- [ ] Plugin Search
- [ ] Submit Plugin
- [ ] Responsive UI
- [ ] Dark Mode
- [ ] GitHub Actions 自动更新

---

# 25. V1 暂时不做

第一版禁止过度开发。

不要做：

- [ ] 登录系统
- [ ] 收藏
- [ ] 评论
- [ ] 用户 Profile
- [ ] 支付
- [ ] Plugin Marketplace
- [ ] 在线运行 Plugin
- [ ] Docker 大规模插件执行
- [ ] 完整 Security Audit
- [ ] 社交系统

---

# 26. V1.5

第一版稳定之后加入：

- [ ] Plugin Compare
- [ ] Compatibility Test
- [ ] Compatibility History
- [x] Star History Chart
- [x] Growth Chart
- [ ] Category Ranking
- [ ] Similar Plugins
- [ ] AI Recommendation

---

# 27. V2

进一步演进成：

```text
Harness Intelligence
```

用户可以直接输入：

```text
I need a DeepSeek Harness plugin
for searching academic papers.
```

系统返回：

```text
Recommended Plugins

#1 Plugin A
Harness Score 94

#2 Plugin B
Harness Score 88

#3 Plugin C
Harness Score 83
```

推荐依据：

```text
Feature Match
Harness Score
Momentum
Compatibility
Activity
```

最终产品流程：

```text
Discover
   ↓
Rank
   ↓
Evaluate
   ↓
Compare
   ↓
Install
```

---

# 28. 后续内容能力

HarnessRank 后续可以自动生成：

```text
Weekly Trending Plugins
Monthly Ranking
New Plugins
Fastest Growing Plugins
Top Plugins by Category
```

例如：

```text
DeepSeek Harness 本周最值得关注的 10 个插件
```

这部分数据可以直接用于：

```text
公众号
小红书
Bilibili
Twitter / X
```

---

# 29. 项目品牌

项目名称：

```text
HarnessRank
```

GitHub Repository：

```text
harness-rank
```

推荐域名：

```text
harnessrank.com
harnessrank.dev
harnessrank.io
```

首页：

```text
HarnessRank

Discover what's trending
in DeepSeek Harness.

Open-source plugin rankings powered by
GitHub activity, compatibility and real momentum.
```

---

# 30. Codex 开发要求

请按照以下原则实现。

## 原则 1

优先完成：

```text
可运行
可抓数据
可展示
```

不要一开始追求复杂架构。

---

## 原则 2

所有外部服务都使用环境变量。

至少：

```env
GITHUB_TOKEN=

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

DEEPSEEK_API_KEY=
DEEPSEEK_BASE_URL=
DEEPSEEK_MODEL=
```

提供：

```text
.env.example
```

---

## 原则 3

项目必须支持：

```bash
npm install
npm run dev
```

直接运行。

---

## 原则 4

Crawler 独立成脚本。

例如：

```bash
npm run crawl
npm run snapshot
npm run ranking
```

---

## 原则 5

如果没有 DeepSeek API Key：

网站仍然可以运行。

只是：

```text
AI Summary unavailable
```

不能影响排行榜核心功能。

---

## 原则 6

如果没有 Compatibility Test：

显示：

```text
Not Tested
```

不要默认：

```text
Compatible
```

---

# 31. 推荐开发顺序

Codex 按这个顺序执行：

## Phase 1

```text
初始化 Next.js
↓
搭建 UI
↓
Supabase Schema
```

---

## Phase 2

```text
GitHub Crawler
↓
获取 dsh-plugin
↓
写入数据库
```

---

## Phase 3

```text
Ranking
Trending
Categories
Search
```

---

## Phase 4

```text
Plugin Detail
Harness Score
Harness Momentum
```

---

## Phase 5

```text
Snapshot
7d Growth
30d Growth
```

---

## Phase 6

```text
DeepSeek README Summary
```

---

## Phase 7

```text
Submit Plugin
GitHub Actions
Deployment
```

---

# 32. 第一版完成标准

项目达到以下状态即可发布：

```text
GitHub crawler 能抓取真实插件

数据库可以保存插件

排行榜能正常显示

可以按照 Score / Stars / Growth 排序

Plugin Detail 页面可打开

AI 可以总结 README

每天可以自动更新 GitHub 数据

用户可以提交新插件

网站支持移动端

README 提供完整部署教程
```

第一版不要因为 Compatibility 自动测试没有完善而阻塞上线。

---

# 33. 最终产品定位

HarnessRank 不应该只是：

> DeepSeek Harness 插件列表

而应该逐渐成为：

> **DeepSeek Harness Plugin Discovery & Intelligence Platform**

核心价值：

```text
发现插件
+
判断趋势
+
判断质量
+
判断兼容性
+
选择最合适插件
```

最重要的三个产品关键词：

```text
Harness Momentum
Compatibility History
AI Intelligence
```

优先围绕这三个能力建立产品差异化。
