# CET-600+

面向 2026 年 12 月 CET-6 的个人训练工作站。目标是把 550→600 的差距转成每日 30–60 分钟、会随证据调整的训练路线。

正式网站：<https://cet600-d1gz6wwab7d5dddf2-1473068705.tcloudbaseapp.com>

## 已实现

- 今日动态任务、专注计时与后台暂停确认；
- 600 词开放核心包与主动回忆；
- 原创听力、阅读、写作、翻译与 4 套阶段模考结构；
- 错题归因和后续任务数据模型；
- 谨慎的预测门槛与分项进展；
- IndexedDB 自动保存；
- 快速备份、完整迁移包、导入差异预览、安全合并和覆盖保护；
- JSON/CSV/TXT/Markdown 内容导入与批量归档；
- OpenAI、DeepSeek 和通用 OpenAI-compatible 本地调试适配；
- CloudBase AI 云函数代理骨架；
- 响应式 PWA、深色模式、大字号、高对比度与减少动画。

## 启动

```powershell
pnpm install
pnpm run generate:content
pnpm run dev
```

部署步骤见 [DEPLOYMENT.md](./DEPLOYMENT.md)，第三方词汇数据说明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
