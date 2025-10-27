# 🎨 ProseMirror PPT编辑器

一个使用Vite + ProseMirror实现的类似PowerPoint的幻灯片编辑器。

## ✨ 功能特点

- **幻灯片结构**: 文档由多个独立的幻灯片(slide)组成
- **可编辑区域**: 每个幻灯片包含标题和内容两个可编辑区域
- **编辑限制**: 无法在幻灯片之间插入光标，保持幻灯片的完整性
- **选择删除**: 点击幻灯片边缘选中整个幻灯片，按Delete/Backspace删除
- **美观UI**: 每个幻灯片使用渐变色背景，hover效果
- **键盘快捷键**: Cmd/Ctrl+Enter快速添加新幻灯片

## 📁 项目结构

```text
pm-demo/
├── index.html          # 入口HTML文件(包含样式)
├── package.json        # 项目依赖配置
├── vite.config.js      # Vite配置文件
└── src/
    ├── main.js         # 编辑器初始化代码
    ├── schema.js       # ProseMirror schema定义
    └── slidePlugin.js  # 幻灯片特殊行为插件
```

## 📝 Schema说明

实现了一个PPT风格的文档结构：

```text
doc
└── slide+ (一个或多个幻灯片)
    ├── slide_title (标题区域)
    │   └── paragraph
    │       └── text
    └── slide_content (内容区域)
        └── paragraph+
            └── text
```

节点类型：

- **doc**: 文档根节点，只能包含slide
- **slide**: 幻灯片节点，包含标题和内容，设置为isolating防止跨幻灯片操作
- **slide_title**: 标题区域，只包含一个段落
- **slide_content**: 内容区域，可包含多个段落
- **paragraph**: 段落节点
- **text**: 文本节点

## 🚀 运行项目

**1. 安装依赖：**

```bash
npm install
```

**2. 启动开发服务器：**

```bash
npm run dev
```

**3. 构建生产版本：**

```bash
npm run build
```

## ⌨️ 快捷键

- **Cmd/Ctrl + Enter**: 添加新幻灯片
- **Delete/Backspace**: 删除选中的幻灯片
- 或在控制台使用 `window.addSlide()` 添加新幻灯片

## 🎯 使用说明

1. **编辑内容**: 点击标题或内容区域直接编辑
2. **选中幻灯片**: 点击幻灯片的边缘(非文字区域)选中整个幻灯片
3. **删除幻灯片**: 选中幻灯片后按Delete或Backspace键删除
4. **添加幻灯片**: 使用Cmd/Ctrl+Enter快捷键

## 🛠️ 技术栈

- **Vite**: 现代化前端构建工具
- **ProseMirror**: 强大的富文本编辑器框架
  - prosemirror-model: 文档模型定义
  - prosemirror-state: 编辑器状态管理
  - prosemirror-view: 编辑器视图层
  - prosemirror-keymap: 键盘快捷键支持

## 🔧 核心实现

### 1. Schema设计

使用`isolating`属性确保幻灯片的完整性，防止跨幻灯片的选择和编辑操作。

### 2. 插件系统

- **slidePlugin**: 处理幻灯片的特殊行为
  - 拦截Delete/Backspace键处理幻灯片删除
  - 提供选中幻灯片的视觉反馈
  - 处理点击边缘选中幻灯片的交互

### 3. 样式系统

每个幻灯片使用CSS渐变色背景，通过`:nth-child`选择器为不同位置的幻灯片提供不同的配色方案。
