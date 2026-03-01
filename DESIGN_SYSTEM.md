# 设计系统 (CSS 变量与组件规范)

## 1. 颜色变量
- --bg: #f5f5f7
- --surface: #ffffff
- --text: #1d1d1f
- --muted: #6e6e73
- --line: #e5e5ea
- --accent: #0071e3
- --accent-2: #0a84ff
- --shadow: 0 18px 40px rgba(0, 0, 0, 0.08)

## 2. 字体
- 主标题: Newsreader 500/700
- 正文: Manrope 300/400/600/700

## 3. 圆角与间距
- 基础圆角: 18px
- 按钮圆角: 999px
- 区块间距: 24px

## 4. 组件规范
### 4.1 Button
- 样式: `.btn`, `.btn.primary`
- 对齐: `inline-flex` + `align-items/justify-content: center`

### 4.2 Card
- 背景: `--surface`
- 边框: 1px solid `--line`
- 圆角: `--radius`
- 阴影: `--shadow`

### 4.3 Badge
- 轻量背景 + 文字强调
- 类型: high/mid/done

### 4.4 Section Head
- 左侧: icon-pill + 标题
- 右侧: 简短说明

### 4.5 Task Item
- 左侧: 标题 + 元信息
- 右侧: 主要/次要操作

## 5. 图标体系
- 统一采用 1.5px 线性 SVG
- icon-pill: 28px 圆角矩形
- 图标色: #3b5bfd
