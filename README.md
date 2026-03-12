# KOL Hunter Agent (Twitter v1)

输入一个产品名 + 官网 URL，自动完成：

1. 抓取并理解产品（产品画像 + 目标用户画像）
2. 在 Twitter/X 上搜索潜在 KOL / 目标用户
3. 为每个候选生成结构化信息（账号、简介、主题、相关性评分、联系方式）
4. 为每个候选生成一封合作邀约邮件草稿（供人工审核后发送）

> v1 只支持 Twitter/X 渠道，后续会扩展到 LinkedIn、YouTube、TikTok 等。

## Features (v1)

- 🔎 Product → User profiling
- 🔍 Twitter candidate search (by keywords & topics)
- 🧩 Contact info extraction (bio / website)
- ✉️ Outreach email draft generation via LLM
- 📄 输出 CSV + Markdown 报告，方便导入表格/飞书/Notion

## Tech Stack

- TypeScript + Node.js
- LLM API（Gemini / OpenAI 等，可配置）
- Twitter/X API（官方/合规方式）

## High-level Architecture

```mermaid
flowchart TD
  A[Input: product name + URL] --> B[Product profiler]
  B --> C[Twitter channel search]
  C --> D[Contact finder]
  D --> E[Email template generator]
  E --> F[CSV + Markdown report]
```

## Roadmap

- [ ] v1: Twitter-only KOL hunter
- [ ] v1.1: Better candidate ranking & filtering
- [ ] v2: LinkedIn / YouTube / TikTok channels
- [ ] v2.1: Simple web UI / API wrapper

---

> 本仓库优先作为「开发者友好的开源 Agent」来设计：
> - 清晰的 pipeline
> - 可组合、可嵌入到其它系统（如 OpenClaw / 小龙虾）
> - 所有自动化动作都默认留有人工审核步，不做黑箱群发。