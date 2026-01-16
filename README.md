<div align="center">
  <h1>👣 脚相大冒险 - AI 娱乐实验室</h1>
  <p>上传脚的照片，AI 实验室为您生成基于几何学的神秘性格研究报告</p>
</div>

## ✨ 项目简介

脚相大冒险是一个纯娱乐性质的 AI 应用，用户上传足部照片后，系统会通过 AI 分析生成一份有趣的性格研究报告。报告包含性格特征分析、适配度评分、专属金句等内容，所有结果仅供娱乐，切勿当真。

### 核心特性

- 🎨 **精美 UI 设计**：渐变色彩、毛玻璃效果、流畅动画
- 🧪 **趣味分析**：AI 生成性格画像、适配度评分、专属金句
- 🔒 **隐私优先**：纯客户端处理，无需登录，数据不上传服务器
- 🎭 **幽默风格**：轻松有趣的文案和互动体验
- 📱 **移动端优先**：响应式设计，完美适配各种屏幕

## 🛠 技术栈

- **框架**: React 19 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS 4.x
- **AI 服务**: Google Generative AI (@google/genai)
- **图标**: Lucide React

## 📦 安装与运行

### 环境要求

- Node.js 18+

### 快速开始

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd foot-ai-pastime
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置 API Key**

   创建 `.env.local` 文件：
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

   获取 API Key：https://ai.google.dev/

4. **启动开发服务器**
   ```bash
   npm run dev
   ```

   访问 http://localhost:3000

5. **生产构建**
   ```bash
   npm run build
   ```

6. **预览构建结果**
   ```bash
   npm run preview
   ```

## 📁 项目结构

```
foot-ai-pastime/
├── App.tsx                    # 主应用组件
├── types.ts                   # TypeScript 类型定义
├── services/                  # 业务逻辑服务
│   └── footReportService.js   # 脚相报告生成服务
├── ai/                        # AI 相关配置
│   ├── config.js              # AI 配置
│   ├── prompts/               # 提示词
│   └── providers/            # AI 提供者（真实/模拟）
├── pages/                     # 页面组件
├── index.tsx                  # 应用入口
└── tailwind.config.js         # Tailwind 配置
```

## 🎨 代码风格

- **组件命名**: PascalCase（如 `FootAnalysis`）
- **函数/变量**: camelCase（如 `generateFootReport`）
- **事件处理**: handle 前缀（如 `handleFileChange`）
- **类型定义**: 严格的 TypeScript 类型检查
- **注释**: JSDoc 用于导出函数，用户界面使用中文

## 🔒 免责声明

本项目仅供娱乐使用，AI 生成的性格分析结果纯属虚构，不代表任何科学依据。请勿将结果作为重要决策依据。

## 📄 许可证

MIT
