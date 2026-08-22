# CET-600+ 部署指南

## 当前生产环境

- CloudBase 环境：`cet600-d1gz6wwab7d5dddf2`
- 正式地址：<https://cet600-d1gz6wwab7d5dddf2-1473068705.tcloudbaseapp.com>
- 首次发布：2026-08-22
- 托管方式：CloudBase 静态网站托管根目录
- 源码仓库：<https://github.com/hzhhzh040805-sketch/cet600->

## 1. 本地验证

```powershell
pnpm install
pnpm run generate:content
pnpm run dev
```

打开 `http://localhost:3000`。生产构建使用：

```powershell
pnpm run build
pnpm run preview
```

## 2. 导入 Cloud Studio

1. 将本目录提交到你控制的 GitHub、Gitee 或 CNB 仓库。
2. 登录 Cloud Studio，选择“从 Git 仓库导入”。
3. Cloud Studio 会读取 `.vscode/preview.yml` 并在 3000 端口启动 Vite。
4. 在端口面板将链接设为公开，通过二维码在手机浏览器验收。

Cloud Studio 的端口链接依赖工作空间内的开发服务持续运行，只用于预览，不应作为长期生产地址。

## 3. 从 Cloud Studio 发布到 CloudBase

你需要先完成腾讯云实名认证并创建 CloudBase 环境。然后在 Cloud Studio 终端执行：

```bash
npm install -g @cloudbase/cli
tcb login
pnpm run build
tcb hosting deploy dist -e YOUR_ENV_ID
```

也可以使用框架部署：

```bash
tcb app deploy --framework vite -e YOUR_ENV_ID
```

发布后会获得 HTTPS 访问地址。默认域名适合验证；长期使用可以绑定已备案的自定义域名。

## 4. AI 云函数代理

`cloudfunctions/ai-proxy` 是无密钥的代理骨架。部署后在 CloudBase 控制台配置：

- `OPENAI_API_KEY` 或 `DEEPSEEK_API_KEY`
- `ALLOWED_ORIGIN`：正式网站的完整 Origin

不要把上述变量写入 Git。前端正式模式应把 AI 请求改到云函数 HTTP 地址；本地“自带密钥”模式只用于个人调试。

## 5. 发布前检查

- `pnpm test` 通过；
- `pnpm run build` 通过；
- `dist/index.html` 中保留设计契约；
- 手机和桌面布局无横向滚动；
- PWA 可以安装；
- 未提交 `.env`、API Key 或个人备份文件。

线上验收脚本接受 `TARGET_URL`，可以直接复测正式网站：

```powershell
$env:TARGET_URL = 'https://cet600-d1gz6wwab7d5dddf2-1473068705.tcloudbaseapp.com'
node scripts/capture.mjs
node scripts/interaction-check.mjs
```
