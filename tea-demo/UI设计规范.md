# 中国茶全球表达工具包 — UI 设计规范

> **版本**：v1.0  
> **日期**：2026-07-15  
> **基于**：`demo.html` 静态视觉 Demo  
> **用途**：规范后续所有页面开发，确保视觉一致性

---

## 目录

1. [设计理念](#一设计理念)
2. [配色方案](#二配色方案)
3. [字体规范](#三字体规范)
4. [字体层级](#四字体层级)
5. [间距与圆角](#五间距与圆角)
6. [阴影系统](#六阴影系统)
7. [页面布局](#七页面布局)
8. [卡片样式](#八卡片样式)
9. [按钮样式](#九按钮样式)
10. [表单与输入](#十表单与输入)
11. [导航组件](#十一导航组件)
12. [标签与徽章](#十二标签与徽章)
13. [图标规范](#十三图标规范)
14. [背景装饰](#十四背景装饰)
15. [动效规范](#十五动效规范)
16. [页面适配](#十六页面适配)

---

## 一、设计理念

### 1.1 核心设计原则

| 原则 | 说明 |
|------|------|
| **新中式 × 现代极简** | 中国元素作为氛围，不做阅读障碍；关键信息配英文标注 |
| **移动端优先** | 所有设计以 480px 宽度为基准，向上适配桌面端 |
| **少即是多** | 每个页面只突出一个核心操作，避免信息过载 |
| **渐进式展示** | 信息按层级逐步展开，不一次性堆砌 |
| **国际友好** | 装饰元素克制，确保跨文化理解无碍 |

### 1.2 视觉关键词

```
竹 · 山 · 雾 · 茶 · 墨 · 印 · 宣纸 · 茶汤
```

### 1.3 情感基调

```
沉稳、雅致、温润、有文化底蕴但不沉重
```

---

## 二、配色方案

### 2.1 主色板

| Token | 色值 | 色块 | 用途 |
|-------|------|------|------|
| `--tea-brown` | `#8B6914` | ██████ | **品牌主色**。主按钮、链接、强调文字、选中态 |
| `--tea-brown-light` | `#A6842B` | ██████ | 主色悬停态 |
| `--tea-brown-dark` | `#6B4F0E` | ██████ | 主色按下态、深色文字 |

### 2.2 辅助色

| Token | 色值 | 色块 | 用途 |
|-------|------|------|------|
| `--bamboo-green` | `#7BA05B` | ██████ | **辅助色**。成功状态、自然元素、竹子装饰 |
| `--bamboo-light` | `#9DBF7B` | ██████ | 辅助色浅色变体 |
| `--bamboo-dark` | `#5A7D3E` | ██████ | 辅助色深色变体、标签文字 |

### 2.3 中性色（背景 & 文字）

| Token | 色值 | 色块 | 用途 |
|-------|------|------|------|
| `--paper-white` | `#F5F0E8` | ██████ | **页面底色**。全局背景 |
| `--paper-cream` | `#EDE5D6` | ██████ | 浅色背景变体（暂未大量使用） |
| `--porcelain` | `#FEFEFA` | ██████ | **卡片/容器背景**。瓷白 |
| `--ink-black` | `#2C2C2C` | ██████ | **正文颜色**。主文字 |
| `--ink-gray` | `#5A5A5A` | ██████ | 次要文字 |
| `--ink-light` | `#8A8A8A` | ██████ | 辅助文字、占位符 |

### 2.4 点缀色

| Token | 色值 | 色块 | 用途 |
|-------|------|------|------|
| `--amber-tea` | `#D4A76A` | ██████ | 茶汤琥珀。装饰线、浅色背景、温和高亮 |
| `--amber-light` | `#E8C88A` | ██████ | 琥珀浅色变体 |
| `--cinnabar` | `#C04040` | ██████ | **朱砂红**。印章 Logo、危险按钮、重要点缀 |
| `--cinnabar-light` | `#D46060` | ██████ | 朱砂浅色变体 |
| `--gold-accent` | `#C9A84C` | ██████ | 金色点缀（暂未大量使用） |

### 2.5 半透明 / 叠加色

| Token | 色值 | 用途 |
|-------|------|------|
| `--mist` | `rgba(245,240,232,0.7)` | 雾气质感 |
| 茶褐半透明 | `rgba(139,105,20,0.04~0.3)` | 卡片背景、边框、悬停态、阴影 |
| 竹青半透明 | `rgba(123,160,91,0.06~0.12)` | 标签背景、远山装饰 |
| 琥珀半透明 | `rgba(212,167,106,0.08~0.12)` | 冲泡指南背景、茶品标签 |

### 2.6 使用规则

1. **茶褐** 只用于品牌强调、主按钮、关键交互，不可滥用
2. **朱砂** 主要用于印章 Logo 和危险操作提示，每个页面最多出现 1 处
3. **竹子装饰** 统一使用 `opacity: 0.12`，不得过深
4. 所有文字必须使用墨色系（`--ink-*`），不得使用纯黑 `#000`
5. 卡片背景统一使用 `--porcelain`（`#FEFEFA`），不直接用纯白

---

## 三、字体规范

### 3.1 字体族

| Token | 字体栈 | 用途 |
|-------|--------|------|
| `--font-song` | `'Noto Serif SC', 'STSong', 'SimSun', 'Songti SC', serif` | **标题**。中文标题、品牌名、茶叶名 |
| `--font-hei` | `'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'Hiragino Sans GB', sans-serif` | **正文**。默认正文字体 |
| `--font-en` | `'Playfair Display', 'Georgia', 'Times New Roman', serif` | **英文装饰**。英文标题、引用、风味翻译正文 |
| `--font-ui` | `'Inter', 'SF Pro Display', -apple-system, sans-serif` | **UI 组件**。按钮、标签、导航、徽章 |

### 3.2 使用规则

| 场景 | 字体 | 字重 | 说明 |
|------|------|------|------|
| 中文页面标题（如"中国茶全球表达"） | `--font-song` | 700 | 宋体才显中式质感 |
| 中文小标题（如"拍照识茶"） | `--font-song` | 400-600 | 继续保持宋体 |
| 英文品牌名 / 装饰标题 | `--font-en` | 400 italic | Playfair Display 斜体 |
| 正文 / 说明文字 | `--font-hei` | 400 | 黑体保证可读性 |
| 按钮 / 标签 / 导航 | `--font-ui` | 400-500 | Inter 干净利落 |
| 英文风味翻译引用 | `--font-en` | 400 italic | 斜体增加"品鉴笔记"感 |

---

## 四、字体层级

| 层级 | 字号 | 行高 | 字重 | 字体族 | 用途 | CSS 示例 |
|------|------|------|------|--------|------|----------|
| **H0** | `2rem` (32px) | 1.4 | 700 | `--font-song` | 导航页品牌大标题 | `font: 700 2rem/1.4 var(--font-song)` |
| **H1** | `1.6rem` (25.6px) | 1.4 | 700 | `--font-song` | 页面主标题（茶叶名） | `font: 700 1.6rem/1.4 var(--font-song)` |
| **H2** | `1.3rem` (20.8px) | 1.5 | 600 | `--font-song` | 卡片标题 | `font: 600 1.3rem/1.5 var(--font-song)` |
| **H3** | `1.05rem` (16.8px) | 1.4 | 600 | `--font-song` | 功能卡片标题 | `font: 600 1.05rem/1.4 var(--font-song)` |
| **H4** | `0.95rem` (15.2px) | 1.4 | 600 | `--font-song` | 区块小标题 | `font: 600 0.95rem/1.4 var(--font-song)` |
| **Body** | `0.88rem` (14px) | 1.6 | 400 | `--font-hei` | 正文 | `font: 400 0.88rem/1.6 var(--font-hei)` |
| **Body-Small** | `0.82rem` (13px) | 1.5 | 400 | `--font-hei` | 次要正文、标签文字 | `font: 400 0.82rem/1.5 var(--font-hei)` |
| **Caption** | `0.78rem` (12.5px) | 1.4 | 400 | `--font-hei` | 说明文字、时间戳 | `font: 400 0.78rem/1.4 var(--font-hei)` |
| **Caption-Small** | `0.75rem` (12px) | 1.4 | 400 | `--font-hei` | 置信度、辅助信息 | `font: 400 0.75rem/1.4 var(--font-hei)` |
| **Tiny** | `0.72rem` (11.5px) | 1.4 | 400 | `--font-hei` | 页脚、版本号 | `font: 400 0.72rem/1.4 var(--font-hei)` |
| **Nav** | `0.68rem` (10.9px) | 1.2 | 400 | `--font-hei` | 底部导航标签 | `font: 400 0.68rem/1.2 var(--font-hei)` |

### 字重速查

| 字重 | 数值 | 使用场景 |
|------|------|---------|
| Bold | `700` | H0、H1 品牌标题 |
| Semibold | `600` | H2-H4 功能标题 |
| Medium | `500` | 按钮、导航选中态 |
| Regular | `400` | 正文、说明文字、默认状态 |

---

## 五、间距与圆角

### 5.1 圆角

| Token | 值 | 用途 |
|-------|-----|------|
| `--radius-sm` | `8px` | 按钮、输入框、标签、小卡片 |
| `--radius-md` | `16px` | 标准卡片、功能入口、操作区域 |
| `--radius-lg` | `24px` | 大卡片、相机取景框、页面级容器 |

### 5.2 间距体系

| Token | 值 | 用途 |
|-------|-----|------|
| `xs` | `4px` | 图标与文字间距（极小） |
| `sm` | `8px` | 标签间距、同类元素分组 |
| `md` | `12px` | 列表项间距、卡片内边距（小） |
| `base` | `16px` | 标准卡片内边距、区块间距 |
| `lg` | `20px` | 页面水平 padding、大区块间距 |
| `xl` | `24px` | 页面垂直区块间距 |
| `2xl` | `40px` | Hero 区域上下间距 |

### 5.3 页面 Padding

```css
/* 所有内容页面统一 */
.page {
  padding: 24px 20px 40px;
  /*    top   horizontal  bottom */
}
```

---

## 六、阴影系统

| Token | 值 | 用途 |
|-------|-----|------|
| `--shadow-sm` | `0 2px 8px rgba(44,44,44,0.08)` | 默认卡片、列表项 |
| `--shadow-md` | `0 4px 20px rgba(44,44,44,0.12)` | 悬停卡片、品鉴卡 |
| `--shadow-lg` | `0 8px 40px rgba(44,44,44,0.16)` | 应用外壳、模态框 |

### 使用规则

- 卡片默认使用 `--shadow-sm`
- 悬停时升级为 `--shadow-md`
- `--shadow-lg` 仅用于 app-container 和浮层
- **不要**给文字添加 `text-shadow`

---

## 七、页面布局

### 7.1 整体结构

```
┌────────────────────────────────────┐
│           背景装饰层 (fixed)         │
│   远山 / 云雾 / 竹子 / 飘落茶叶      │
├────────────────────────────────────┤
│         app-container (480px)      │
│   ┌──────────────────────────────┐ │
│   │        顶部导航栏 (sticky)     │ │
│   ├──────────────────────────────┤ │
│   │                              │ │
│   │        内容页面区域            │ │
│   │     padding: 24px 20px 40px  │ │
│   │                              │ │
│   ├──────────────────────────────┤ │
│   │        底部导航栏 (sticky)     │ │
│   └──────────────────────────────┘ │
└────────────────────────────────────┘
```

### 7.2 app-container

```css
.app-container {
  position: relative;
  z-index: 1;
  max-width: 480px;         /* 移动端基准宽度 */
  margin: 0 auto;           /* 居中 */
  min-height: 100vh;
  background: rgba(254,254,250,0.85);  /* 半透明瓷白 + 毛玻璃 */
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-lg);
}
```

### 7.3 页面切换

```css
.page { display: none; }
.page.active { display: block; }

/* 切换动画 */
@keyframes pageIn {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

---

## 八、卡片样式

### 8.1 Hero 卡片（导航页主入口）

用于导航页的核心功能入口，视觉权重最高。

```css
.hero-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 20px;
  border-radius: var(--radius-md);          /* 16px */
  background: var(--porcelain);
  border: 1px solid rgba(139,105,20,0.10);
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}
/* 强调变体：主要入口 */
.hero-card.primary {
  border: 2px solid var(--tea-brown);
  background: linear-gradient(
    135deg,
    rgba(139,105,20,0.04),
    rgba(212,167,106,0.08)
  );
}
/* 悬停 */
.hero-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  border-color: rgba(139,105,20,0.25);
}
```

**规格速查：**

| 属性 | 默认 | Primary 变体 |
|------|------|-------------|
| 圆角 | 16px | 16px |
| 背景 | `#FEFEFA` | 茶褐→琥珀渐变 |
| 边框 | 1px 茶褐10% | 2px 茶褐实色 |
| 内边距 | 18px 20px | 18px 20px |
| 悬停上浮 | -2px | -2px |

### 8.2 迷你卡片（导航页次级入口）

```css
.mini-card {
  text-align: center;
  padding: 20px 12px;
  border-radius: var(--radius-md);          /* 16px */
  background: var(--porcelain);
  border: 1px solid rgba(139,105,20,0.08);
  cursor: pointer;
}
.mini-card:hover {
  border-color: rgba(139,105,20,0.2);
  box-shadow: var(--shadow-sm);
}
```

### 8.3 操作卡片（结果页操作入口）

```css
.action-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  border-radius: var(--radius-md);          /* 16px */
}
/* 强调变体 */
.action-card.accent {
  background: linear-gradient(
    135deg,
    rgba(139,105,20,0.06),
    rgba(212,167,106,0.08)
  );
  border: 1.5px solid rgba(139,105,20,0.2);
}
/* 普通变体 */
.action-card.normal {
  background: var(--porcelain);
  border: 1px solid rgba(139,105,20,0.08);
}
```

### 8.4 品鉴卡（全幅展示卡）

品鉴卡是最高权重的信息展示卡片。

```css
.card-shell {
  background: var(--porcelain);
  border: 1px solid rgba(139,105,20,0.15);
  border-radius: var(--radius-lg);          /* 24px */
  padding: 24px;
  box-shadow: var(--shadow-md);
  position: relative;
  overflow: hidden;
}
/* 顶部装饰条 */
.card-shell::before {
  content: '';
  position: absolute; top: 0; left: 0;
  width: 100%; height: 4px;
  background: linear-gradient(
    to right,
    var(--tea-brown),
    var(--amber-tea),
    var(--bamboo-green)
  );
}
```

### 8.5 翻译卡片（风味翻译页）

```css
.translation-card {
  padding: 24px;
  border-radius: var(--radius-lg);          /* 24px */
  background: linear-gradient(
    135deg,
    rgba(139,105,20,0.04),
    rgba(212,167,106,0.06)
  );
  border: 1px solid rgba(139,105,20,0.12);
}
/* 内部引用文字 */
.translation-card .t-text {
  font-family: var(--font-en);
  font-size: 1rem;
  font-style: italic;
  line-height: 1.8;
  padding: 16px;
  background: rgba(254,254,250,0.7);
  border-radius: var(--radius-sm);
  border-left: 3px solid var(--amber-tea);  /* 关键：左侧强调线 */
}
```

### 8.6 知识库卡片（带图标网格卡）

```css
.knowledge-card {
  padding: 24px 16px;
  border-radius: var(--radius-md);
  text-align: center;
  background: var(--porcelain);
  border: 1px solid rgba(139,105,20,0.08);
}
```

### 8.7 卡片总览表

| 卡片类型 | 圆角 | 内边距 | 背景 | 边框 | 阴影 |
|---------|------|--------|------|------|------|
| Hero 卡片 | 16px | 18px 20px | porcelain | 1px tea-10% | shadow-sm |
| Hero 卡片 (primary) | 16px | 18px 20px | 茶褐渐变 | 2px tea-brown | shadow-sm |
| 迷你卡片 | 16px | 20px 12px | porcelain | 1px tea-8% | — |
| 操作卡片 | 16px | 16px 18px | porcelain/渐变 | 1px tea-8~20% | — |
| 品鉴卡 | 24px | 24px | porcelain | 1px tea-15% + 顶部4px渐变条 | shadow-md |
| 翻译卡片 | 24px | 24px | 茶褐渐变 | 1px tea-12% | — |
| 知识库卡片 | 16px | 24px 16px | porcelain | 1px tea-8% | — |
| 识别结果头部 | 24px | 20px | porcelain | 1px tea-10% | — |

---

## 九、按钮样式

### 9.1 主按钮（Primary）

```css
.btn-primary {
  padding: 14px 20px;
  border-radius: var(--radius-sm);          /* 8px */
  font-family: var(--font-hei);
  font-size: 0.9rem;                        /* 14.4px */
  font-weight: 500;
  background: var(--tea-brown);             /* #8B6914 */
  color: white;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(139,105,20,0.3);
  letter-spacing: 0.03em;
  transition: var(--transition);
}
.btn-primary:hover {
  background: var(--tea-brown-dark);
}
/* 全宽变体 */
.btn-full { width: 100%; }
```

### 9.2 描边按钮（Outline）

```css
.btn-outline {
  padding: 14px 20px;
  border-radius: var(--radius-sm);          /* 8px */
  font-family: var(--font-hei);
  font-size: 0.9rem;
  font-weight: 500;
  background: transparent;
  color: var(--tea-brown);
  border: 1.5px solid rgba(139,105,20,0.3);
  cursor: pointer;
  transition: var(--transition);
}
.btn-outline:hover {
  background: rgba(139,105,20,0.05);
  border-color: var(--tea-brown);
}
```

### 9.3 小按钮（Small / Inline）

```css
.btn-sm {
  padding: 6px 14px;
  border-radius: 16px;                      /* 胶囊形 */
  font-size: 0.75rem;
  font-family: var(--font-hei);
  cursor: pointer;
  border: 1px solid rgba(139,105,20,0.2);
  background: transparent;
  color: var(--tea-brown);
  transition: var(--transition);
}
.btn-sm:hover {
  background: var(--tea-brown);
  color: white;
  border-color: var(--tea-brown);
}
```

### 9.4 危险按钮

```css
.btn-danger {
  color: var(--cinnabar);
  border-color: rgba(192,64,64,0.25);
}
.btn-danger:hover {
  background: rgba(192,64,64,0.06);
}
```

### 9.5 按钮总览

| 变体 | 字号 | 圆角 | 内边距 | 背景 | 文字色 | 边框 | 特殊 |
|------|------|------|--------|------|--------|------|------|
| Primary | 0.9rem | 8px | 14px 20px | `#8B6914` | white | 无 | `box-shadow` 带品牌色光晕 |
| Outline | 0.9rem | 8px | 14px 20px | transparent | `#8B6914` | 1.5px tea-30% | — |
| Small | 0.75rem | 16px | 6px 14px | transparent | `#8B6914` | 1px tea-20% | 悬停反色填充 |
| Danger | 0.75rem | 16px | 6px 14px | transparent | `#C04040` | 1px cinnabar-25% | 悬停浅红背景 |

### 9.6 按钮间距

```css
/* 双按钮并排 */
display: flex; gap: 12px;

/* 按钮与上方内容 */
margin-top: 16px;
```

---

## 十、表单与输入

### 10.1 搜索框

```css
.search-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 24px;                      /* 全圆角胶囊 */
  background: var(--porcelain);
  border: 1px solid rgba(139,105,20,0.12);
}
.search-bar input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 0.88rem;
  font-family: var(--font-hei);
  color: var(--ink-black);
  outline: none;
}
.search-bar input::placeholder {
  color: var(--ink-light);
}
```

### 10.2 选择芯片（Chip）

用于单选场景（市场选择、茶品选择）。

```css
.chip {
  padding: 10px 18px;
  border-radius: 24px;                      /* 全圆角胶囊 */
  font-size: 0.84rem;
  border: 1px solid rgba(139,105,20,0.15);
  background: var(--porcelain);
  cursor: pointer;
  font-family: var(--font-hei);
  transition: var(--transition);
}
.chip.selected {
  background: var(--tea-brown);
  color: white;
  border-color: var(--tea-brown);
}
.chip:hover:not(.selected) {
  border-color: var(--tea-brown);
  background: rgba(139,105,20,0.04);
}
```

### 10.3 市场选择 Tab

```css
.market-tab {
  padding: 10px 18px;
  border-radius: 24px;
  font-size: 0.82rem;
  border: 1px solid rgba(139,105,20,0.15);
  background: var(--porcelain);
  cursor: pointer;
  font-family: var(--font-ui);
  transition: var(--transition);
}
.market-tab.active {
  background: var(--tea-brown);
  color: white;
  border-color: var(--tea-brown);
}
```

### 10.4 多选复选框

```css
.check-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);          /* 8px */
  background: var(--porcelain);
  font-size: 0.85rem;
  cursor: pointer;
}

.check-box {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  border: 2px solid rgba(139,105,20,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  flex-shrink: 0;
}
.check-box.checked {
  background: var(--tea-brown);
  border-color: var(--tea-brown);
  color: white;
}
```

---

## 十一、导航组件

### 11.1 顶部导航栏

```css
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  border-bottom: 1px solid rgba(139,105,20,0.12);
  background: rgba(254,254,250,0.9);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 10;
}
```

| 元素 | 位置 | 样式 |
|------|------|------|
| 竹子 Icon 🎋 | 左侧 | `font-size: 1.4rem; color: bamboo-green` |
| 页面标题 | 中间 | 宋体 `1rem` `600` |
| 语言切换 | 右侧 | 胶囊按钮 `0.78rem` |

### 11.2 语言切换按钮

```css
.lang-switch {
  font-size: 0.78rem;
  font-family: var(--font-ui);
  color: var(--ink-light);
  padding: 4px 10px;
  border-radius: 20px;
  border: 1px solid rgba(139,105,20,0.2);
  background: transparent;
}
```

### 11.3 底部导航栏

```css
.bottom-nav {
  position: sticky;
  bottom: 0;
  display: flex;
  justify-content: space-around;
  padding: 10px 0 16px;
  background: rgba(254,254,250,0.92);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(139,105,20,0.10);
  z-index: 10;
}
.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 0.68rem;
  font-family: var(--font-hei);
  color: var(--ink-light);
  padding: 4px 12px;
  background: none;
  border: none;
  cursor: pointer;
}
.nav-item:hover,
.nav-item.active {
  color: var(--tea-brown);
}
.nav-item .ni-icon {
  font-size: 1.3rem;
}
```

### 11.4 底部导航项目

| 图标 | 标签 | 对应页面 |
|------|------|---------|
| 🏠 | 首页 | 导航页 |
| 📷 | 识茶 | 拍照识茶 |
| 🌐 | 翻译 | 风味翻译 |
| 📋 | 品鉴 | 品鉴卡 |
| ⚙️ | 设置 | 设置页 |

---

## 十二、标签与徽章

### 12.1 风味标签

```css
.flavor-tag {
  padding: 8px 16px;
  border-radius: 20px;                      /* 胶囊形 */
  font-size: 0.82rem;
  font-family: var(--font-song);
  background: linear-gradient(
    135deg,
    rgba(139,105,20,0.06),
    rgba(212,167,106,0.1)
  );
  border: 1px solid rgba(139,105,20,0.15);
  color: var(--tea-brown-dark);
  letter-spacing: 0.03em;
}
```

### 12.2 茶品状态 Chip

```css
.tea-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 24px;
  background: rgba(212,167,106,0.12);
  font-family: var(--font-song);
  font-size: 0.9rem;
}
```

### 12.3 信息标签（品类/产地标签）

```css
.result-meta span {
  display: inline-block;
  padding: 2px 10px;
  background: rgba(123,160,91,0.1);
  border-radius: 20px;
  font-size: 0.75rem;
  color: var(--bamboo-dark);
  margin: 2px 4px 2px 0;
}
```

### 12.4 对照体系徽章

```css
.ref-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 0.75rem;
  font-family: var(--font-ui);
  background: rgba(123,160,91,0.12);
  color: var(--bamboo-dark);
}
```

### 12.5 置信度徽章

```css
.confidence-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 20px;
  background: rgba(123,160,91,0.12);
  color: var(--bamboo-dark);
  font-size: 0.75rem;
}
```

---

## 十三、图标规范

### 13.1 图标方案

Demo 阶段统一使用 **Emoji** 作为占位图标，后续开发替换为 SVG Icon 组件。

### 13.2 图标尺寸

| 场景 | 字号 | 使用位置 |
|------|------|---------|
| 大图标 | `3rem` | 相机取景框中心、识别结果茶叶图 |
| 中图标 | `1.8rem~2.2rem` | 功能卡片图标、知识库模块图标 |
| 标准图标 | `1.2rem~1.6rem` | 操作卡片图标、导航栏图标 |
| 小图标 | `1rem` | 按钮内图标 |

### 13.3 Emoji 对照表（开发时替换为 SVG）

| Emoji | 含义 | 使用位置 |
|-------|------|---------|
| 🎋 | 竹子 | 顶栏装饰 |
| 🍃 | 茶叶 | 茶叶标识、茶品选择 |
| 🍵 | 茶碗 | 最近识别列表 |
| 🍂 | 红茶 | 茶叶变体 |
| 📷 | 相机 | 拍照识茶入口 |
| 🌐 | 地球 | 风味翻译 |
| 📚 | 书籍 | 知识库 |
| 🎨 | 调色板 | 内容工坊 |
| 📋 | 剪贴板 | 品鉴卡 |
| ⚙️ | 齿轮 | 设置 |
| 👤 | 头像 | 个人档案 |
| 🔍 | 搜索 | 搜索框 |
| 📁 | 文件夹 | 上传按钮 |
| 📥 | 下载托盘 | 导入 |
| 📤 | 上传托盘 | 导出/分享 |
| 🗑️ | 垃圾桶 | 清除数据 |
| 🫖 | 茶壶 | 冲泡指南 |
| 🍥 | 鱼板（风味轮占位）| 风味轮盘 |
| 🏠 | 房子 | 首页导航 |
| 🏷️ | 标签 | 品牌标记 |
| 💾 | 保存 | 保存按钮 |
| ✨ | 星光 | 生成按钮 |
| ✓/✅ | 对勾 | 选中、完成 |
| → | 箭头 | 跳转提示 |

---

## 十四、背景装饰

### 14.1 装饰层级

```
z-index: 0  →  bg-layer（远山、云雾、竹子、飘落茶叶）
z-index: 1  →  app-container（主界面）
z-index: 10 →  top-bar / bottom-nav（导航）
```

### 14.2 远山

```css
.mountain {
  position: absolute; bottom: 0;
  width: 100%; height: 35vh;
  /* 4 层 linear-gradient 叠加，模拟水墨远山层次 */
  /* 颜色使用 bamboo-green，透明度 0.04~0.10 */
}
```

### 14.3 云雾

```css
.mist {
  position: absolute; bottom: 20vh;
  width: 120%; height: 12vh; left: -10%;
  /* 两个 radial-gradient 椭圆叠加，模拟雾气 */
  /* 颜色使用 paper-white 90%~70% 透明度 */
  animation: mistDrift 20s ease-in-out infinite;
}
```

### 14.4 竹子

```css
.bamboo-left, .bamboo-right {
  position: absolute; bottom: 0;
  width: 60px; height: 70vh;
  opacity: 0.12;
  /* 多层 linear-gradient 模拟竹节 */
}
.bamboo-left  { left: 2vw; }
.bamboo-right { right: 2vw; }
```

### 14.5 装饰使用规则

1. **不可**在内容页面上叠加装饰元素遮挡交互区域
2. 所有装饰 `pointer-events: none`
3. 装饰颜色必须使用已定义的 CSS 变量
4. 竹子、远山只出现在背景层，不可放入 `app-container` 内
5. 飘落茶叶不超过 4 片

---

## 十五、动效规范

### 15.1 过渡函数

```css
--transition: 0.35s cubic-bezier(0.4, 0, 0.2, 1);
/* 等价于 ease-in-out 的平滑变体 */
```

### 15.2 动效清单

| 动效 | 时长 | 缓动 | 说明 |
|------|------|------|------|
| 页面切换（淡入+上移） | 0.4s | ease-out | `pageIn` 关键帧动画 |
| 卡片悬停上浮 | 0.35s | cubic-bezier | `transform: translateY(-2px)` |
| 按钮/芯片颜色过渡 | 0.35s | cubic-bezier | 所有 hover 态 |
| 云雾漂移 | 20s | ease-in-out | `mistDrift` 循环 |
| 茶叶飘落 | 14s | ease-in-out | `leafFloat` 循环 |

### 15.3 关键帧动画

```css
/* 页面进入 — 唯一的内容层动画 */
@keyframes pageIn {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* 云雾漂移 — 背景氛围 */
@keyframes mistDrift {
  0%, 100% { transform: translateX(0); }
  33%      { transform: translateX(3%); }
  66%      { transform: translateX(-2%); }
}

/* 茶叶飘落 — 背景氛围 */
@keyframes leafFloat {
  0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.06; }
  50%      { transform: translateY(-40px) rotate(15deg); opacity: 0.12; }
}
```

### 15.4 动效使用规则

1. **不要**给列表项添加 `stagger` 动画（会显得拖沓）
2. **不要**在移动端使用 `hover` 以外的复杂动效
3. 背景动画（云雾、茶叶）统一 14~20s 慢速循环，**不可**加速
4. 页面切换统一使用 `pageIn`，不自定义其他入场动画
5. `prefers-reduced-motion` 时禁用背景动效（后续版本实现）

---

## 十六、页面适配

### 16.1 移动端（基准）

```css
.app-container {
  max-width: 480px;
  margin: 0 auto;
}
```

### 16.2 桌面端

```css
@media (min-width: 768px) {
  /* 后续版本补充 */
  /* 建议：app-container 保持 480px 居中，两侧展示更多背景装饰 */
}
```

### 16.3 暗色模式

> 暂不支持。后续版本通过 `prefers-color-scheme` 实现。

---

## 附录 A：CSS 变量完整清单

```css
:root {
  /* === 主色 === */
  --tea-brown:       #8B6914;
  --tea-brown-light: #A6842B;
  --tea-brown-dark:  #6B4F0E;

  /* === 辅助色 === */
  --bamboo-green:    #7BA05B;
  --bamboo-light:    #9DBF7B;
  --bamboo-dark:     #5A7D3E;

  /* === 中性色 === */
  --paper-white:     #F5F0E8;
  --paper-cream:     #EDE5D6;
  --ink-black:       #2C2C2C;
  --ink-gray:        #5A5A5A;
  --ink-light:       #8A8A8A;

  /* === 点缀色 === */
  --amber-tea:       #D4A76A;
  --amber-light:     #E8C88A;
  --porcelain:       #FEFEFA;
  --cinnabar:        #C04040;
  --cinnabar-light:  #D46060;
  --gold-accent:     #C9A84C;

  /* === 半透明 === */
  --mist:            rgba(245,240,232,0.7);

  /* === 阴影 === */
  --shadow-sm:       0 2px 8px rgba(44,44,44,0.08);
  --shadow-md:       0 4px 20px rgba(44,44,44,0.12);
  --shadow-lg:       0 8px 40px rgba(44,44,44,0.16);

  /* === 圆角 === */
  --radius-sm:       8px;
  --radius-md:       16px;
  --radius-lg:       24px;

  /* === 字体 === */
  --font-song:       'Noto Serif SC', 'STSong', 'SimSun', 'Songti SC', serif;
  --font-hei:        'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'Hiragino Sans GB', sans-serif;
  --font-en:         'Playfair Display', 'Georgia', 'Times New Roman', serif;
  --font-ui:         'Inter', 'SF Pro Display', -apple-system, sans-serif;

  /* === 动效 === */
  --transition:      0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 附录 B：文件结构约定

```
src/
├── styles/
│   ├── variables.css      ← 直接复制本规范附录 A 的 CSS 变量
│   ├── reset.css          ← 全局重置
│   ├── typography.css     ← 字体层级
│   ├── components.css     ← 按钮、卡片、标签等组件
│   └── decorations.css    ← 背景装饰（山/竹/雾/叶）
├── pages/
│   ├── Home.tsx           ← 导航页
│   ├── Identify.tsx       ← 拍照识茶
│   ├── Result.tsx         ← 识别结果
│   ├── Flavor.tsx         ← 风味翻译
│   ├── TastingCard.tsx    ← 品鉴卡
│   ├── Knowledge.tsx      ← 知识库
│   ├── Studio.tsx         ← 内容工坊
│   └── Settings.tsx       ← 设置
└── components/
    ├── TopBar.tsx
    ├── BottomNav.tsx
    ├── TeaChip.tsx
    ├── FlavorTag.tsx
    └── ...（按需增加）
```

---

> **版本记录**  
> v1.0 — 2026-07-15 — 基于 demo.html 首次整理，覆盖全部视觉规范
