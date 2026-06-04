import { problemsMeta, type ProblemMeta } from "./problems-meta";
import { problems as detailedProblems } from "./problems-detailed";
import type { Problem } from "./types";

const detailedMap = new Map<number, Problem>(detailedProblems.map((p) => [p.id, p]));

// 占位：未编写详细讲解的题目，提供基础结构
function makePlaceholder(meta: ProblemMeta): Problem {
  return {
    id: meta.id,
    title: meta.title,
    titleEn: meta.titleEn,
    slug: meta.slug,
    difficulty: meta.difficulty,
    category: meta.category,
    leetcodeUrl: `https://leetcode.cn/problems/${meta.slug}/`,
    description: `> 该题目讲解正在补充中。请先到 [LeetCode 原题](https://leetcode.cn/problems/${meta.slug}/) 阅读完整题面。\n\n这是一道**${meta.titleEn}**类问题，常规做法已收录在该分类的"最优思路"卡片中。`,
    approachOneLiner: "讲解整理中：建议先尝试用对应分类的核心模板自行实现一遍。",
    approach: `**讲解持续更新中。**\n\n建议从该题所属分类的核心模板入手：\n- 仔细阅读题目限制；\n- 根据数据规模估算可承受复杂度；\n- 选择匹配该规模的算法范式（贪心 / DP / 双指针 / 哈希 等）。`,
    complexity: { time: "—", space: "—", note: "请参考 LeetCode 原题题解。" },
    code: [
      { language: "java", code: `// ${meta.titleEn} — 代码持续整理中\nclass Solution {\n    // TODO: implement\n}` },
      { language: "python", code: `# ${meta.titleEn} — 代码持续整理中\nclass Solution:\n    pass` },
      { language: "cpp", code: `// ${meta.titleEn} — 代码持续整理中\nclass Solution {\npublic:\n};` },
      { language: "javascript", code: `// ${meta.titleEn} — 代码持续整理中\n` },
      { language: "go", code: `// ${meta.titleEn} — 代码持续整理中\n` },
    ],
  };
}

export const allProblems: Problem[] = problemsMeta.map((m) =>
  detailedMap.has(m.id) ? detailedMap.get(m.id)! : makePlaceholder(m),
);

export const problemById = new Map<number, Problem>(allProblems.map((p) => [p.id, p]));

export function getProblemsByCategory(category: string): Problem[] {
  return allProblems.filter((p) => p.category === category);
}

export function isDetailed(id: number): boolean {
  return detailedMap.has(id);
}

export type { Problem };
