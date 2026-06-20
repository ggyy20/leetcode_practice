import { problemsMeta, type ProblemMeta } from "./problems-meta";
import type { Problem, ProblemDetail, ProblemFull } from "./types";
import type { CategoryKey } from "./categories";

// 轻量元数据：首页、题单、导航只需要这些字段
export const allProblems: ProblemMeta[] = problemsMeta;

export const problemById = new Map<number, ProblemMeta>(
  allProblems.map((p) => [p.id, p]),
);

export function getProblemsByCategory(category: string): ProblemMeta[] {
  return allProblems.filter((p) => p.category === category);
}

// 分类详情模块的动态加载器
const loaders: Record<CategoryKey, () => Promise<{ problems: Problem[] }>> = {
  hash: () => import("./detailed/hash"),
  "two-pointers": () => import("./detailed/two-pointers"),
  "sliding-window": () => import("./detailed/sliding-window"),
  substring: () => import("./detailed/substring"),
  array: () => import("./detailed/array"),
  matrix: () => import("./detailed/matrix"),
  "linked-list": () => import("./detailed/linked-list"),
  tree: () => import("./detailed/tree"),
  graph: () => import("./detailed/graph"),
  backtracking: () => import("./detailed/backtracking"),
  "binary-search": () => import("./detailed/binary-search"),
  stack: () => import("./detailed/stack"),
  heap: () => import("./detailed/heap"),
  greedy: () => import("./detailed/greedy"),
  dp: () => import("./detailed/dp"),
  "multi-dim-dp": () => import("./detailed/multi-dim-dp"),
  tech: () => import("./detailed/tech"),
};

const detailCache = new Map<number, ProblemDetail>();

export async function loadProblemDetail(
  id: number,
  category: CategoryKey,
): Promise<ProblemDetail | null> {
  const loader = loaders[category];
  if (!loader) return null;

  if (detailCache.has(id)) return detailCache.get(id)!;

  try {
    const mod = await loader();
    const found = mod.problems.find((p) => p.id === id);
    if (!found) return null;

    const detail: ProblemDetail = {
      leetcodeUrl: found.leetcodeUrl,
      description: found.description,
      approachOneLiner: found.approachOneLiner,
      approach: found.approach,
      complexity: found.complexity,
      code: found.code,
      related: found.related,
    };

    detailCache.set(id, detail);
    return detail;
  } catch {
    return null;
  }
}

export function isDetailed(id: number): boolean {
  const meta = problemById.get(id);
  if (!meta) return false;
  return meta.category in loaders;
}

export function makePlaceholder(meta: ProblemMeta): ProblemFull {
  return {
    ...meta,
    leetcodeUrl: `https://leetcode.cn/problems/${meta.slug}/`,
    description: `> 该题目讲解正在补充中。请先到 [LeetCode 原题](https://leetcode.cn/problems/${meta.slug}/) 阅读完整题面。\n\n这是一道**${meta.titleEn}**类问题，常规做法已收录在该分类的"最优思路"卡片中。`,
    approachOneLiner:
      "讲解整理中：建议先尝试用对应分类的核心模板自行实现一遍。",
    approach: `**讲解持续更新中。**\n\n建议从该题所属分类的核心模板入手：\n- 仔细阅读题目限制；\n- 根据数据规模估算可承受复杂度；\n- 选择匹配该规模的算法范式（贪心 / DP / 双指针 / 哈希 等）。`,
    complexity: {
      time: "—",
      space: "—",
      note: "请参考 LeetCode 原题题解。",
    },
    code: [
      {
        language: "java",
        code: `// ${meta.titleEn} — 代码持续整理中\nclass Solution {\n    // TODO: implement\n}`,
      },
      {
        language: "python",
        code: `# ${meta.titleEn} — 代码持续整理中\nclass Solution:\n    pass`,
      },
      {
        language: "cpp",
        code: `// ${meta.titleEn} — 代码持续整理中\nclass Solution {\npublic:\n};`,
      },
      {
        language: "javascript",
        code: `// ${meta.titleEn} — 代码持续整理中\n`,
      },
      {
        language: "go",
        code: `// ${meta.titleEn} — 代码持续整理中\n`,
      },
    ],
  };
}

export type { ProblemMeta, ProblemDetail, ProblemFull };
