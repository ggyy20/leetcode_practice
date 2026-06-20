import type { Problem } from "../types";

export const problems: Problem[] = [
  {
    id: 62,
    title: "不同路径",
    titleEn: "Unique Paths",
    slug: "unique-paths",
    difficulty: "medium",
    category: "multi-dim-dp",
    leetcodeUrl: "https://leetcode.cn/problems/unique-paths/",
    description: `一个机器人位于 m x n 网格的左上角，每一步只能向下或向右移动。问机器人到达右下角共有多少条不同的路径？`,
    approachOneLiner: "二维 DP：dp[i][j] = dp[i-1][j] + dp[i][j-1]。",
    approach: `状态：\`dp[i][j]\` 表示到达 (i,j) 的路径数；
- 第一行第一列均为 1；
- 转移：\`dp[i][j] = dp[i-1][j] + dp[i][j-1]\`；
- 可滚动数组优化为 O(n)。`,
    complexity: { time: "O(mn)", space: "O(n)" },
    code: [
      { language: "java", code: `class Solution {\n    public int uniquePaths(int m, int n) {\n        int[] dp = new int[n];\n        Arrays.fill(dp, 1);\n        for (int i = 1; i < m; i++)\n            for (int j = 1; j < n; j++)\n                dp[j] += dp[j-1];\n        return dp[n-1];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def uniquePaths(self, m, n):\n        dp = [1] * n\n        for i in range(1, m):\n            for j in range(1, n):\n                dp[j] += dp[j-1]\n        return dp[-1]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int uniquePaths(int m, int n) {\n        vector<int> dp(n, 1);\n        for (int i = 1; i < m; i++)\n            for (int j = 1; j < n; j++)\n                dp[j] += dp[j-1];\n        return dp[n-1];\n    }\n};` },
      { language: "javascript", code: `const uniquePaths = function(m, n) {\n    const dp = new Array(n).fill(1);\n    for (let i = 1; i < m; i++)\n        for (let j = 1; j < n; j++)\n            dp[j] += dp[j-1];\n    return dp[n-1];\n};` },
      { language: "go", code: `func uniquePaths(m int, n int) int {\n    dp := make([]int, n)\n    for i := range dp { dp[i] = 1 }\n    for i := 1; i < m; i++ {\n        for j := 1; j < n; j++ { dp[j] += dp[j-1] }\n    }\n    return dp[n-1]\n}` },
    ],
  },
  {
    id: 64,
    title: "最小路径和",
    titleEn: "Minimum Path Sum",
    slug: "minimum-path-sum",
    difficulty: "medium",
    category: "multi-dim-dp",
    leetcodeUrl: "https://leetcode.cn/problems/minimum-path-sum/",
    description: `给定一个包含非负整数的 m x n 网格 \`grid\`，请找出一条从左上角到右下角的路径，使得路径上的数字总和为最小。每次只能向下或向右移动一步。`,
    approachOneLiner: "二维 DP：dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])。",
    approach: `直接在原网格上做 in-place DP：
- 第一行只能从左过来累加；
- 第一列只能从上过来累加；
- 其余 \`grid[i][j] += min(grid[i-1][j], grid[i][j-1])\`；
- 答案为右下角。`,
    complexity: { time: "O(mn)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public int minPathSum(int[][] grid) {\n        int m = grid.length, n = grid[0].length;\n        for (int i = 0; i < m; i++)\n            for (int j = 0; j < n; j++) {\n                if (i == 0 && j == 0) continue;\n                else if (i == 0) grid[i][j] += grid[i][j-1];\n                else if (j == 0) grid[i][j] += grid[i-1][j];\n                else grid[i][j] += Math.min(grid[i-1][j], grid[i][j-1]);\n            }\n        return grid[m-1][n-1];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def minPathSum(self, grid):\n        m, n = len(grid), len(grid[0])\n        for i in range(m):\n            for j in range(n):\n                if i == 0 and j == 0: continue\n                elif i == 0: grid[i][j] += grid[i][j-1]\n                elif j == 0: grid[i][j] += grid[i-1][j]\n                else: grid[i][j] += min(grid[i-1][j], grid[i][j-1])\n        return grid[m-1][n-1]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int minPathSum(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        for (int i = 0; i < m; i++)\n            for (int j = 0; j < n; j++) {\n                if (i == 0 && j == 0) continue;\n                else if (i == 0) grid[i][j] += grid[i][j-1];\n                else if (j == 0) grid[i][j] += grid[i-1][j];\n                else grid[i][j] += min(grid[i-1][j], grid[i][j-1]);\n            }\n        return grid[m-1][n-1];\n    }\n};` },
      { language: "javascript", code: `const minPathSum = function(grid) {\n    const m = grid.length, n = grid[0].length;\n    for (let i = 0; i < m; i++)\n        for (let j = 0; j < n; j++) {\n            if (i === 0 && j === 0) continue;\n            else if (i === 0) grid[i][j] += grid[i][j-1];\n            else if (j === 0) grid[i][j] += grid[i-1][j];\n            else grid[i][j] += Math.min(grid[i-1][j], grid[i][j-1]);\n        }\n    return grid[m-1][n-1];\n};` },
      { language: "go", code: `func minPathSum(grid [][]int) int {\n    m, n := len(grid), len(grid[0])\n    for i := 0; i < m; i++ {\n        for j := 0; j < n; j++ {\n            if i == 0 && j == 0 { continue }\n            if i == 0 { grid[i][j] += grid[i][j-1] } else if j == 0 { grid[i][j] += grid[i-1][j] } else {\n                a := grid[i-1][j]; if grid[i][j-1] < a { a = grid[i][j-1] }\n                grid[i][j] += a\n            }\n        }\n    }\n    return grid[m-1][n-1]\n}` },
    ],
  },
  {
    id: 5,
    title: "最长回文子串",
    titleEn: "Longest Palindromic Substring",
    slug: "longest-palindromic-substring",
    difficulty: "medium",
    category: "multi-dim-dp",
    leetcodeUrl: "https://leetcode.cn/problems/longest-palindromic-substring/",
    description: `给你一个字符串 \`s\`，找到 s 中最长的回文子串。`,
    approachOneLiner: "中心扩展：以每个位置为中心向两侧扩展。",
    approach: `每个回文中心可能是单字符或两个相邻字符：
- 遍历 i ∈ [0, n)，分别按 (i, i) 和 (i, i+1) 扩展；
- 扩展时记录最长回文的起点与长度；
- 返回对应子串。`,
    complexity: { time: "O(n^2)", space: "O(1)" },
    code: [
      { language: "java", code: `class Solution {\n    public String longestPalindrome(String s) {\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            int len1 = expand(s, i, i);\n            int len2 = expand(s, i, i + 1);\n            int len = Math.max(len1, len2);\n            if (len > end - start) {\n                start = i - (len - 1) / 2;\n                end = i + len / 2;\n            }\n        }\n        return s.substring(start, end + 1);\n    }\n    int expand(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }\n        return r - l - 1;\n    }\n}` },
      { language: "python", code: `class Solution:\n    def longestPalindrome(self, s):\n        def expand(l, r):\n            while l >= 0 and r < len(s) and s[l] == s[r]:\n                l -= 1; r += 1\n            return l + 1, r - 1\n        start, end = 0, 0\n        for i in range(len(s)):\n            for l, r in (expand(i, i), expand(i, i + 1)):\n                if r - l > end - start:\n                    start, end = l, r\n        return s[start:end+1]` },
      { language: "cpp", code: `class Solution {\npublic:\n    string longestPalindrome(string s) {\n        int start = 0, end = 0;\n        auto expand = [&](int l, int r) {\n            while (l >= 0 && r < (int)s.size() && s[l] == s[r]) { l--; r++; }\n            return r - l - 1;\n        };\n        for (int i = 0; i < (int)s.size(); i++) {\n            int len = max(expand(i, i), expand(i, i + 1));\n            if (len > end - start) {\n                start = i - (len - 1) / 2;\n                end = i + len / 2;\n            }\n        }\n        return s.substr(start, end - start + 1);\n    }\n};` },
      { language: "javascript", code: `const longestPalindrome = function(s) {\n    let start = 0, end = 0;\n    const expand = (l, r) => {\n        while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }\n        return r - l - 1;\n    };\n    for (let i = 0; i < s.length; i++) {\n        const len = Math.max(expand(i, i), expand(i, i + 1));\n        if (len > end - start) {\n            start = i - ((len - 1) >> 1);\n            end = i + (len >> 1);\n        }\n    }\n    return s.substring(start, end + 1);\n};` },
      { language: "go", code: `func longestPalindrome(s string) string {\n    start, end := 0, 0\n    expand := func(l, r int) int {\n        for l >= 0 && r < len(s) && s[l] == s[r] { l--; r++ }\n        return r - l - 1\n    }\n    for i := 0; i < len(s); i++ {\n        a, b := expand(i, i), expand(i, i+1)\n        ln := a; if b > ln { ln = b }\n        if ln > end-start {\n            start = i - (ln-1)/2\n            end = i + ln/2\n        }\n    }\n    return s[start : end+1]\n}` },
    ],
  },
  {
    id: 1143,
    title: "最长公共子序列",
    titleEn: "Longest Common Subsequence",
    slug: "longest-common-subsequence",
    difficulty: "medium",
    category: "multi-dim-dp",
    leetcodeUrl: "https://leetcode.cn/problems/longest-common-subsequence/",
    description: `给定两个字符串 \`text1\` 和 \`text2\`，返回它们的最长公共子序列的长度。如果不存在公共子序列，返回 0。`,
    approachOneLiner: "二维 DP：相等取左上+1，否则取上、左较大值。",
    approach: `状态：\`dp[i][j]\` 表示 text1[0..i)、text2[0..j) 的 LCS；
- 若 text1[i-1] == text2[j-1]：\`dp[i][j] = dp[i-1][j-1] + 1\`；
- 否则：\`dp[i][j] = max(dp[i-1][j], dp[i][j-1])\`。`,
    complexity: { time: "O(mn)", space: "O(mn)" },
    code: [
      { language: "java", code: `class Solution {\n    public int longestCommonSubsequence(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = a.charAt(i-1) == b.charAt(j-1) ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);\n        return dp[m][n];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def longestCommonSubsequence(self, a, b):\n        m, n = len(a), len(b)\n        dp = [[0] * (n + 1) for _ in range(m + 1)]\n        for i in range(1, m + 1):\n            for j in range(1, n + 1):\n                dp[i][j] = dp[i-1][j-1] + 1 if a[i-1] == b[j-1] else max(dp[i-1][j], dp[i][j-1])\n        return dp[m][n]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int longestCommonSubsequence(string a, string b) {\n        int m = a.size(), n = b.size();\n        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = a[i-1] == b[j-1] ? dp[i-1][j-1] + 1 : max(dp[i-1][j], dp[i][j-1]);\n        return dp[m][n];\n    }\n};` },
      { language: "javascript", code: `const longestCommonSubsequence = function(a, b) {\n    const m = a.length, n = b.length;\n    const dp = Array.from({length: m + 1}, () => new Array(n + 1).fill(0));\n    for (let i = 1; i <= m; i++)\n        for (let j = 1; j <= n; j++)\n            dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);\n    return dp[m][n];\n};` },
      { language: "go", code: `func longestCommonSubsequence(a string, b string) int {\n    m, n := len(a), len(b)\n    dp := make([][]int, m+1)\n    for i := range dp { dp[i] = make([]int, n+1) }\n    for i := 1; i <= m; i++ {\n        for j := 1; j <= n; j++ {\n            if a[i-1] == b[j-1] {\n                dp[i][j] = dp[i-1][j-1] + 1\n            } else {\n                if dp[i-1][j] > dp[i][j-1] { dp[i][j] = dp[i-1][j] } else { dp[i][j] = dp[i][j-1] }\n            }\n        }\n    }\n    return dp[m][n]\n}` },
    ],
  },
  {
    id: 72,
    title: "编辑距离",
    titleEn: "Edit Distance",
    slug: "edit-distance",
    difficulty: "medium",
    category: "multi-dim-dp",
    leetcodeUrl: "https://leetcode.cn/problems/edit-distance/",
    description: `给你两个单词 \`word1\` 和 \`word2\`，请返回将 word1 转换成 word2 所使用的最少操作数。可以对一个单词进行如下操作：插入、删除、替换。`,
    approachOneLiner: "二维 DP：相等继承左上，否则取插入/删除/替换最小值 + 1。",
    approach: `状态：\`dp[i][j]\` 表示 word1[0..i) 转换为 word2[0..j) 的最少步数；
- 边界：\`dp[i][0] = i\`，\`dp[0][j] = j\`；
- 转移：相等时 \`dp[i][j] = dp[i-1][j-1]\`；不等时 \`dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])\`。`,
    complexity: { time: "O(mn)", space: "O(mn)" },
    code: [
      { language: "java", code: `class Solution {\n    public int minDistance(String a, String b) {\n        int m = a.length(), n = b.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                if (a.charAt(i-1) == b.charAt(j-1)) dp[i][j] = dp[i-1][j-1];\n                else dp[i][j] = 1 + Math.min(dp[i-1][j-1], Math.min(dp[i-1][j], dp[i][j-1]));\n        return dp[m][n];\n    }\n}` },
      { language: "python", code: `class Solution:\n    def minDistance(self, a, b):\n        m, n = len(a), len(b)\n        dp = [[0] * (n + 1) for _ in range(m + 1)]\n        for i in range(m + 1): dp[i][0] = i\n        for j in range(n + 1): dp[0][j] = j\n        for i in range(1, m + 1):\n            for j in range(1, n + 1):\n                if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1]\n                else: dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1])\n        return dp[m][n]` },
      { language: "cpp", code: `class Solution {\npublic:\n    int minDistance(string a, string b) {\n        int m = a.size(), n = b.size();\n        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                if (a[i-1] == b[j-1]) dp[i][j] = dp[i-1][j-1];\n                else dp[i][j] = 1 + min({dp[i-1][j-1], dp[i-1][j], dp[i][j-1]});\n        return dp[m][n];\n    }\n};` },
      { language: "javascript", code: `const minDistance = function(a, b) {\n    const m = a.length, n = b.length;\n    const dp = Array.from({length: m + 1}, () => new Array(n + 1).fill(0));\n    for (let i = 0; i <= m; i++) dp[i][0] = i;\n    for (let j = 0; j <= n; j++) dp[0][j] = j;\n    for (let i = 1; i <= m; i++)\n        for (let j = 1; j <= n; j++)\n            if (a[i-1] === b[j-1]) dp[i][j] = dp[i-1][j-1];\n            else dp[i][j] = 1 + Math.min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]);\n    return dp[m][n];\n};` },
      { language: "go", code: `func minDistance(a string, b string) int {\n    m, n := len(a), len(b)\n    dp := make([][]int, m+1)\n    for i := range dp { dp[i] = make([]int, n+1) }\n    for i := 0; i <= m; i++ { dp[i][0] = i }\n    for j := 0; j <= n; j++ { dp[0][j] = j }\n    min3 := func(x, y, z int) int { m := x; if y < m { m = y }; if z < m { m = z }; return m }\n    for i := 1; i <= m; i++ {\n        for j := 1; j <= n; j++ {\n            if a[i-1] == b[j-1] { dp[i][j] = dp[i-1][j-1] } else { dp[i][j] = 1 + min3(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]) }\n        }\n    }\n    return dp[m][n]\n}` },
    ],
  },
];

