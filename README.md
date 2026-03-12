# KOL Hunter Agent

> Dev-first, open-source KOL / influencer hunter. v0.1 – Twitter mock demo

给一个**产品名 + 官网 URL**，KOL Hunter 的目标是自动完成：

1. 理解你的产品（产品画像 + 目标用户画像）；
2. 在 Twitter/X（以及未来的 LinkedIn / TikTok 等渠道）上，寻找潜在 KOL / 目标客户；
3. 为每个候选生成结构化信息（账号、简介、主题、相关性评分、联系方式）；
4. 生成合作邀约邮件草稿，方便你人工审核后发送。

当前仓库处于 **v0.1 demo 阶段** —— 先验证管线和输出结构，暂时使用 mock 数据，不调用真实 Twitter API 和大模型。

---

## 当前状态（v0.1）

- ✅ TypeScript + Node 项目骨架
- ✅ CLI 入口：`kol-hunter <product-name> <product-url>`
- ✅ 简单的「产品画像」占位实现
- ✅ 基于产品画像生成 5 条 mock KOL 候选
- ✅ 输出：
  - `output/kol_candidates.csv`
  - `output/report.md`
- ⏳ TODO：接入 Kimi 2.5 做真实产品画像
- ⏳ TODO：接入 Twitter API 做真实 KOL 搜索

---

## 快速开始

> 前提：本机已安装 Node.js（>= 18）。

```bash
# 克隆项目
git clone https://github.com/yandong2023/kol-hunter-agent.git
cd kol-hunter-agent

# 安装依赖
npm install

# 编译 TypeScript
npx tsc

# 运行 demo（使用 mock 数据）
node dist/cli.js "Demo Product" "https://example.com"
```

运行成功后，你会在终端看到类似输出：

```text
✅ KOL Hunter demo 完成
  产品: Demo Product https://example.com
  输出文件:
   - /path/to/kol-hunter-agent/output/kol_candidates.csv
   - /path/to/kol-hunter-agent/output/report.md
```

### 输出文件说明

- `output/kol_candidates.csv`
  - 字段：`handle,name,profileUrl,followers,focus,notes`
  - 目前是 5 条 mock KOL，用于验证结构。

- `output/report.md`
  - 顶部：示例产品画像（产品名、一句话介绍、目标用户、痛点）。
  - 下方：5 个候选 KOL 的列表（名字、Twitter 链接、粉丝数、关注主题、备注）。

> ⚠️ 这还是「样板间」：当前所有 KOL 数据均为 mock，仅用于前期验证命令、结构和文件格式。

---

## 设计目标

### 1. Dev-first / 可嵌入

- 提供清晰的 CLI + programmatic API：
  - 可以单独跑，也可以嵌到更大的系统（如 OpenClaw / Agent 框架）中。
- 所有输出使用简单格式（CSV / Markdown / JSON），方便导入到任意 BI / 表格 / 文档系统。

### 2. 多渠道、分层架构

核心拆成三层：

1. **产品画像（Product Profiling）**
   - 输入：产品名、官网 URL。
   - 输出：结构化的产品 & 用户画像（一句话介绍、目标用户、痛点、关键词…）。

2. **渠道搜索（Channel Search）**
   - 先从 Twitter/X 开始，后续扩展到 LinkedIn / YouTube / TikTok 等。
   - 接入官方 API，按关键词 + 话题搜索候选账号。

3. **富化 & 邮件模版（Enrichment & Outreach）**
   - 抓取简介、网站、可能的邮箱/联系表单。
   - 结合产品画像 + 账号信息，用 LLM 生成半定制化合作邮件草稿。

### 3. 人在回路（Human-in-the-loop）

- 这个项目的目标不是做「全自动群发邮件工具」，而是**给创始人/BD/运营一个高效的前期研究助手**：
  - 自动找人、自动补充画像；
  - 自动生成邮件草稿；
  - 但是否发送、具体合作方式由人来决定。

---

## 路线图（Roadmap）

### v0.x – 骨架阶段

- [x] v0.1：TypeScript 项目骨架 + CLI + mock pipeline
- [ ] v0.2：抽象 `Channel` 接口，完善 Twitter mock 结构
- [ ] v0.3：补充单元测试和更详细的 README / 示例

### v1.x – Twitter KOL Hunter

- [ ] 接入 Kimi 2.5 / 其它 LLM，构建真实产品&用户画像
- [ ] 集成 Twitter/X API：根据画像关键词搜索账号和推文
- [ ] 对候选账号做相关性打分（按简介、内容、粉丝量等）
- [ ] 输出真实的 KOL 列表 + 合作邮件模版

### v2.x – 多渠道 & 工具化

- [ ] Channels：支持 LinkedIn / YouTube / TikTok 等更多渠道
- [ ] 更精细的过滤与排名（语言、地域、受众重合度）
- [ ] 简单 Web UI / API Server，便于非工程同学使用
- [ ] 与「评论分析器 + 爬评论的爪子」等其他开源项目集成，构成更完整的产品增长工具箱

---

## 贡献（Contributing）

欢迎提 Issue & PR，一起把它打磨成：

- 对创始人/独立开发者：真正能帮你找到「适合你产品的 KOL / 目标客户」的工具；
- 对开发者：一个清晰可读、可 fork、可 hack 的开源示例（如何用 LLM + 多渠道搜索做 growth tooling）。

---

## License

MIT
