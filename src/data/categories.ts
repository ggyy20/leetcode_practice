export type CategoryKey =
  | "hash"
  | "two-pointers"
  | "sliding-window"
  | "substring"
  | "array"
  | "matrix"
  | "linked-list"
  | "tree"
  | "graph"
  | "backtracking"
  | "binary-search"
  | "stack"
  | "heap"
  | "greedy"
  | "dp"
  | "multi-dim-dp"
  | "tech";

export interface Category {
  key: CategoryKey;
  title: string;
  subtitle: string;
  description: string;
  order: number;
}

export const categories: Category[] = [
  { key: "hash", title: "哈希", subtitle: "Hash", description: "用空间换时间，O(1) 查询、配对、计数。", order: 1 },
  { key: "two-pointers", title: "双指针", subtitle: "Two Pointers", description: "首尾或快慢两指针协同推进，线性扫描。", order: 2 },
  { key: "sliding-window", title: "滑动窗口", subtitle: "Sliding Window", description: "维护合法区间，左右指针单调推进。", order: 3 },
  { key: "substring", title: "子串", subtitle: "Substring", description: "前缀和、计数与窗口的组合，处理子串问题。", order: 4 },
  { key: "array", title: "普通数组", subtitle: "Array", description: "遍历、模拟、扫描线、原地交换等数组技巧。", order: 5 },
  { key: "matrix", title: "矩阵", subtitle: "Matrix", description: "二维遍历、旋转、置零、螺旋等矩阵操作。", order: 6 },
  { key: "linked-list", title: "链表", subtitle: "Linked List", description: "指针操作的艺术，常用虚头与快慢指针。", order: 7 },
  { key: "tree", title: "二叉树", subtitle: "Binary Tree", description: "递归、层序与回溯遍历，构造与查询。", order: 8 },
  { key: "graph", title: "图论", subtitle: "Graph", description: "DFS/BFS、并查集、拓扑排序与最短路。", order: 9 },
  { key: "backtracking", title: "回溯", subtitle: "Backtracking", description: "选择—探索—撤销，组合、排列、子集与划分。", order: 10 },
  { key: "binary-search", title: "二分查找", subtitle: "Binary Search", description: "在单调结构中折半搜索，缩小可行域。", order: 11 },
  { key: "stack", title: "栈", subtitle: "Stack", description: "括号匹配、单调栈与表达式求值。", order: 12 },
  { key: "heap", title: "堆", subtitle: "Heap", description: "优先队列处理 Top-K、流中位数等问题。", order: 13 },
  { key: "greedy", title: "贪心算法", subtitle: "Greedy", description: "局部最优 → 全局最优，需可证明性。", order: 14 },
  { key: "dp", title: "动态规划", subtitle: "DP", description: "用最优子结构与状态转移避免重复求解。", order: 15 },
  { key: "multi-dim-dp", title: "多维动态规划", subtitle: "Multi-Dim DP", description: "二维或更高维状态，路径、区间、背包类。", order: 16 },
  { key: "tech", title: "技巧", subtitle: "Tech", description: "位运算、数学构造与脑筋急转弯式技巧题。", order: 17 },
];

export const categoryMap: Record<CategoryKey, Category> = categories.reduce(
  (acc, c) => ({ ...acc, [c.key]: c }),
  {} as Record<CategoryKey, Category>,
);
