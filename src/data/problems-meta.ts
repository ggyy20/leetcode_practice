import type { CategoryKey } from "./categories";
import type { Difficulty } from "./types";

export interface ProblemMeta {
  id: number;
  title: string;
  titleEn: string;
  slug: string;
  difficulty: Difficulty;
  category: CategoryKey;
}

// LeetCode Hot 100 全部题目元数据（按官方学习计划顺序）
export const problemsMeta: ProblemMeta[] = [
  // 哈希
  { id: 1, title: "两数之和", titleEn: "Two Sum", slug: "two-sum", difficulty: "easy", category: "hash" },
  { id: 49, title: "字母异位词分组", titleEn: "Group Anagrams", slug: "group-anagrams", difficulty: "medium", category: "hash" },
  { id: 128, title: "最长连续序列", titleEn: "Longest Consecutive Sequence", slug: "longest-consecutive-sequence", difficulty: "medium", category: "hash" },
  // 双指针
  { id: 283, title: "移动零", titleEn: "Move Zeroes", slug: "move-zeroes", difficulty: "easy", category: "two-pointers" },
  { id: 11, title: "盛最多水的容器", titleEn: "Container With Most Water", slug: "container-with-most-water", difficulty: "medium", category: "two-pointers" },
  { id: 15, title: "三数之和", titleEn: "3Sum", slug: "3sum", difficulty: "medium", category: "two-pointers" },
  { id: 42, title: "接雨水", titleEn: "Trapping Rain Water", slug: "trapping-rain-water", difficulty: "hard", category: "two-pointers" },
  // 滑动窗口
  { id: 3, title: "无重复字符的最长子串", titleEn: "Longest Substring Without Repeating Characters", slug: "longest-substring-without-repeating-characters", difficulty: "medium", category: "sliding-window" },
  { id: 438, title: "找到字符串中所有字母异位词", titleEn: "Find All Anagrams in a String", slug: "find-all-anagrams-in-a-string", difficulty: "medium", category: "sliding-window" },
  // 子串
  { id: 560, title: "和为 K 的子数组", titleEn: "Subarray Sum Equals K", slug: "subarray-sum-equals-k", difficulty: "medium", category: "substring" },
  { id: 239, title: "滑动窗口最大值", titleEn: "Sliding Window Maximum", slug: "sliding-window-maximum", difficulty: "hard", category: "substring" },
  { id: 76, title: "最小覆盖子串", titleEn: "Minimum Window Substring", slug: "minimum-window-substring", difficulty: "hard", category: "substring" },
  // 普通数组
  { id: 53, title: "最大子数组和", titleEn: "Maximum Subarray", slug: "maximum-subarray", difficulty: "medium", category: "array" },
  { id: 56, title: "合并区间", titleEn: "Merge Intervals", slug: "merge-intervals", difficulty: "medium", category: "array" },
  { id: 189, title: "轮转数组", titleEn: "Rotate Array", slug: "rotate-array", difficulty: "medium", category: "array" },
  { id: 238, title: "除自身以外数组的乘积", titleEn: "Product of Array Except Self", slug: "product-of-array-except-self", difficulty: "medium", category: "array" },
  { id: 41, title: "缺失的第一个正数", titleEn: "First Missing Positive", slug: "first-missing-positive", difficulty: "hard", category: "array" },
  // 矩阵
  { id: 73, title: "矩阵置零", titleEn: "Set Matrix Zeroes", slug: "set-matrix-zeroes", difficulty: "medium", category: "matrix" },
  { id: 54, title: "螺旋矩阵", titleEn: "Spiral Matrix", slug: "spiral-matrix", difficulty: "medium", category: "matrix" },
  { id: 48, title: "旋转图像", titleEn: "Rotate Image", slug: "rotate-image", difficulty: "medium", category: "matrix" },
  { id: 240, title: "搜索二维矩阵 II", titleEn: "Search a 2D Matrix II", slug: "search-a-2d-matrix-ii", difficulty: "medium", category: "matrix" },
  // 链表
  { id: 160, title: "相交链表", titleEn: "Intersection of Two Linked Lists", slug: "intersection-of-two-linked-lists", difficulty: "easy", category: "linked-list" },
  { id: 206, title: "反转链表", titleEn: "Reverse Linked List", slug: "reverse-linked-list", difficulty: "easy", category: "linked-list" },
  { id: 234, title: "回文链表", titleEn: "Palindrome Linked List", slug: "palindrome-linked-list", difficulty: "easy", category: "linked-list" },
  { id: 141, title: "环形链表", titleEn: "Linked List Cycle", slug: "linked-list-cycle", difficulty: "easy", category: "linked-list" },
  { id: 142, title: "环形链表 II", titleEn: "Linked List Cycle II", slug: "linked-list-cycle-ii", difficulty: "medium", category: "linked-list" },
  { id: 21, title: "合并两个有序链表", titleEn: "Merge Two Sorted Lists", slug: "merge-two-sorted-lists", difficulty: "easy", category: "linked-list" },
  { id: 2, title: "两数相加", titleEn: "Add Two Numbers", slug: "add-two-numbers", difficulty: "medium", category: "linked-list" },
  { id: 19, title: "删除链表的倒数第 N 个结点", titleEn: "Remove Nth Node From End of List", slug: "remove-nth-node-from-end-of-list", difficulty: "medium", category: "linked-list" },
  { id: 24, title: "两两交换链表中的节点", titleEn: "Swap Nodes in Pairs", slug: "swap-nodes-in-pairs", difficulty: "medium", category: "linked-list" },
  { id: 25, title: "K 个一组翻转链表", titleEn: "Reverse Nodes in k-Group", slug: "reverse-nodes-in-k-group", difficulty: "hard", category: "linked-list" },
  { id: 138, title: "随机链表的复制", titleEn: "Copy List with Random Pointer", slug: "copy-list-with-random-pointer", difficulty: "medium", category: "linked-list" },
  { id: 148, title: "排序链表", titleEn: "Sort List", slug: "sort-list", difficulty: "medium", category: "linked-list" },
  { id: 23, title: "合并 K 个升序链表", titleEn: "Merge k Sorted Lists", slug: "merge-k-sorted-lists", difficulty: "hard", category: "linked-list" },
  { id: 146, title: "LRU 缓存", titleEn: "LRU Cache", slug: "lru-cache", difficulty: "medium", category: "linked-list" },
  // 二叉树
  { id: 94, title: "二叉树的中序遍历", titleEn: "Binary Tree Inorder Traversal", slug: "binary-tree-inorder-traversal", difficulty: "easy", category: "tree" },
  { id: 104, title: "二叉树的最大深度", titleEn: "Maximum Depth of Binary Tree", slug: "maximum-depth-of-binary-tree", difficulty: "easy", category: "tree" },
  { id: 226, title: "翻转二叉树", titleEn: "Invert Binary Tree", slug: "invert-binary-tree", difficulty: "easy", category: "tree" },
  { id: 101, title: "对称二叉树", titleEn: "Symmetric Tree", slug: "symmetric-tree", difficulty: "easy", category: "tree" },
  { id: 543, title: "二叉树的直径", titleEn: "Diameter of Binary Tree", slug: "diameter-of-binary-tree", difficulty: "easy", category: "tree" },
  { id: 102, title: "二叉树的层序遍历", titleEn: "Binary Tree Level Order Traversal", slug: "binary-tree-level-order-traversal", difficulty: "medium", category: "tree" },
  { id: 108, title: "将有序数组转换为二叉搜索树", titleEn: "Convert Sorted Array to Binary Search Tree", slug: "convert-sorted-array-to-binary-search-tree", difficulty: "easy", category: "tree" },
  { id: 98, title: "验证二叉搜索树", titleEn: "Validate Binary Search Tree", slug: "validate-binary-search-tree", difficulty: "medium", category: "tree" },
  { id: 230, title: "二叉搜索树中第 K 小的元素", titleEn: "Kth Smallest Element in a BST", slug: "kth-smallest-element-in-a-bst", difficulty: "medium", category: "tree" },
  { id: 199, title: "二叉树的右视图", titleEn: "Binary Tree Right Side View", slug: "binary-tree-right-side-view", difficulty: "medium", category: "tree" },
  { id: 114, title: "二叉树展开为链表", titleEn: "Flatten Binary Tree to Linked List", slug: "flatten-binary-tree-to-linked-list", difficulty: "medium", category: "tree" },
  { id: 105, title: "从前序与中序遍历序列构造二叉树", titleEn: "Construct Binary Tree from Preorder and Inorder Traversal", slug: "construct-binary-tree-from-preorder-and-inorder-traversal", difficulty: "medium", category: "tree" },
  { id: 437, title: "路径总和 III", titleEn: "Path Sum III", slug: "path-sum-iii", difficulty: "medium", category: "tree" },
  { id: 236, title: "二叉树的最近公共祖先", titleEn: "Lowest Common Ancestor of a Binary Tree", slug: "lowest-common-ancestor-of-a-binary-tree", difficulty: "medium", category: "tree" },
  { id: 124, title: "二叉树中的最大路径和", titleEn: "Binary Tree Maximum Path Sum", slug: "binary-tree-maximum-path-sum", difficulty: "hard", category: "tree" },
  // 图论
  { id: 200, title: "岛屿数量", titleEn: "Number of Islands", slug: "number-of-islands", difficulty: "medium", category: "graph" },
  { id: 994, title: "腐烂的橘子", titleEn: "Rotting Oranges", slug: "rotting-oranges", difficulty: "medium", category: "graph" },
  { id: 207, title: "课程表", titleEn: "Course Schedule", slug: "course-schedule", difficulty: "medium", category: "graph" },
  { id: 208, title: "实现 Trie (前缀树)", titleEn: "Implement Trie (Prefix Tree)", slug: "implement-trie-prefix-tree", difficulty: "medium", category: "graph" },
  // 回溯
  { id: 46, title: "全排列", titleEn: "Permutations", slug: "permutations", difficulty: "medium", category: "backtracking" },
  { id: 78, title: "子集", titleEn: "Subsets", slug: "subsets", difficulty: "medium", category: "backtracking" },
  { id: 17, title: "电话号码的字母组合", titleEn: "Letter Combinations of a Phone Number", slug: "letter-combinations-of-a-phone-number", difficulty: "medium", category: "backtracking" },
  { id: 39, title: "组合总和", titleEn: "Combination Sum", slug: "combination-sum", difficulty: "medium", category: "backtracking" },
  { id: 22, title: "括号生成", titleEn: "Generate Parentheses", slug: "generate-parentheses", difficulty: "medium", category: "backtracking" },
  { id: 79, title: "单词搜索", titleEn: "Word Search", slug: "word-search", difficulty: "medium", category: "backtracking" },
  { id: 131, title: "分割回文串", titleEn: "Palindrome Partitioning", slug: "palindrome-partitioning", difficulty: "medium", category: "backtracking" },
  { id: 51, title: "N 皇后", titleEn: "N-Queens", slug: "n-queens", difficulty: "hard", category: "backtracking" },
  // 二分查找
  { id: 35, title: "搜索插入位置", titleEn: "Search Insert Position", slug: "search-insert-position", difficulty: "easy", category: "binary-search" },
  { id: 74, title: "搜索二维矩阵", titleEn: "Search a 2D Matrix", slug: "search-a-2d-matrix", difficulty: "medium", category: "binary-search" },
  { id: 34, title: "在排序数组中查找元素的第一个和最后一个位置", titleEn: "Find First and Last Position of Element in Sorted Array", slug: "find-first-and-last-position-of-element-in-sorted-array", difficulty: "medium", category: "binary-search" },
  { id: 33, title: "搜索旋转排序数组", titleEn: "Search in Rotated Sorted Array", slug: "search-in-rotated-sorted-array", difficulty: "medium", category: "binary-search" },
  { id: 153, title: "寻找旋转排序数组中的最小值", titleEn: "Find Minimum in Rotated Sorted Array", slug: "find-minimum-in-rotated-sorted-array", difficulty: "medium", category: "binary-search" },
  { id: 4, title: "寻找两个正序数组的中位数", titleEn: "Median of Two Sorted Arrays", slug: "median-of-two-sorted-arrays", difficulty: "hard", category: "binary-search" },
  // 栈
  { id: 20, title: "有效的括号", titleEn: "Valid Parentheses", slug: "valid-parentheses", difficulty: "easy", category: "stack" },
  { id: 155, title: "最小栈", titleEn: "Min Stack", slug: "min-stack", difficulty: "medium", category: "stack" },
  { id: 394, title: "字符串解码", titleEn: "Decode String", slug: "decode-string", difficulty: "medium", category: "stack" },
  { id: 739, title: "每日温度", titleEn: "Daily Temperatures", slug: "daily-temperatures", difficulty: "medium", category: "stack" },
  { id: 84, title: "柱状图中最大的矩形", titleEn: "Largest Rectangle in Histogram", slug: "largest-rectangle-in-histogram", difficulty: "hard", category: "stack" },
  // 堆
  { id: 215, title: "数组中的第 K 个最大元素", titleEn: "Kth Largest Element in an Array", slug: "kth-largest-element-in-an-array", difficulty: "medium", category: "heap" },
  { id: 347, title: "前 K 个高频元素", titleEn: "Top K Frequent Elements", slug: "top-k-frequent-elements", difficulty: "medium", category: "heap" },
  { id: 295, title: "数据流的中位数", titleEn: "Find Median from Data Stream", slug: "find-median-from-data-stream", difficulty: "hard", category: "heap" },
  // 贪心算法
  { id: 121, title: "买卖股票的最佳时机", titleEn: "Best Time to Buy and Sell Stock", slug: "best-time-to-buy-and-sell-stock", difficulty: "easy", category: "greedy" },
  { id: 55, title: "跳跃游戏", titleEn: "Jump Game", slug: "jump-game", difficulty: "medium", category: "greedy" },
  { id: 45, title: "跳跃游戏 II", titleEn: "Jump Game II", slug: "jump-game-ii", difficulty: "medium", category: "greedy" },
  { id: 763, title: "划分字母区间", titleEn: "Partition Labels", slug: "partition-labels", difficulty: "medium", category: "greedy" },
  // 动态规划
  { id: 70, title: "爬楼梯", titleEn: "Climbing Stairs", slug: "climbing-stairs", difficulty: "easy", category: "dp" },
  { id: 118, title: "杨辉三角", titleEn: "Pascal's Triangle", slug: "pascals-triangle", difficulty: "easy", category: "dp" },
  { id: 198, title: "打家劫舍", titleEn: "House Robber", slug: "house-robber", difficulty: "medium", category: "dp" },
  { id: 279, title: "完全平方数", titleEn: "Perfect Squares", slug: "perfect-squares", difficulty: "medium", category: "dp" },
  { id: 322, title: "零钱兑换", titleEn: "Coin Change", slug: "coin-change", difficulty: "medium", category: "dp" },
  { id: 139, title: "单词拆分", titleEn: "Word Break", slug: "word-break", difficulty: "medium", category: "dp" },
  { id: 300, title: "最长递增子序列", titleEn: "Longest Increasing Subsequence", slug: "longest-increasing-subsequence", difficulty: "medium", category: "dp" },
  { id: 152, title: "乘积最大子数组", titleEn: "Maximum Product Subarray", slug: "maximum-product-subarray", difficulty: "medium", category: "dp" },
  { id: 416, title: "分割等和子集", titleEn: "Partition Equal Subset Sum", slug: "partition-equal-subset-sum", difficulty: "medium", category: "dp" },
  { id: 32, title: "最长有效括号", titleEn: "Longest Valid Parentheses", slug: "longest-valid-parentheses", difficulty: "hard", category: "dp" },
  // 多维动态规划
  { id: 62, title: "不同路径", titleEn: "Unique Paths", slug: "unique-paths", difficulty: "medium", category: "multi-dim-dp" },
  { id: 64, title: "最小路径和", titleEn: "Minimum Path Sum", slug: "minimum-path-sum", difficulty: "medium", category: "multi-dim-dp" },
  { id: 5, title: "最长回文子串", titleEn: "Longest Palindromic Substring", slug: "longest-palindromic-substring", difficulty: "medium", category: "multi-dim-dp" },
  { id: 1143, title: "最长公共子序列", titleEn: "Longest Common Subsequence", slug: "longest-common-subsequence", difficulty: "medium", category: "multi-dim-dp" },
  { id: 72, title: "编辑距离", titleEn: "Edit Distance", slug: "edit-distance", difficulty: "medium", category: "multi-dim-dp" },
  // 技巧
  { id: 136, title: "只出现一次的数字", titleEn: "Single Number", slug: "single-number", difficulty: "easy", category: "tech" },
  { id: 169, title: "多数元素", titleEn: "Majority Element", slug: "majority-element", difficulty: "easy", category: "tech" },
  { id: 75, title: "颜色分类", titleEn: "Sort Colors", slug: "sort-colors", difficulty: "medium", category: "tech" },
  { id: 31, title: "下一个排列", titleEn: "Next Permutation", slug: "next-permutation", difficulty: "medium", category: "tech" },
  { id: 287, title: "寻找重复数", titleEn: "Find the Duplicate Number", slug: "find-the-duplicate-number", difficulty: "medium", category: "tech" },
];
