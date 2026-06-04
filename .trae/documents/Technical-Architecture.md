# LeetCode Hot 100 讲解网站 - 技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A["用户浏览器"] --> B["React SPA 前端"]
    B --> C["静态题库数据 (TS Modules)"]
    B --> D["LocalStorage 学习进度"]
    B --> E["Markdown 渲染器"]
    B --> F["代码高亮 (Shiki)"]
```

应用为纯前端单页应用（SPA），无后端服务。所有题目数据以 TypeScript 模块形式打包在前端 bundle 内，构建时静态化；用户的学习进度（已学习题目）存于浏览器 LocalStorage。

## 2. 技术说明
- **前端框架**：React@18 + TypeScript + Vite
- **初始化工具**：Vite (`npm create vite@latest -- --template react-ts`)
- **样式方案**：Tailwind CSS@3 + CSS Variables（用于主题色）
- **路由**：react-router-dom@6
- **动画**：framer-motion（页面转场、进度条、卡片悬浮微交互）
- **图标**：lucide-react
- **代码编辑器**：@monaco-editor/react（题目详情页"编码模式"使用，仅编辑、不运行）
- **代码高亮**：shiki（构建期）+ react-syntax-highlighter（运行时回退）
- **Markdown 渲染**：react-markdown + remark-gfm
- **字体**：通过 Google Fonts 引入 Fraunces / Inter Tight / JetBrains Mono
- **状态管理**：Zustand（轻量管理学习进度、主题、筛选状态）
- **后端**：无
- **数据库**：无（前端 LocalStorage 持久化用户进度）

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| `/` | 首页：英雄区 + 分类卡片 + 学习进度概览 |
| `/problems` | 题目列表页（支持 query 参数 `?category=&difficulty=&q=`） |
| `/problems/:id` | 题目详情页，按题号路由 |
| `/about` | 关于页 |
| `*` | 404 页面 |

## 4. API 定义
本项目无后端 API。所有数据通过 TS 模块在构建时静态导入。核心数据类型如下：

```typescript
type Difficulty = 'easy' | 'medium' | 'hard';

type CategoryKey =
  | 'hash' | 'two-pointers' | 'sliding-window' | 'substring'
  | 'array' | 'matrix' | 'linked-list' | 'tree' | 'graph'
  | 'backtracking' | 'binary-search' | 'stack' | 'heap'
  | 'greedy' | 'dp' | 'multi-dim-dp' | 'tech';

interface Category {
  key: CategoryKey;
  title: string;        // 中文名
  subtitle: string;     // 英文名
  description: string;  // 该分类核心思想
}

interface CodeSnippet {
  language: 'java' | 'python' | 'cpp' | 'javascript' | 'go';
  code: string;
}

interface Problem {
  id: number;             // LeetCode 题号
  title: string;          // 中文标题
  titleEn: string;        // 英文标题
  slug: string;           // URL slug
  difficulty: Difficulty;
  category: CategoryKey;
  description: string;    // markdown
  approachOneLiner: string; // 右栏顶部"一句话最优思路"
  approach: string;       // markdown 思路详细讲解（可放左栏或拓展阅读）
  complexity: { time: string; space: string; note?: string };
  code: CodeSnippet[];
  related?: number[];     // 相关题目题号
  leetcodeUrl: string;
}
```

LocalStorage 存储结构：

```typescript
interface LearningState {
  learned: number[];                 // 已学题目 id
  lastVisited?: number;
  theme: 'dark' | 'light';
  panelVisibility: Record<number, { approach: boolean; code: boolean }>; // 每题右栏卡片显隐
  drafts: Record<number, Record<string, string>>; // 每题各语言的编辑草稿
}
```

## 5. 文件结构
```
src/
  ├── main.tsx
  ├── App.tsx
  ├── routes.tsx
  ├── components/
  │   ├── Layout.tsx
  │   ├── NavBar.tsx
  │   ├── Footer.tsx
  │   ├── ProblemCard.tsx
  │   ├── DifficultyBadge.tsx
  │   ├── CategoryCard.tsx
  │   ├── CodeTabs.tsx
  │   ├── CollapsiblePanel.tsx
  │   ├── CodeEditor.tsx
  │   ├── ProgressRing.tsx
  │   └── SearchBox.tsx
  ├── pages/
  │   ├── Home.tsx
  │   ├── ProblemList.tsx
  │   ├── ProblemDetail.tsx
  │   ├── About.tsx
  │   └── NotFound.tsx
  ├── data/
  │   ├── categories.ts
  │   └── problems/
  │       ├── index.ts
  │       └── 0001-two-sum.ts ... 等
  ├── store/
  │   └── useLearningStore.ts
  ├── styles/
  │   └── globals.css
  └── utils/
      └── highlight.ts
```

## 6. 数据模型
本项目无数据库，仅在前端管理 LocalStorage：

```mermaid
erDiagram
    PROBLEM ||--o{ CODE_SNIPPET : contains
    PROBLEM }o--|| CATEGORY : "belongs to"
    USER_PROGRESS ||--o{ PROBLEM : "marked learned"

    PROBLEM {
        int id
        string title
        string slug
        string difficulty
        string category
        string description
        string approach
    }
    CATEGORY {
        string key
        string title
    }
    CODE_SNIPPET {
        string language
        string code
    }
    USER_PROGRESS {
        int[] learned
        string theme
    }
```

## 7. 性能与可访问性
- 题目数据按需 lazy 导入，详情页按题目代码分割（dynamic import）
- 路由级 React.lazy + Suspense
- 颜色对比度满足 WCAG AA
- 键盘可访问：Tab 顺序、focus-visible 样式
- SEO：每页独立 `<title>` 与 `<meta>`

