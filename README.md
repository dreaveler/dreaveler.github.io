## dreaveler.github.io

这是 dreaveler 的主页仓库，使用 Hexo 构建，并提供两个入口：

- `/`：简明的英文学术主页，包含个人简介、研究兴趣和教育背景。
- `/personal/`：保留原有 Hexo + Fluid 个人主页及文章列表。

笔记、文章、课表等原有页面的地址保持不变。两种主页通过导航互相访问，旧的 `/page/N/` 分页链接会跳转到 `/personal/page/N/`。

### 本地开发

```bash
npm install
npm run build
npm run server
```

`npm run build` 会生成 `public/`。`npm run server` 会先构建，再用本地静态服务器预览 `public/`。

### 内容结构

- `source/index.html`：学术主页内容，独立于 Fluid 布局；个人资料在此维护，仅添加已确认的经历和成果。
- `source/css/academic.css`：学术主页样式，包含移动端适配。
- `source/_posts/`：从原课程笔记迁移出的 Hexo 文章。
- `source/notes/`：课程笔记索引与课程页。
- `source/images/`、`source/files/`：站点图片与下载文件。
- `_config.yml`：Hexo 站点配置。
- `_config.fluid.yml`：Fluid 主题配置。

### 部署

GitHub Actions 会在 `master` 或 `main` 分支 push 后执行 `npm ci` 和 `npm run build`，并把 `public/` 作为 GitHub Pages artifact 发布。
