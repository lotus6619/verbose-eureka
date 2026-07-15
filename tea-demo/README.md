# 中国茶全球表达工具包

> **Chinese Tea Universal Translator**  
> 拍一杯茶，让世界**说得清、喝得懂、传得开**

一个面向国际市场的中国茶 AI 翻译工具包。拍照识别茶叶品种，用红酒、咖啡、威士忌等国际消费者熟悉的语言体系，重新诠释中国茶的风味。

---

## 功能

| 功能 | 说明 |
|------|------|
| 📷 **拍照识茶** | 拍照或上传图片，AI 识别茶叶品种、产地、工艺 |
| 🌐 **风味翻译** | 用 5 大市场（北美/日本/法国/英国/中东）的对照体系重新表达中国茶风味 |
| 📋 **品鉴卡** | 完整品鉴卡：风味轮、冲泡指南、多语言对照 |
| 📚 **茶文化知识库** | 品种探索、产地解密、工艺库、品牌文化 |
| 🎨 **内容工坊** | 三步生成海外营销物料：选茶品 → 选市场 → 选物料类型 |
| ⚙️ **数据管理** | JSON/CSV 导入导出、本地持久化存储 |

---

## 技术栈

- **前端**：原生 HTML + CSS + JavaScript（无框架、无构建工具）
- **架构**：SPA + Hash 路由
- **样式**：CSS 自定义属性（Design Tokens）+ Google Fonts
- **存储**：localStorage（浏览器原生）
- **图片**：`<input type="file">` + Canvas 压缩
- **AI 识别**：MVP 阶段使用预置模拟数据，后续接入多模态 LLM API
- **国际化**：中文 / English / 日本語 三语切换
- **部署**：GitHub Pages 静态站点 + PWA 离线支持

---

## 项目结构

```
tea-demo/
├── index.html                  ← 应用入口
├── manifest.json               ← PWA 清单
├── sw.js                       ← Service Worker
├── README.md
├── UI设计规范.md
├── 开发计划.md
├── css/
│   ├── variables.css            ← CSS 变量
│   ├── reset.css                ← 全局重置
│   ├── components.css           ← 组件样式
│   ├── decorations.css          ← 背景装饰
│   └── pages.css                ← 页面布局
├── js/
│   ├── app.js                   ← 应用入口
│   ├── router.js                ← Hash 路由
│   ├── store.js                 ← 数据管理
│   ├── i18n.js                  ← 国际化
│   ├── utils.js                 ← 工具函数
│   ├── data/
│   │   └── teas.json            ← 茶叶数据库
│   └── pages/
│       ├── home.js              ← 导航首页
│       ├── identify.js          ← 拍照识茶
│       ├── result.js            ← 识别结果
│       ├── flavor.js            ← 风味翻译
│       ├── tasting-card.js      ← 品鉴卡
│       ├── knowledge.js         ← 知识库
│       ├── studio.js            ← 内容工坊
│       └── settings.js          ← 设置
└── icons/
    ├── icon-192.png
    └── icon-512.png
```

---

## 本地运行

直接在浏览器中打开 `index.html` 即可，无需任何构建工具或服务器。

或者使用任意静态服务器：

```bash
# Python
python -m http.server 8080

# Node.js
npx serve .

# VS Code
安装 Live Server 插件，右键 index.html → Open with Live Server
```

---

## GitHub Pages 部署

1. 将 `tea-demo/` 目录内容 push 到 GitHub 仓库
2. Settings → Pages → Source: `main` branch, root folder → Save
3. 等待 1-2 分钟，访问 `https://用户名.github.io/仓库名/`

---

## 团队信息

- 八马茶业 × 2026 AI 先锋未来人才大赛
- 十三代非遗传承 · 中国茶走向世界

---

## 版本

v1.0 — 2026-07-15
